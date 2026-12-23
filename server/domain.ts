export type RecordData = Record<string, any>;
export class ApiError extends Error {
  status: number; code: string; fields: {field: string; reason: string}[]; details: RecordData;
  constructor(status: number, code: string, message?: string, fields: {field: string; reason: string}[] = [], details: RecordData = {}) {
    super(message || messages[code] || 'No se pudo completar la solicitud.');
    this.status = status; this.code = code; this.fields = fields; this.details = details;
  }
}
export const messages: Record<string, string> = {
  INVALID_JSON: 'El cuerpo JSON no es válido o contiene propiedades duplicadas.',
  INVALID_IDEMPOTENCY_KEY: 'Se requiere una clave de idempotencia UUID v4 en minúsculas.',
  VALIDATION_ERROR: 'Revisa los campos indicados.', UNAUTHENTICATED: 'La sesión no existe o ha vencido. Inicia una nueva sesión.',
  FORBIDDEN: 'Tu rol no tiene permiso para realizar esta acción.', OPERATION_OWNER_MISMATCH: 'La intención pertenece a otro usuario.',
  RESOURCE_NOT_FOUND: 'No se encontró el recurso solicitado.', OPERATION_NOT_FOUND: 'La intención aún no está visible. Conserva su clave.',
  METHOD_NOT_ALLOWED: 'Este recurso no admite modificaciones con ese método.',
  DUPLICATE_RING_CODE: 'El código de la pieza ya está registrado.', DUPLICATE_CUSTOMER_DOCUMENT: 'El documento del cliente ya existe.',
  PIECE_UNAVAILABLE: 'La pieza ya no está disponible para esta operación.', RESERVATION_NOT_ACTIVE: 'La reserva ya está cerrada.',
  RESERVATION_EXPIRED: 'La reserva ha vencido. El importe recibido queda pendiente de devolución.', CUSTOMER_MISMATCH: 'El cliente no es el titular de la reserva.',
  RATE_MISSING: 'No hay tarifa de este metal para el día requerido.', PRICE_CHANGED: 'Cambió el precio o su versión. Consulta de nuevo antes de confirmar.',
  IDEMPOTENCY_CONFLICT: 'La clave ya identifica una intención con otro contenido.', OPERATION_IN_PROGRESS: 'La intención sigue en proceso. Consulta su resultado.',
  REFUND_NOT_DUE: 'Esta reserva no tiene una devolución por vencimiento pendiente.', REFUND_ALREADY_CONFIRMED: 'La devolución de esta reserva ya fue confirmada.',
  DUPLICATE_PAYMENT_REFERENCE: 'La referencia simulada ya fue utilizada en otro movimiento.', PAYLOAD_TOO_LARGE: 'El cuerpo supera 65536 bytes.',
  UNSUPPORTED_MEDIA_TYPE: 'Utiliza application/json con codificación UTF-8.', PRICE_NOT_POSITIVE: 'El precio redondeado debe ser mayor que cero.',
  RESERVATION_NOT_FEASIBLE: 'El precio no permite un adelanto inferior al total. Utiliza venta directa.', ADVANCE_OUT_OF_RANGE: 'El adelanto debe alcanzar el mínimo y ser inferior al precio total.',
  PAYMENT_AMOUNT_MISMATCH: 'El pago debe coincidir exactamente con el importe exigido.', REFUND_AMOUNT_MISMATCH: 'La devolución debe coincidir exactamente con el importe recibido.',
  SERVICE_UNAVAILABLE: 'El servicio no pudo confirmar la intención. Conserva su clave y reintenta.', OUTCOME_UNKNOWN: 'No se recibió el resultado final. Consulta esta misma intención antes de volver a operar.'
};
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
export const metals = ['ORO_18K', 'PLATA_950'];
export const cents = (v: string) => BigInt(v.replace('.', ''));
export function money(n: bigint): string { return `${n / 100n}.${String(n % 100n).padStart(2, '0')}`; }
export const minimum = (price: string) => money((cents(price) * 35n + 99n) / 100n);
export function snapshot(ring: RecordData, tariff: RecordData) {
  const metal = (BigInt(ring.net_weight_g.replace('.', '')) * cents(tariff.price_per_gram) + 500n) / 1000n;
  const price = metal + cents(ring.stone_value);
  if (price <= 0n) throw new ApiError(422, 'PRICE_NOT_POSITIVE');
  return { metal: ring.metal, net_weight_g: ring.net_weight_g, stone_value: ring.stone_value,
    tariff_version_id: tariff.id, price_per_gram: tariff.price_per_gram, metal_value: money(metal), price: money(price) };
}
const zone = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
function parts(d: Date) { return Object.fromEntries(zone.formatToParts(d).filter(x => x.type !== 'literal').map(x => [x.type, Number(x.value)])); }
function localDate(y: number, m: number, d: number, h = 0, min = 0, sec = 0, ms = 0) {
  const target = Date.UTC(y, m - 1, d, h, min, sec, ms); let result = target;
  for (let i = 0; i < 3; i++) { const p = parts(new Date(result)); const got = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second, ms); result += target - got; }
  return new Date(result);
}
const pad = (n: number, width = 2) => String(n).padStart(width, '0');
export function lima(d: Date): string {
  const p = parts(d); const utcLocal = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  const offset = Math.round((utcLocal - (d.getTime() - d.getUTCMilliseconds())) / 60000);
  return `${p.year}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}.${pad(d.getUTCMilliseconds(), 3)}${offset < 0 ? '-' : '+'}${pad(Math.floor(Math.abs(offset) / 60))}:${pad(Math.abs(offset) % 60)}`;
}
export const day = (d: Date) => lima(d).slice(0, 10);
export function deadlines(d: Date) {
  const p = parts(d); const calendar = new Date(Date.UTC(p.year, p.month - 1, p.day)); let count = 0;
  while (count < 6) { calendar.setUTCDate(calendar.getUTCDate() + 1); if (calendar.getUTCDay() !== 0) count++; }
  const sixth = calendar.toISOString().slice(0, 10); calendar.setUTCDate(calendar.getUTCDate() + 1);
  const end = localDate(calendar.getUTCFullYear(), calendar.getUTCMonth() + 1, calendar.getUTCDate());
  const month = new Date(Date.UTC(p.year, p.month, 1)); const last = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0)).getUTCDate();
  return { protection_last_day: sixth, protection_until: lima(end), expires_at: lima(localDate(month.getUTCFullYear(), month.getUTCMonth() + 1, Math.min(p.day, last), p.hour, p.minute, p.second, d.getUTCMilliseconds())) };
}
export function canonical(v: any): string {
  if (Array.isArray(v)) return `[${v.map(canonical).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map(k => `${JSON.stringify(k)}:${canonical(v[k])}`).join(',')}}`;
  return JSON.stringify(v);
}
export function parseJSON(text: string): RecordData {
  let data: any;
  try {
    data = JSON.parse(text); const stack: (Set<string> | null)[] = [];
    for (let i = 0; i < text.length; i++) {
      if (text[i] === '"') {
        const start = i++; while (i < text.length) { if (text[i] === '\\') i += 2; else if (text[i] === '"') break; else i++; }
        let j = i + 1; while (/\s/.test(text[j] || '') && j < text.length) j++;
        if (text[j] === ':') { const key = JSON.parse(text.slice(start, i + 1)); const set = stack[stack.length - 1]; if (set?.has(key)) throw new Error(); set?.add(key); }
      } else if (text[i] === '{') stack.push(new Set()); else if (text[i] === '[') stack.push(null); else if (text[i] === '}' || text[i] === ']') stack.pop();
    }
  } catch { throw new ApiError(400, 'INVALID_JSON'); }
  return data;
}
export const schemas: Record<string, string[]> = {
  rings: ['code','metal','size','net_weight_g','stone_description','stone_value','metal_certificate_ref','stone_document_type','stone_document_ref'],
  'tariff-versions': ['metal','effective_date','price_per_gram','reason'], customers: ['name','document','phone','email'],
  reservations: ['ring_id','customer_id','amount','payment_reference','expected_price','expected_tariff_version_id'],
  sales: ['ring_id','customer_id','amount','payment_reference','expected_price','expected_tariff_version_id'],
  settlements: ['customer_id','amount','payment_reference','expected_price','expected_tariff_version_id'], refunds: ['customer_id','amount','payment_reference']
};
export function validate(input: RecordData, schema: string): RecordData {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new ApiError(422, 'VALIDATION_ERROR', undefined, [{field:'body',reason:'Debe ser un objeto JSON.'}]);
  const fields: {field: string; reason: string}[] = []; const output: RecordData = Object.create(null); const required = schemas[schema];
  for (const key of Object.keys(input)) if (!required.includes(key)) fields.push({field: key, reason: 'Campo no admitido.'});
  for (const key of required) {
    let value = input[key]; let reason = '';
    if (value == null) reason = 'Campo obligatorio; no admite null.';
    else if (key === 'size') { if (!Number.isInteger(value) || value < 1 || value > 40) reason = 'Entero entre 1 y 40.'; }
    else if (typeof value !== 'string') reason = 'Debe ser una cadena de texto.';
    else if (/[\u0000-\u001f\u007f]/.test(value)) reason = 'No se admiten caracteres de control.';
    else {
      const decimal = ['net_weight_g','stone_value','price_per_gram','amount','expected_price'].includes(key);
      if (!decimal) value = value.normalize('NFC').trim();
      if (['code','document','payment_reference'].includes(key)) value = value.toUpperCase();
      if (key === 'email' && value.includes('@')) { const i = value.lastIndexOf('@'); value = value.slice(0, i + 1) + value.slice(i + 1).toLowerCase(); }
      if (!value || /[\u0000-\u001f\u007f]/.test(value)) reason = 'Texto obligatorio, sin caracteres de control.';
      else if (key.endsWith('_id') && !UUID.test(value)) reason = 'UUID v4 canónico inválido.';
      else if (decimal) {
        const scale = key === 'net_weight_g' ? 3 : 2;
        if (!(scale === 3 ? /^(0|[1-9]\d*)\.\d{3}$/ : /^(0|[1-9]\d*)\.\d{2}$/).test(value)) reason = `Usa punto y exactamente ${scale} decimales, sin signos ni exponentes.`;
        else { const n = BigInt(value.replace('.', '')); const max = key === 'net_weight_g' ? 999999n : key === 'price_per_gram' ? 9999999n : key === 'stone_value' ? 999999999n : 99999999999n; if (n < (key === 'stone_value' ? 0n : 1n) || n > max) reason = 'Importe o peso fuera de los límites técnicos.'; }
      } else if (key === 'metal' && !metals.includes(value)) reason = 'Solo ORO_18K o PLATA_950.';
      else if (key === 'stone_document_type' && !['CERTIFICACION','GARANTIA'].includes(value)) reason = 'Solo CERTIFICACION o GARANTIA.';
      else if (key === 'code' && !/^[A-Z0-9][A-Z0-9-]{0,31}$/.test(value)) reason = 'Código de 1–32 letras, dígitos o guiones.';
      else if (key === 'document' && !/^[A-Z0-9-]{3,20}$/.test(value)) reason = 'Documento sintético de 3–20 letras, dígitos o guiones.';
      else if (key === 'phone' && !/^\+\d{8,15}$/.test(value)) reason = 'Usa + y entre 8 y 15 dígitos.';
      else if (key === 'email' && !/^[A-Za-z0-9._+-]{1,64}@example\.test$/.test(value)) reason = 'Correo sintético con dominio example.test y parte local de 1–64 caracteres.';
      else if (key === 'payment_reference' && !/^SIM-[A-Z0-9-]{1,36}$/.test(value)) reason = 'Referencia SIM- de 5–40 caracteres.';
      else if (key === 'effective_date' && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < '2000-01-01' || value > '2100-12-31' || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10) !== value)) reason = 'Fecha real entre 2000-01-01 y 2100-12-31.';
      else {
        const bounds: Record<string, number[]> = {stone_description:[1,200], metal_certificate_ref:[1,100], stone_document_ref:[1,100], reason:[5,200], name:[1,100]};
        const bound = bounds[key]; if (bound && ([...value].length < bound[0] || [...value].length > bound[1])) reason = `Longitud entre ${bound[0]} y ${bound[1]} caracteres.`;
      }
    }
    if (reason) fields.push({field: key, reason}); else output[key] = value;
  }
  if (fields.length) throw new ApiError(422, 'VALIDATION_ERROR', undefined, fields);
  return output;
}
