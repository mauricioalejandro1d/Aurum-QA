import { DatabaseSync } from 'node:sqlite';
import { randomUUID, createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { ApiError, cents, day, deadlines, lima, minimum, money, snapshot } from './domain.ts';
import type { RecordData } from './domain.ts';

export class Store {
  db: DatabaseSync;
  qa: boolean;
  constructor(path: string, qa = false) {
    this.qa = qa;
    mkdirSync(dirname(path), { recursive: true }); this.db = new DatabaseSync(path);
    this.db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA busy_timeout=1000;
      CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY,value TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, actor TEXT NOT NULL, role TEXT NOT NULL, expires_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS operations(id TEXT PRIMARY KEY,actor TEXT NOT NULL,role TEXT NOT NULL,method TEXT NOT NULL,path TEXT NOT NULL,body TEXT NOT NULL,status TEXT NOT NULL,response TEXT,http_status INTEGER,location TEXT,resource_id TEXT,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS rings(id TEXT PRIMARY KEY,code TEXT NOT NULL UNIQUE,status TEXT NOT NULL CHECK(status IN ('DISPONIBLE','RESERVADA','VENDIDA')),data TEXT NOT NULL,created_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS customers(id TEXT PRIMARY KEY,document TEXT NOT NULL UNIQUE,data TEXT NOT NULL,created_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS tariffs(id TEXT PRIMARY KEY,metal TEXT NOT NULL,effective_date TEXT NOT NULL,version INTEGER NOT NULL,data TEXT NOT NULL,created_at TEXT NOT NULL,UNIQUE(metal,effective_date,version));
      CREATE TABLE IF NOT EXISTS reservations(id TEXT PRIMARY KEY,ring_id TEXT NOT NULL REFERENCES rings(id),customer_id TEXT NOT NULL REFERENCES customers(id),status TEXT NOT NULL CHECK(status IN ('ACTIVA','LIQUIDADA','VENCIDA_PENDIENTE_DEVOLUCION','DEVUELTA')),expires_at TEXT NOT NULL,data TEXT NOT NULL,created_at TEXT NOT NULL);
      CREATE UNIQUE INDEX IF NOT EXISTS one_open_reservation ON reservations(ring_id) WHERE status IN ('ACTIVA','VENCIDA_PENDIENTE_DEVOLUCION');
      CREATE TABLE IF NOT EXISTS ledger(id TEXT PRIMARY KEY,reference TEXT NOT NULL UNIQUE,kind TEXT NOT NULL,ring_id TEXT NOT NULL REFERENCES rings(id),customer_id TEXT NOT NULL REFERENCES customers(id),reservation_id TEXT REFERENCES reservations(id),data TEXT NOT NULL,created_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS sales(id TEXT PRIMARY KEY,ring_id TEXT NOT NULL UNIQUE REFERENCES rings(id),data TEXT NOT NULL,created_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS settlements(id TEXT PRIMARY KEY,reservation_id TEXT NOT NULL UNIQUE REFERENCES reservations(id),data TEXT NOT NULL,created_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS refunds(id TEXT PRIMARY KEY,reservation_id TEXT NOT NULL UNIQUE REFERENCES reservations(id),data TEXT NOT NULL,created_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS events(id TEXT PRIMARY KEY,ring_id TEXT,customer_id TEXT,reservation_id TEXT,data TEXT NOT NULL,created_at TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS history_ring ON events(ring_id,created_at,id);
      CREATE INDEX IF NOT EXISTS history_customer ON events(customer_id,created_at,id);
      CREATE TRIGGER IF NOT EXISTS no_ring_rewrite BEFORE UPDATE OF data,code ON rings BEGIN SELECT RAISE(ABORT,'immutable'); END;
      CREATE TRIGGER IF NOT EXISTS no_reservation_rewrite BEFORE UPDATE OF data,ring_id,customer_id,expires_at ON reservations BEGIN SELECT RAISE(ABORT,'immutable'); END;`);
    for (const table of ['tariffs','customers','ledger','sales','settlements','refunds','events']) for (const action of ['UPDATE','DELETE']) this.db.exec(`CREATE TRIGGER IF NOT EXISTS immutable_${table}_${action} BEFORE ${action} ON ${table} BEGIN SELECT RAISE(ABORT,'immutable'); END;`);
    this.transaction(() => {
      const previous = Number(this.setting('runtime_pid'));
      let alive = false;
      if (previous && previous !== process.pid) { try { process.kill(previous,0); alive = true; } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ESRCH') alive = true; } }
      if (alive) throw new Error('La base Aurum ya tiene un servidor activo. Usa otro AURUM_DB o detén la instancia anterior.');
      this.set('runtime_pid',String(process.pid));
      this.db.exec("UPDATE operations SET status='RETRYABLE' WHERE status='PENDING'");
    });
  }
  get(sql: string, ...args: any[]): RecordData | undefined { return this.db.prepare(sql).get(...args) as RecordData | undefined; }
  all(sql: string, ...args: any[]): RecordData[] { return this.db.prepare(sql).all(...args) as RecordData[]; }
  run(sql: string, ...args: any[]) { return this.db.prepare(sql).run(...args); }
  setting(key: string) { return this.get('SELECT value FROM settings WHERE key=?', key)?.value; }
  set(key: string, value: string) { this.run('INSERT INTO settings VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value', key, value); }
  close() { if (this.setting('runtime_pid') === String(process.pid)) this.set('runtime_pid',''); this.db.close(); }
  now() { const fixed = this.qa ? this.setting('clock') : undefined; return fixed ? new Date(fixed) : new Date(); }
  transaction<T>(fn: () => T): T { this.db.exec('BEGIN IMMEDIATE'); try { const result = fn(); this.db.exec('COMMIT'); return result; } catch (e) { this.db.exec('ROLLBACK'); throw e; } }
  hash(token: string) { return createHash('sha256').update(token).digest('hex'); }
  session(token: string) { const session = this.get('SELECT actor,role,expires_at FROM sessions WHERE token_hash=?', this.hash(token)); return session && Date.parse(session.expires_at) > this.now().getTime() ? session : undefined; }
  addSession(token: string, actor: string, role: string) { const expires = new Date(this.now().getTime() + 30 * 60000).toISOString(); this.run('INSERT OR REPLACE INTO sessions VALUES(?,?,?,?)', this.hash(token), actor, role, expires); return {actor, role, expires_at: lima(new Date(expires))}; }
  row(table: string, id: string): RecordData { const row = this.get(`SELECT * FROM ${table} WHERE id=?`, id); if (!row) throw new ApiError(404, 'RESOURCE_NOT_FOUND'); return row; }
  decode(row: RecordData): RecordData { return { ...JSON.parse(row.data), ...(row.status ? {status: row.status} : {}) }; }
  item(table: string, id: string) { return this.decode(this.row(table, id)); }
  effective(res: RecordData, at = this.now()) { return res.status === 'ACTIVA' && at.getTime() >= Date.parse(res.expires_at) ? {...res, status: 'VENCIDA_PENDIENTE_DEVOLUCION'} : res; }
  reservation(id: string, at = this.now()): RecordData {
    const res = this.effective(this.item('reservations', id), at);
    return {...res, as_of: lima(at), balance_at_reservation: res.balance, pending_refund_amount: res.status === 'VENCIDA_PENDIENTE_DEVOLUCION' ? res.advance_amount : '0.00'};
  }
  event(type: string, detail: RecordData, actor: RecordData, operationId: string, at: Date, result = 'CONFIRMED') {
    const id = randomUUID(); const record = {...detail, id, operation_id: operationId, actor: actor.actor, role: actor.role, type, result, occurred_at: lima(at), created_at: lima(at)};
    this.run('INSERT INTO events VALUES(?,?,?,?,?,?)', id, detail.ring_id || null, detail.customer_id || null, detail.reservation_id || null, JSON.stringify(record), at.toISOString());
  }
  expire(at = this.now()) {
    const actor = {actor:'system-detector',role:'SYSTEM'};
    for (const row of this.all("SELECT * FROM reservations WHERE status='ACTIVA' AND expires_at<=?", at.toISOString())) {
      this.run("UPDATE reservations SET status='VENCIDA_PENDIENTE_DEVOLUCION' WHERE id=? AND status='ACTIVA'", row.id);
      const res = this.decode(row); this.event('VENCIMIENTO', {ring_id: res.ring_id, customer_id: res.customer_id, reservation_id: row.id, pending_refund_amount: res.advance_amount, detected_at: lima(at), status:'VENCIDA_PENDIENTE_DEVOLUCION'}, actor, randomUUID(), new Date(row.expires_at));
    }
  }
  tariff(metal: string, at: Date) {
    const row = this.get('SELECT * FROM tariffs WHERE metal=? AND effective_date=? ORDER BY version DESC LIMIT 1', metal, day(at));
    if (!row) throw new ApiError(409, 'RATE_MISSING'); return this.decode(row);
  }
  price(id: string, at = this.now()) { const snap = snapshot(this.item('rings', id), this.tariff(this.item('rings', id).metal, at)); return {...snap, ring_id:id, currency:'PEN', as_of:lima(at), minimum_advance: minimum(snap.price)}; }
  settlementQuote(id: string, at = this.now()) {
    const res = this.reservation(id, at);
    if (['LIQUIDADA','DEVUELTA'].includes(res.status)) throw new ApiError(409, 'RESERVATION_NOT_ACTIVE');
    if (res.status === 'VENCIDA_PENDIENTE_DEVOLUCION') throw new ApiError(409, 'RESERVATION_EXPIRED');
    const protectedPrice = at.getTime() < Date.parse(res.protection_until); const original = res.pricing_snapshot;
    const candidate = protectedPrice ? null : snapshot(original, this.tariff(original.metal, at));
    const chosen = candidate && cents(candidate.price) > cents(original.price) ? candidate : original;
    return {reservation_id:id, customer_id:res.customer_id, as_of:lima(at), protected:protectedPrice, original_price:res.original_price,
      recalculated_price:candidate?.price ?? null, final_price:chosen.price, advance_amount:res.advance_amount,
      balance:money(cents(chosen.price) - cents(res.advance_amount)), tariff_version_id:candidate?.tariff_version_id || original.tariff_version_id,
      original_pricing_snapshot:original, recalculation_snapshot:candidate, pricing_snapshot:chosen};
  }
  expected(body: RecordData, price: string, version: string) {
    if (body.expected_price !== price || body.expected_tariff_version_id !== version) throw new ApiError(409, 'PRICE_CHANGED', undefined, [], {current_price:price, current_tariff_version_id:version});
  }
  reference(reference: string) { if (this.get('SELECT id FROM ledger WHERE reference=?', reference)) throw new ApiError(409, 'DUPLICATE_PAYMENT_REFERENCE'); }
  payment(body: RecordData, ringId: string, customerId: string, resId: string | null, type: string, operationId: string, at: Date, id: string = randomUUID()) {
    const data = {id, payment_id:id, operation_id:operationId, type, ring_id:ringId, customer_id:customerId, ...(resId ? {reservation_id:resId} : {}), amount:body.amount, currency:'PEN', payment_reference:body.payment_reference, created_at:lima(at)};
    this.run('INSERT INTO ledger VALUES(?,?,?,?,?,?,?,?)', id, body.payment_reference, type, ringId, customerId, resId, JSON.stringify(data), at.toISOString()); return data;
  }
  write(kind: string, body: RecordData, resourceId: string | undefined, actor: RecordData, op: string, at: Date) {
    const id = randomUUID(); const created = {id, operation_id:op, created_at:lima(at)}; let data: RecordData; let path = '';
    if (kind === 'rings') {
      if (this.get('SELECT id FROM rings WHERE code=?', body.code)) throw new ApiError(409, 'DUPLICATE_RING_CODE');
      data = {...created, ...body, status:'DISPONIBLE', presentation:{metal_certificate:true, stone_document:true, illuminated_case:true, elegant_bag:true, additional_charge:'0.00'}};
      this.run('INSERT INTO rings VALUES(?,?,?,?,?)', id, body.code, 'DISPONIBLE', JSON.stringify(data), at.toISOString()); path = `/rings/${id}`;
      this.event('ALTA_PIEZA', {ring_id:id,status:'DISPONIBLE'}, actor, op, at);
    } else if (kind === 'customers') {
      if (this.get('SELECT id FROM customers WHERE document=?', body.document)) throw new ApiError(409, 'DUPLICATE_CUSTOMER_DOCUMENT');
      data = {...created, ...body}; this.run('INSERT INTO customers VALUES(?,?,?,?)', id, body.document, JSON.stringify(data), at.toISOString()); path = `/customers/${id}`;
      this.event('ALTA_CLIENTE', {customer_id:id}, actor, op, at);
    } else if (kind === 'tariff-versions') {
      const version = Number(this.get('SELECT COALESCE(MAX(version),0)+1 AS v FROM tariffs WHERE metal=? AND effective_date=?', body.metal, body.effective_date)!.v);
      data = {...created, ...body, version, actor:actor.actor, recorded_at:lima(at)};
      this.run('INSERT INTO tariffs VALUES(?,?,?,?,?,?)', id, body.metal, body.effective_date, version, JSON.stringify(data), at.toISOString()); path = `/tariff-versions/${id}`;
      this.event('VERSION_TARIFA', {tariff_version_id:id, metal:body.metal, price_per_gram:body.price_per_gram, effective_date:body.effective_date, version}, actor, op, at);
    } else if (kind === 'reservations' || kind === 'sales') {
      const ring = this.item('rings', body.ring_id); this.item('customers', body.customer_id);
      if (ring.status !== 'DISPONIBLE') throw new ApiError(409, 'PIECE_UNAVAILABLE'); this.reference(body.payment_reference);
      const snap = snapshot(ring, this.tariff(ring.metal, at)); this.expected(body, snap.price, snap.tariff_version_id);
      if (kind === 'reservations') {
        const min = minimum(snap.price); if (cents(min) >= cents(snap.price)) throw new ApiError(422, 'RESERVATION_NOT_FEASIBLE');
        if (cents(body.amount) < cents(min) || cents(body.amount) >= cents(snap.price)) throw new ApiError(422, 'ADVANCE_OUT_OF_RANGE');
        const dates = deadlines(at); const paymentId = randomUUID();
        data = {...created, reservation_id:id, ring_id:ring.id, customer_id:body.customer_id, status:'ACTIVA', advance_payment_id:paymentId, advance_amount:body.amount, original_price:snap.price, balance:money(cents(snap.price)-cents(body.amount)), pricing_snapshot:snap, ...dates};
        this.run('INSERT INTO reservations VALUES(?,?,?,?,?,?,?)', id, ring.id, body.customer_id, 'ACTIVA', new Date(dates.expires_at).toISOString(), JSON.stringify(data), at.toISOString());
        const pay = this.payment(body, ring.id, body.customer_id, id, 'ADELANTO', op, at, paymentId);
        this.run("UPDATE rings SET status='RESERVADA' WHERE id=?", ring.id); path = `/reservations/${id}`;
        this.event('RESERVA', {...data, amount:body.amount, currency:'PEN', payment_id:pay.id}, actor, op, at);
      } else {
        if (body.amount !== snap.price) throw new ApiError(422, 'PAYMENT_AMOUNT_MISMATCH');
        const pay = this.payment(body, ring.id, body.customer_id, null, 'VENTA_DIRECTA', op, at);
        data = {...created, sale_id:id, payment_id:pay.id, ring_id:ring.id, customer_id:body.customer_id, amount:body.amount, final_price:snap.price, pricing_snapshot:snap};
        this.run('INSERT INTO sales VALUES(?,?,?,?)', id, ring.id, JSON.stringify(data), at.toISOString()); this.run("UPDATE rings SET status='VENDIDA' WHERE id=?", ring.id); path = `/sales/${id}`;
        this.event('VENTA_DIRECTA', {...data, currency:'PEN'}, actor, op, at);
      }
    } else {
      const raw = this.item('reservations', resourceId!); this.item('customers', body.customer_id); this.item('rings', raw.ring_id); const res = this.effective(raw, at);
      if (kind === 'settlements') {
        if (['LIQUIDADA','DEVUELTA'].includes(res.status)) throw new ApiError(409, 'RESERVATION_NOT_ACTIVE');
        if (res.status === 'VENCIDA_PENDIENTE_DEVOLUCION') throw new ApiError(409, 'RESERVATION_EXPIRED');
      } else {
        if (res.status === 'DEVUELTA') throw new ApiError(409, 'REFUND_ALREADY_CONFIRMED');
        if (res.status !== 'VENCIDA_PENDIENTE_DEVOLUCION') throw new ApiError(409, 'REFUND_NOT_DUE');
      }
      if (res.customer_id !== body.customer_id) throw new ApiError(409, 'CUSTOMER_MISMATCH'); this.reference(body.payment_reference);
      if (kind === 'settlements') {
        const quote = this.settlementQuote(res.id, at); this.expected(body, quote.final_price, quote.tariff_version_id);
        if (body.amount !== quote.balance) throw new ApiError(422, 'PAYMENT_AMOUNT_MISMATCH');
        const pay = this.payment(body, res.ring_id, res.customer_id, res.id, 'LIQUIDACION', op, at); const saleId = randomUUID();
        data = {...created, ...quote, settlement_id:id, sale_id:saleId, payment_id:pay.id, ring_id:res.ring_id, amount:body.amount, balance:'0.00'};
        this.run('INSERT INTO settlements VALUES(?,?,?,?)', id, res.id, JSON.stringify(data), at.toISOString());
        this.run('INSERT INTO sales VALUES(?,?,?,?)', saleId, res.ring_id, JSON.stringify({...data,id:saleId}), at.toISOString());
        this.run("UPDATE reservations SET status='LIQUIDADA' WHERE id=?", res.id); this.run("UPDATE rings SET status='VENDIDA' WHERE id=?", res.ring_id); path = `/settlements/${id}`;
        this.event('LIQUIDACION', {...data, currency:'PEN'}, actor, op, at);
      } else {
        if (body.amount !== res.advance_amount) throw new ApiError(422, 'REFUND_AMOUNT_MISMATCH');
        if (raw.status === 'ACTIVA') { this.run("UPDATE reservations SET status='VENCIDA_PENDIENTE_DEVOLUCION' WHERE id=?", res.id); this.event('VENCIMIENTO', {ring_id:res.ring_id,customer_id:res.customer_id,reservation_id:res.id,pending_refund_amount:res.advance_amount,detected_at:lima(at)}, actor, op, new Date(res.expires_at)); }
        const pay = this.payment(body, res.ring_id, res.customer_id, res.id, 'DEVOLUCION', op, at);
        data = {...created, refund_id:id, reservation_id:res.id, ring_id:res.ring_id, customer_id:res.customer_id, amount:body.amount, currency:'PEN', payment_reference:body.payment_reference, ledger_id:pay.id, confirmed_by:actor.actor, confirmed_at:lima(at)};
        this.run('INSERT INTO refunds VALUES(?,?,?,?)', id, res.id, JSON.stringify(data), at.toISOString()); this.run("UPDATE reservations SET status='DEVUELTA' WHERE id=?", res.id); this.run("UPDATE rings SET status='DISPONIBLE' WHERE id=?", res.ring_id); path = `/refunds/${id}`;
        this.event('DEVOLUCION', data, actor, op, at);
      }
    }
    return {data: data!, location:'/api/v1'+path};
  }
  seed() {
    if (this.get('SELECT id FROM rings LIMIT 1')) return;
    this.transaction(() => {
      const actor = {actor:'qa-admin-1',role:'ADMINISTRADOR'}; const at = this.now();
      for (const [metal, rate] of [['ORO_18K','200.00'],['PLATA_950','20.00']]) this.write('tariff-versions', {metal,effective_date:day(at),price_per_gram:rate,reason:'Tarifa sintética inicial'}, undefined, actor, randomUUID(), at);
      const clients = [1,2,3].map(n => this.write('customers', {name:['Valentina Prado','Mateo Salazar','Lucía Velarde'][n-1],document:`QA-00${n}`,phone:`+5100000000${n}`,email:`cliente${n}@example.test`}, undefined, actor, randomUUID(), at).data);
      const designs = [['ORO_18K','5.000','500.00','Diamante natural, corte brillante'],['ORO_18K','4.200','1250.00','Zafiro natural, corte oval'],['PLATA_950','4.800','280.00','Amatista natural, corte esmeralda'],['ORO_18K','3.600','950.00','Diamante natural, corte pera'],['PLATA_950','5.100','480.00','Esmeralda natural, corte oval'],['ORO_18K','6.250','2200.00','Diamante natural, corte princesa'],['PLATA_950','3.850','240.00','Topacio natural, corte brillante'],['ORO_18K','4.750','1800.00','Diamante natural, solitario clásico']];
      const rings = designs.map((v,i) => this.write('rings', {code:`AU-${String(i+1).padStart(3,'0')}`,metal:v[0],size:14+i%5,net_weight_g:v[1],stone_value:v[2],stone_description:v[3],metal_certificate_ref:`MET-QA-${i+1}`,stone_document_type:i%2?'CERTIFICACION':'GARANTIA',stone_document_ref:`PIEDRA-QA-${i+1}`}, undefined, actor, randomUUID(), at).data);
      const reserve = (i: number, c: number, amount: string, time: Date) => { const q = snapshot(rings[i], this.tariff(rings[i].metal, time)); return this.write('reservations', {ring_id:rings[i].id,customer_id:clients[c].id,amount,payment_reference:`SIM-SEED-RES-${i}`,expected_price:q.price,expected_tariff_version_id:q.tariff_version_id}, undefined, actor, randomUUID(), time); };
      reserve(2,0,'140.00',at);
      const past = new Date(at.getTime()-40*86400000);
      this.write('tariff-versions', {metal:'ORO_18K',effective_date:day(past),price_per_gram:'200.00',reason:'Tarifa histórica sintética'}, undefined, actor, randomUUID(), past);
      reserve(3,1,'600.00',past);
      const q = this.price(rings[5].id, at); this.write('sales', {ring_id:rings[5].id,customer_id:clients[2].id,amount:q.price,payment_reference:'SIM-SEED-VENTA',expected_price:q.price,expected_tariff_version_id:q.tariff_version_id}, undefined, actor, randomUUID(), at);
      this.expire(at); this.set('seed','1');
    });
  }
}
