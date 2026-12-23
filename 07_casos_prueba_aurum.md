# Aurum — Fase 2: diseño de casos de prueba

**Fecha:** 22/12/2026, America/Lima · **Versión:** 1.0.  
**Skill aplicada:** `skills/01_hu-a-criterios-casos.md`, adaptación autorizada.  
**Estado de todos los casos:** NOT_RUN. El control de este documento comprueba su diseño, no ejecuta el aplicativo.

## A. Alcance, fuentes y supuestos

Base aprobada por el usuario: `04_requerimientos_aurum_v2.md` v2.1, `05_historias_usuario_refinadas_aurum.md` v2.1 y `06_auditoria_segunda_aurum.md`. Se incluyen las seis HU vigentes (HU-01/02/03/04A/04B/05), RF-01 a RF-12 y RNF-01 a RNF-06, DT-01 a DT-11, los 40 hallazgos iniciales y R2-07. No se modifica esa base. Fuera de alcance: pagos reales, identidad/certificación real, producción y funcionalidades excluidas en 04.

Los **57 escenarios originales** se convierten en TC-001 a TC-057 uno a uno, sin copiar sus Gherkin. Sus Given/When/Then y Examples son parte referenciada de cada caso. Las 22 tablas originales contienen 81 filas: 35 escenarios simples + 81 filas = **116 variantes de origen**. Una fila se identifica `TC-nnn-Vxx`, numerada en orden de Examples; un escenario simple usa V01. No se cuenta una plantilla además de sus variantes. TC-058 a TC-080 amplían cobertura; las celdas «reusar» son alias y no nuevas ejecuciones.

### A.1 Entorno y datos reproducibles

Base REST `/api/v1`, JSON y cabeceras según 04. API es la capa primaria; persistencia se inspeccionará por adaptador de QA de solo lectura, sin asumir SQL, tablas ni motor. UI se añade solo cuando exista para presentación, errores y renderizado literal; no se inventan selectores ni pantallas. **[PENDIENTE ENTORNO]** faltan implementación/build, URL, sesiones de prueba, reloj controlable e inyección de fallos. No se considera este estado un resultado BLOCKED de ejecución: aún no se ha iniciado ninguna prueba.

| Fixture | Datos exactos / preparación planificada |
|---|---|
| F | A1 código A-001, ORO_18K, talla 16, peso `5.000`, diamante, piedra `500.00`, MET-001, GARANTIA/GAR-001; TV1 `200.00` para fecha del servidor. Metal `1000.00`, total `1500.00`, mínimo `525.00`. |
| Clientes | C1: Cliente Uno, QA-001, +51000000001, uno@example.test. C2: Cliente Dos, QA-002, +51000000002, dos@example.test. ADM1/ADM2 administradores; VEN1/VEN2 vendedores. Sesiones de entorno, nunca tokens en documentos. |
| R | Reserva de F/C1, adelanto `525.00`, original `1500.00`, saldo inicial `975.00`; creada `2026-12-21T10:00:00.000-05:00`, protección exclusiva `2026-12-29T00:00:00.000-05:00`, vencimiento `2027-01-21T10:00:00.000-05:00`. |
| R600 | R con adelanto `600.00`, saldo inicial `900.00`; para devolución, reloj en vencimiento o después, deuda `600.00`, pieza RESERVADA. |
| Q | ORO_18K, peso `5.000`, tarifa `200.00`, piedra `0.01`, precio `1000.01`, mínimo `350.01`. |
| Tiny | Peso `0.005`, tarifa `1.00`, piedra `0.00`, precio `0.01`; venta directa posible, reserva imposible. |
| P | Dataset aislado de lectura con 120 elementos que cumplen el filtro de cada lista. Para history se prepararán 120 eventos consistentes del mismo ring_id y se fijará su orden contractual. Manifest de IDs/fechas generado al preparar el entorno; sin escrituras durante BVA de paginación. No es el dataset de carga DT-10. |
| Carga | Exclusivamente DT-10: 4 vCPU, 8 GB, SSD, 1000 piezas/5000 operaciones; calentamiento 60 s; 10 min, 5 req/s, hasta 10 sesiones, mezcla 70/30 GET/POST; métricas según TC-051. |

UUID reproducibles de **datos**, no secretos: A1=`10000000-0000-4000-8000-000000000001`, C1=`20000000-0000-4000-8000-000000000001`, C2 termina en `002`; TV1=`30000000-0000-4000-8000-000000000001`, TV2/TV3 terminan en `002/003`; R1=`40000000-0000-4000-8000-000000000001`, R2 termina en `002`. Clave de un caso = `50000000-0000-4000-8000-` + número TC (3 dígitos), variante (3), intento (3), actor (3). Son 12 dígitos hexadecimales válidos; K1 usa intento 001 y K2 002. Replay conserva exactamente su clave. Referencia nueva `SIM-Tnnn-Vxxx-Ixxx`; los IDs de servidor se capturan y vinculan al alias, no se imponen en POST.

`rep(A,n)` significa exactamente n repeticiones del carácter A, no texto genérico. Longitudes tras NFC y trim, en puntos de código. Cada variante restaura una copia **aislada de QA** del fixture, con documentos/códigos únicos dentro de ella; ningún script de borrado de originales o de datos compartidos se autoriza aquí. El manifest registra caso/build/semilla y referencias. Reloj/inyección son controles del harness de QA, nunca nuevos campos REST.

### A.2 Procedimiento y oráculo común

1. Cargar fixture y capturar estado/saldos/historial inicial; autorizar al actor indicado.
2. Aplicar únicamente la mutación de la fila; enviar la ruta/cuerpo de la fuente o tabla. Las demás propiedades son las del fixture y del cuerpo canónico siguiente.
3. Registrar HTTP, `error.code/fields`, cabeceras y cuerpo saneado; consultar recursos y operación autorizada; comparar persistencia e historial.
4. Éxito: una sola confirmación, importes exactos, estado y snapshots de contrato. Rechazo: cero movimientos/compromisos adicionales por ese intento, importe/disponibilidad previos conservados; un vencimiento independiente puede materializarse. La existencia de un cliente previo no se revierte.

Evidencia **prevista**, nunca adjunta como si existiera: E-API (request saneado, response, request_id/operation_id y cabeceras); E-DATA (snapshots antes/después y conteos por pieza/reserva); E-TIME (reloj, t*, instantes y traza del detector); E-RACE (dos actores, barrera y secuencia ordenada de confirmación); E-REC (fallo inyectado, reinicio y recuperación); E-PERF (muestras y percentiles); E-UI (captura sin PII/credenciales, solo si existe UI).

| Perfil de POST | Actor / fixture | Cuerpo canónico adicional a F y clientes |
|---|---|---|
| B1 `/rings` | ADM1; A1 aún no existe | Los 9 campos de F de inventario. |
| B2 `/tariff-versions` | ADM1; F | metal ORO_18K, effective_date `2026-12-21`, price_per_gram `200.00`, reason `Ajuste QA`. |
| B3 `/customers` | VEN1; C1 aún no existe | Los 4 campos de C1. |
| B4 `/reservations` | VEN1; F, C1 | ring_id A1, customer_id C1, amount `525.00`, referencia nueva, expected_price `1500.00`, expected_tariff_version_id TV1. |
| B5 `/sales` | VEN1; F, C1 | Los mismos campos que B4, amount `1500.00`. |
| B6 `/reservations/R1/settlements` | VEN1; R protegida | customer_id C1, amount `975.00`, referencia nueva, expected_price `1500.00`, versión TV1. |
| B7 `/reservations/R1/refunds` | ADM1; R600 vencida | customer_id C1, amount `600.00`, referencia nueva. |

Salvo reloj específico de un caso, día local `2026-12-21` para B1–B5; B6 el `2026-12-22`, sin requerir nueva tarifa; B7 el `2027-01-21T10:00:00.000-05:00`. Los perfiles se aíslan; B6 no se ejecuta sobre una pieza disponible ni B7 sobre una reserva aún vigente.

## B. Inventario y trazabilidad

La tabla D.1 es a la vez el inventario por escenario y la matriz trazable de la skill: cada fila conserva TC, HU, RF/RNF/DT, fuente y técnica. La siguiente vista agrega hallazgos sin repetir 57 casos.

| HU | RF/RNF/DT | Hallazgo | Escenario fuente | TC_ID | Técnica | Cobertura prevista |
|---|---|---|---|---|---|---|
| HU-01 | RF-01/02; RNF-02/03/04/06; DT-05/08/09 | H01-01 a H01-08; R2-07 | U01-S1..S5, A01-S1 | TC-001..005,052,058..061,071..072 | EP/BVA, carrera, replay | Alta completa, dominio, documentos, unicidad/roles; consulta nunca autoriza una venta. |
| HU-02 | RF-03/04/12; RNF-01/02/03/04; DT-01/02/06 | H02-01 a H02-08; R2-01/02/03/07 | U02-S1..S6, A02-S1 | TC-006..011,053,062..063,069 | EP/BVA, versiones, temporal | HALF_UP, ausencia de tarifa, historial inmutable y versiones coherentes. |
| HU-03 | RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | H03-01 a H03-08; R2-07 | U03-S1..S9, A03-S1 | TC-012..020,054,064..076,078..080 | EP/BVA/DT/PW/estados | Cliente, mínimo, límites, exclusividad y adelanto atómico. |
| HU-04A | RF-04/05/07/09/12; RNF-01..06; DT-02..10 | H04-03/05/06/08; L-02 | U04A-S1..S5, A04A-S1 | TC-021..025,055,068..080 | BVA, carrera, recuperación | Venta exacta, tarifa de hoy, pieza disponible, único pago. |
| HU-04B | RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 | H04-01 a H04-08; R2-02/04/06/07 | U04B-S1..S8, A04B-S1 | TC-026..033,056,068..080 | BVA temporal/DT/estados | Máximo original/candidato, piedra fija, igualdad de corte, no liquidación vencida. |
| HU-05 | RF-05/10/11/12; RNF-02..06; DT-03..11 | H05-01 a H05-08; R2-04/07; L-02/03 | U05-S1..S8, A05-S1 | TC-034..041,057,070..080 | DT/estados/carrera/replay | Devolución íntegra/única, referencia y administrador, liberación posterior. |
| Todas según ruta | RF/RNF anteriores; DT-05/07/09/10 | R2-05/06/07; L-01/02/03 | T-01..T-10 | TC-042..051,071..075,078..080 | Seguridad, precedencia, resiliencia, carga | Identidad de intención, errores, trazas, filtros/consulta, objetivos de respuesta. |

Las menciones abreviadas RNF-01..06/DT son rangos de IDs ya definidos, no nuevos requisitos. En 08 se enlazan los grupos a riesgos concretos; una prioridad P1/P2 allí corresponde a RBT y no a la escala P0/P1/P2 de la auditoría.

## C. Diseño de técnicas

### C.1 EP y BVA, deuda R2-07

| Dominio | Particiones y representantes | Fronteras / unidad | Caso dueño (sin duplicación) |
|---|---|---|---|
| Metal/tipo documental | Permitidos ORO_18K/PLATA_950; GARANTIA/CERTIFICACION; excluido ORO_14K y enum desconocido/null. | Discretos; no ordenar como número. | TC-003,071,076; tipos inválidos en TC-079. |
| Peso | Positivo admitido, cero/negativo, exceso, escala inválida. | 0.001–999.999 g, unidad 0.001; no usar 0.01 g como mínimo. | TC-002 preserva sus 6 filas; TC-069 formatos. |
| Talla y textos | Entero/tipo incorrecto; vacío, longitud válida/excesiva; controles, NFC y texto literal. | Talla 1–40 (±1); textos ±1 punto de código tras NFC. | TC-003,052,058..059,061..062,064..067,071..072. |
| Piedra/tarifa | Piedra cero permitido vs negativa/excesiva; tarifa estrictamente positiva. | Piedra 0.00–9999999.99, tarifa 0.01–99999.99, unidad 0.01. | TC-003/007/060/069; TC-053 precio derivado cero. |
| Pago y precio esperado | Escala/tipo inválido; valor admitido pero negocio incorrecto; valor exacto. | 0.01–999999999.99 (±0.01); además 35 % y saldo exacto. | TC-014/020/022/028/035/068/069. Un máximo técnico válido no equivale a pago correcto. |
| Fechas | Real dentro de rango, fuera, imposible, bisiesta. | 2000-01-01..2100-12-31, ±1 día; cortes de operación ±1 ms. | TC-018/030/031/040/063/077. |
| Cliente y referencias | Longitud/formato permitidos, normalización, duplicado, sintético vs dominio real. | Teléfono 8–15 dígitos, documento 3–20; referencias 5–40. | TC-013/041/054/064..072/080. |
| Paginación | Válido, omitido, fuera, tipo/estado/filtro inválido. | limit 1–100, offset 0–100000, ±1; defaults 50/0. | TC-073 con datos estáticos P; L-01 no promete snapshot entre páginas con escrituras. |
| UUID y transporte | UUID v4 canónico válido, ausente, versión/formato incorrectos; JSON/tipo/tamaño. | 65536 bytes admitidos / 65537 no; sesión a los 30 min. | TC-047/071/075/079. No probar resistencia criptográfica del UUID. |

Email: dominio fijo `example.test` y local 1–64 hacen que la longitud máxima **factible** sea 77 (64+1+12), aunque el contrato dé techo general 254. Longitudes 254/255 violan también local o dominio: se prueban como inválidas, sin inventar un email válido de 254 caracteres. El mínimo factible es 14. No existe un umbral comercial adicional de seguridad que haya que fabricar para BVA.

### C.2 Tablas de decisión y precedencia

Tabla D-L de liquidación. Es una tabla comprimida por precedencia: `—` significa condición indiferente después de resolver una fila superior; no representa un valor inventado. Sesión, esquema y recursos válidos salvo mutación de TC-074.

| Regla | Estado/vigencia | Titular | Protección | Tarifa hoy | Expected precio/versión | Pago | Acción / dueño |
|---|---|---|---|---|---|---|---|
| DL1 | LIQUIDADA/DEVUELTA | — | — | — | — | — | 409 RESERVATION_NOT_ACTIVE; TC-029-V04, TC-077-V04. |
| DL2 | ACTIVA vencida o VENCIDA_PENDIENTE_DEVOLUCION | — | — | — | — | — | 409 RESERVATION_EXPIRED; TC-029-V03,031. |
| DL3 | ACTIVA vigente | Distinto | — | — | — | — | 409 CUSTOMER_MISMATCH; TC-029-V01. |
| DL4 | ACTIVA vigente | Titular | Sí | Indiferente | Original correcto | Exacto | 201, precio original; TC-026. |
| DL5 | ACTIVA vigente | Titular | No | Ausente | — | — | 409 RATE_MISSING; TC-029-V02. |
| DL6 | ACTIVA vigente | Titular | Cualquiera | Aplicable (original si protegida) | Obsoleto | — | 409 PRICE_CHANGED; TC-033 y TC-074-V12. |
| DL7 | ACTIVA vigente | Titular | Cualquiera | Aplicable | Correcto | Distinto | 422 PAYMENT_AMOUNT_MISMATCH; TC-028-V01/V03. |
| DL8 | ACTIVA vigente | Titular | No | Presente | Correcto | Exacto | 201, mayor de precios; TC-056 (bajada/igualdad/subida). |

No protegido implica fecha posterior al corte de protección **y anterior** a expires_at. Combinación «vencida y protegida» no se usa para autorizar liquidación; cualquier composición de fixture acaba en DL2 antes de tarifa. No se construye una tarifa de «hoy» partiendo del reloj del cliente.

| Regla de devolución | Condición prioritaria | Acción / dueño |
|---|---|---|
| DD1 | Actor vendedor | 403 FORBIDDEN antes de negocio; TC-036. |
| DD2 | DEVUELTA | 409 REFUND_ALREADY_CONFIRMED; TC-037-V03. |
| DD3 | LIQUIDADA o ACTIVA aún no vencida | 409 REFUND_NOT_DUE; TC-037-V01/V02. |
| DD4 | Vencida, cliente distinto | 409 CUSTOMER_MISMATCH; TC-057. |
| DD5 | Vencida, titular, referencia ya usada | 409 DUPLICATE_PAYMENT_REFERENCE; TC-041. |
| DD6 | Vencida, titular, referencia nueva, importe distinto | 422 REFUND_AMOUNT_MISMATCH; TC-035-V01/V03. |
| DD7 | Vencida, titular, referencia nueva, importe real exacto | 201 DEVUELTA + DISPONIBLE; TC-034/035-V02. |

Esquema y recursos se validan antes de estas condiciones. Replay terminal autorizado se resuelve antes de negocio: TC-039,032,078. Dos claves diferentes no activan replay; compiten por la restricción de dominio TC-038. TC-074 define las combinaciones entre niveles de precedencia; los defectos de esquema simultáneos se comprueban por `fields`, no por un código de negocio posterior.

### C.3 Transiciones y eventos prohibidos

| Estado inicial (reserva/pieza) | Evento | Resultado esperado | Caso dueño |
|---|---|---|---|
| — / DISPONIBLE | Reserva admisible | ACTIVA / RESERVADA, un adelanto | TC-012/014. |
| — / DISPONIBLE | Venta completa | — / VENDIDA, una venta/pago | TC-021/022. |
| ACTIVA / RESERVADA | Termina protección | ACTIVA / RESERVADA, sin liberar ni cobrar | TC-077-V01. |
| ACTIVA / RESERVADA | Liquidación válida | LIQUIDADA / VENDIDA | TC-026/028/031-V01/056. |
| ACTIVA / RESERVADA | expires_at alcanzado | VENCIDA_PENDIENTE_DEVOLUCION / RESERVADA | TC-031-V02/V03,040. |
| Vencida efectiva pero aún ACTIVA persistida | Devolución íntegra | DEVUELTA / DISPONIBLE en confirmación atómica | TC-077-V02. |
| VENCIDA_PENDIENTE_DEVOLUCION / RESERVADA | Devolución íntegra | DEVUELTA / DISPONIBLE | TC-034/035-V02. |
| DEVUELTA / DISPONIBLE | Nueva reserva y replay de devolución vieja | Nueva ACTIVA / RESERVADA, sin segundo reembolso | TC-039. |
| RESERVADA o VENDIDA | Nueva venta directa | Rechazo sin nueva venta | TC-023. |
| LIQUIDADA o DEVUELTA | Nueva liquidación | 409 RESERVATION_NOT_ACTIVE | TC-029-V04,077-V04. |
| PENDING de operación | Timeout/reintento | Un ejecutor; después SUCCEEDED o RETRYABLE comprobado | TC-043/044/045/078. |
| REJECTED de negocio | Replay idéntico / contenido cambiado | Mismo rechazo / IDEMPOTENCY_CONFLICT | TC-078-V01. |

El detector tras reinicio preserva LIQUIDADA y materializa solo las vencidas pendientes, TC-077-V03. GET de estado efectivo no escribe; ese contraste se añade en TC-077, sin depender de una tabla física inventada.

### C.4 Pairwise de reserva válida

Factores sin restricciones entre sus valores: metal {oro, plata}, actor {vendedor, administrador}, documento de piedra {garantía, certificación}, adelanto {35 %, 60 %}. Todos los casos son pieza disponible, cliente C1, tarifa actual y precio esperado correcto. Plata: peso 5.000, tarifa 20.00, piedra 500.00 → total 600.00; oro usa F → 1500.00. Garantía GAR-001, certificación CERT-001; ambos con certificado MET-001.

| PW | Metal | Actor | Piedra | Adelanto / saldo | TC dueño |
|---|---|---|---|---|---|
| PW01 | Oro | VEN1 | GARANTIA | 525.00 / 975.00 | TC-012-V01 existente, no sumar ejecución. |
| PW02 | Oro | VEN1 | CERTIFICACION | 900.00 / 600.00 | TC-076-V01 |
| PW03 | Oro | ADM1 | GARANTIA | 900.00 / 600.00 | TC-076-V02 |
| PW04 | Oro | ADM1 | CERTIFICACION | 525.00 / 975.00 | TC-076-V03 |
| PW05 | Plata | VEN1 | GARANTIA | 360.00 / 240.00 | TC-076-V04 |
| PW06 | Plata | VEN1 | CERTIFICACION | 210.00 / 390.00 | TC-076-V05 |
| PW07 | Plata | ADM1 | GARANTIA | 210.00 / 390.00 | TC-076-V06 |
| PW08 | Plata | ADM1 | CERTIFICACION | 360.00 / 240.00 | TC-076-V07 |

Hay 6 pares de factores × 4 combinaciones = **24 pares factibles**. Los ocho renglones cubren los cuatro pares de valores para cada pareja de columnas; se verificará con enumeración del diseño. El espacio completo tiene 16 combinaciones; este diseño reduce a 8, una ya existente. No implica cobertura de interacciones de 3/4 factores. Role denial, tarifas ausentes, reloj/cortes, carrera y replay se mantienen en casos específicos; no se mezclan como si fueran combinaciones válidas de esta tabla.

## D. Matriz de casos

### D.1 Casos reutilizados: una fuente, un TC

En cada fila, **P/G/W/T** remite a los Given/When/Then íntegros del escenario fuente, con F/R y alias concretados en A. Evidence E0 = E-API + E-DATA; sumar la indicada. Capa API/BD significa API y comprobación de persistencia de solo lectura. `Examples V01..` conserva filas en orden exacto, sin eliminarlas. La prioridad preliminar es una propuesta de diseño; 08 es la prioridad definitiva.

| TC_ID | HU/RF/RNF/DT | Escenario fuente/variante | Título | Técnica | Prioridad preliminar | Capa (UI/API/BD) | Precondición/fixture | Datos concretos | Pasos | Resultado esperado | Evidencia prevista | Estado |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-001 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 | 05:38 U01-S1; V01..V01 | Alta completa y consulta | Funcional/EP | P2 | API/BD | F/B1 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U01-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-002 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 | 05:47 U01-S2; V01..V06 | Fronteras de peso y escala | EP/BVA/decisión | P2 | API/BD | F/B1 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U01-S2 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-003 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 | 05:62 U01-S3; V01..V06 | Rechazar dominio y documentación incompleta | EP/BVA/decisión | P2 | API/BD | F/B1 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U01-S3 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-004 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 | 05:77 U01-S4; V01..V01 | Altas concurrentes del mismo código normalizado | Concurrencia/estados | P2 | API/BD | F/B1 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U01-S4 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-RACE/E-TIME | NOT_RUN |
| TC-005 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 | 05:86 U01-S5; V01..V01 | Vendedor intenta dar de alta | Funcional/EP | P2 | API/BD | F/B1 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U01-S5 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-006 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 | 05:103 U02-S1; V01..V01 | Corregir tarifa sin reescribir una reserva | Funcional/EP | P1 | API/BD | F/B2 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U02-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-007 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 | 05:112 U02-S2; V01..V04 | Fronteras de tarifa | EP/BVA/decisión | P1 | API/BD | F/B2 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U02-S2 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-008 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 | 05:124 U02-S3; V01..V03 | HALF_UP del componente metal | EP/BVA/decisión | P1 | API/BD | F/B2 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U02-S3 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-009 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 | 05:136 U02-S4; V01..V01 | Falta tarifa del día | Funcional/EP | P1 | API/BD | F/B2 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U02-S4 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-010 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 | 05:143 U02-S5; V01..V01 | Correcciones simultáneas ordenadas | Concurrencia/estados | P1 | API/BD | F/B2 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U02-S5 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-RACE/E-TIME | NOT_RUN |
| TC-011 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 | 05:152 U02-S6; V01..V01 | Respuesta perdida al crear versión | Idempotencia/resiliencia | P1 | API/BD | F/B2 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U02-S6 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-REC | NOT_RUN |
| TC-012 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | 05:169 U03-S1; V01..V01 | Reservar con adelanto mínimo | Funcional/EP | P1 | API/BD | F/Q/R/B3/B4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U03-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-013 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | 05:180 U03-S2; V01..V05 | Datos de cliente inválidos | EP/BVA/decisión | P2 | API/BD | F/Q/R/B3/B4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U03-S2 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-014 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | 05:194 U03-S3; V01..V05 | Mínimo elevado al céntimo y máximo inferior al total | EP/BVA/decisión | P1 | API/BD | F/Q/R/B3/B4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U03-S3 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-015 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | 05:209 U03-S4; V01..V01 | Rechazar segunda reserva y conservar la existente | Funcional/EP | P1 | API/BD | F/Q/R/B3/B4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U03-S4 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-016 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | 05:217 U03-S5; V01..V01 | Reserva compite con venta directa | Concurrencia/estados | P1 | API/BD | F/Q/R/B3/B4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U03-S5 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-RACE/E-TIME | NOT_RUN |
| TC-017 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | 05:226 U03-S6; V01..V01 | Doble clic y respuesta de reserva perdida | Idempotencia/resiliencia | P1 | API/BD | F/Q/R/B3/B4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U03-S6 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-REC | NOT_RUN |
| TC-018 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | 05:233 U03-S7; V01..V03 | Vencimiento por mes calendario | EP/BVA/decisión | P1 | API/BD | F/Q/R/B3/B4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U03-S7 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-019 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | 05:244 U03-S8; V01..V01 | Tarifa cambia entre consulta y confirmación | Funcional/EP | P1 | API/BD | F/Q/R/B3/B4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U03-S8 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-020 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 | 05:252 U03-S9; V01..V01 | Precio que no permite adelanto inferior al total | Funcional/EP | P1 | API/BD | F/Q/R/B3/B4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U03-S9 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-021 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 | 05:269 U04A-S1; V01..V01 | Venta de pieza disponible | Funcional/EP | P1 | API/BD | F/B5 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04A-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-022 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 | 05:276 U04A-S2; V01..V03 | Frontera de pago completo | EP/BVA/decisión | P1 | API/BD | F/B5 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04A-S2 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-023 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 | 05:288 U04A-S3; V01..V02 | Pieza no disponible | EP/BVA/decisión | P1 | API/BD | F/B5 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04A-S3 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-024 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 | 05:299 U04A-S4; V01..V01 | Dos ventas simultáneas | Concurrencia/estados | P1 | API/BD | F/B5 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04A-S4 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-RACE/E-TIME | NOT_RUN |
| TC-025 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 | 05:306 U04A-S5; V01..V01 | Reintento después de cambiar el día y perder respuesta | Idempotencia/resiliencia | P1 | API/BD | F/B5 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04A-S5 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-REC | NOT_RUN |
| TC-026 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 | 05:324 U04B-S1; V01..V01 | Precio protegido aunque falte tarifa del día | Funcional/EP | P1 | API/BD | R/B6 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04B-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-027 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 | 05:333 U04B-S2; V01..V05 | Subida, igualdad y bajada después de protección | EP/BVA/decisión | P1 | API/BD | R/B6 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04B-S2 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-028 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 | 05:350 U04B-S3; V01..V03 | Pago exacto de liquidación | EP/BVA/decisión | P1 | API/BD | R/B6 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04B-S3 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-029 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 | 05:362 U04B-S4; V01..V04 | Titular, vencimiento y ausencia de tarifa | EP/BVA/decisión | P1 | API/BD | R/B6 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04B-S4 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-030 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 | 05:376 U04B-S5; V01..V02 | Igualdad en corte de protección | EP/BVA/decisión | P1 | API/BD | R/B6 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04B-S5 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-031 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 | 05:387 U04B-S6; V01..V03 | Liquidación en vuelo y detector de vencimiento | Concurrencia/estados | P1 | API/BD | R/B6 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04B-S6 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-RACE/E-TIME | NOT_RUN |
| TC-032 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 | 05:402 U04B-S7; V01..V01 | Replay de liquidación después del vencimiento | Idempotencia/resiliencia | P1 | API/BD | R/B6 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04B-S7 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-REC | NOT_RUN |
| TC-033 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 | 05:410 U04B-S8; V01..V01 | Cambia versión aunque el máximo conserve precio | Funcional/EP | P1 | API/BD | R/B6 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U04B-S8 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-034 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 | 05:429 U05-S1; V01..V01 | Confirmar devolución íntegra | Funcional/EP | P1 | API/BD | R600/B7 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U05-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-035 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 | 05:437 U05-S2; V01..V03 | Frontera de devolución íntegra | EP/BVA/decisión | P1 | API/BD | R600/B7 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U05-S2 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-036 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 | 05:449 U05-S3; V01..V01 | Vendedor no confirma devoluciones | Funcional/EP | P1 | API/BD | R600/B7 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U05-S3 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-037 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 | 05:456 U05-S4; V01..V03 | Rechazo por ciclo de vida | EP/BVA/decisión | P1 | API/BD | R600/B7 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U05-S4 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-038 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 | 05:468 U05-S5; V01..V01 | Dos administradores con claves distintas | Funcional/EP | P1 | API/BD | R600/B7 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U05-S5 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-039 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 | 05:476 U05-S6; V01..V01 | Replay antiguo después de volver a reservar la pieza | Idempotencia/resiliencia | P1 | API/BD | R600/B7 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U05-S6 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-REC | NOT_RUN |
| TC-040 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 | 05:485 U05-S7; V01..V01 | Domingo y detector repetido | Funcional/EP | P1 | API/BD | R600/B7 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U05-S7 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-041 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 | 05:495 U05-S8; V01..V01 | Referencia simulada ya utilizada | Funcional/EP | P1 | API/BD | R600/B7 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de U05-S8 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-042 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:510 T-01; V01..V08 | UUID reutilizado con otra intención | Idempotencia/resiliencia | P1 | API/BD | B1..B7; selección D.4 + Given fuente | D.4, conserva Examples fuente | P/G/W/T de T-01 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-REC | NOT_RUN |
| TC-043 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:517 T-02; V01..V07 | Misma clave aún en proceso | Idempotencia/resiliencia | P1 | API/BD | B1..B7; selección D.4 + Given fuente | D.4, conserva Examples fuente | P/G/W/T de T-02 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-REC | NOT_RUN |
| TC-044 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:525 T-03; V01..V08 | Timeout con resultado incierto y confirmación persistida | Idempotencia/resiliencia | P1 | API/BD | B1..B7; selección D.4 + Given fuente | D.4, conserva Examples fuente | P/G/W/T de T-03 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-REC | NOT_RUN |
| TC-045 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:538 T-04; V01..V04 | Rollback verificado antes de confirmar | Idempotencia/resiliencia | P1 | API/BD | B1..B7; selección D.4 + Given fuente | D.4, conserva Examples fuente | P/G/W/T de T-04 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 + E-REC | NOT_RUN |
| TC-046 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:546 T-05; V01..V03 | Sesión inválida o rol insuficiente | EP/BVA/decisión | P1 | API/BD | B1..B7; selección D.4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de T-05 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-047 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:557 T-06; V01..V06 | Fronteras de transporte y esquema | EP/BVA/decisión | P1 | API/BD | B1..B7; selección D.4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de T-06 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-048 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:571 T-07; V01..V07 | Otro actor intenta reproducir una operación | Funcional/EP | P1 | API/BD | B1..B7; selección D.4 + Given fuente | D.4, conserva Examples fuente | P/G/W/T de T-07 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-049 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:578 T-08; V01..V01 | Historial reproducible por pieza y cliente | Integración/regresión | P1 | API/BD | B1..B7; selección D.4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de T-08 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-050 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:589 T-09; V01..V07 | Trazas sin datos personales ni credenciales | Integración/regresión | P1 | API/BD | B1..B7; selección D.4 + Given fuente | D.4, conserva Examples fuente | P/G/W/T de T-09 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-051 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 | 05:597 T-10; V01..V01 | Objetivo de respuesta bajo carga de referencia | Funcional/EP | P2 | API/entorno | B1..B7; selección D.4 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de T-10 y A.2 | Then fuente + oráculo sin efectos A.2 | E-PERF | NOT_RUN |
| TC-052 | HU-01; RF-01; RNF-06; DT-08 | 06:78 A01-S1; V01..V04 | Límites de longitud del código | EP/BVA/decisión | P2 | API/BD | F/B1 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de A01-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-053 | HU-02; RF-04; RNF-01/06; DT-02 | 06:128 A02-S1; V01..V03 | Frontera de precio positivo después de HALF_UP | EP/BVA/decisión | P1 | API/BD | Tiny, peso de Examples + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de A02-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-054 | HU-03; RF-05; RNF-06; DT-08 | 06:178 A03-S1; V01..V01 | Documento de cliente duplicado tras normalización | Funcional/EP | P2 | API/BD | C1/B3 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de A03-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-055 | HU-04A; RF-04/09; RNF-01/06; DT-06 | 06:226 A04A-S1; V01..V01 | Nueva venta después de medianoche sin tarifa nueva | Funcional/EP | P1 | API/BD | F, día siguiente sin tarifa/B5 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de A04A-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-056 | HU-04B; RF-08/12; RNF-01/05; DT-02/06 | 06:272 A04B-S1; V01..V03 | Snapshot candidato y snapshot final no se confunden | EP/BVA/decisión | P1 | API/BD | R fuera de protección/B6 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de A04B-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |
| TC-057 | HU-05; RF-05/11; RNF-04/06; DT-07 | 06:326 A05-S1; V01..V01 | Devolución asociada a cliente distinto del titular | Funcional/EP | P1 | API/BD | R600/C2/B7 + Given fuente | Examples íntegros o datos literales de la fuente; A.1 | P/G/W/T de A05-S1 y A.2 | Then fuente + oráculo sin efectos A.2 | E0 | NOT_RUN |

### D.2 Ampliaciones de R2-07 y controles complementarios

| TC_ID | HU/RF/RNF/DT | Escenario fuente/variante | Título | Técnica | Prioridad preliminar | Capa (UI/API/BD) | Precondición/fixture | Datos concretos | Pasos | Resultado esperado | Evidencia prevista | Estado |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TC-058 | HU-01; RF-01; RNF-06; DT-08 | R2-07; D.3 V01..V03 | Talla: límites válidos y tipo | EP/BVA | P2 | API/BD | F/B1 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-059 | HU-01; RF-01; RNF-06; DT-08 | R2-07; D.3 V01..V04 | Descripción de piedra: longitud | EP/BVA | P2 | API/BD | F/B1 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-060 | HU-01/02; RF-01/04; RNF-01/06; DT-01/08 | R2-07; D.3 V01..V04 | Valor de piedra: extremos | EP/BVA | P1 | API/BD | F/B1 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-061 | HU-01; RF-02; RNF-06; DT-08 | R2-07; D.3 V01..V07 | Referencias documentales: longitudes | EP/BVA | P2 | API/BD | F/B1 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-062 | HU-02; RF-03; RNF-05/06; DT-06/08 | R2-07; D.3 V01..V04 | Motivo de versión: límites | EP/BVA | P2 | API/BD | F/B2; TV1 preexistente | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-063 | HU-02; RF-03; RNF-06; DT-06/08 | R2-07; D.3 V01..V08 | Fecha de tarifa: rango y calendario | EP/BVA | P2 | API/BD | F/B2; sin versión para la fecha bajo prueba | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-064 | HU-03; RF-05; RNF-06; DT-08 | R2-07; D.3 V01..V03 | Nombre de cliente: longitud | EP/BVA | P2 | API/BD | C1 aún no existe/B3 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-065 | HU-03; RF-05; RNF-06; DT-08 | R2-07; D.3 V01..V04 | Documento de cliente: dominio | EP/BVA | P2 | API/BD | C1 aún no existe/B3 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-066 | HU-03; RF-05; RNF-06; DT-08 | R2-07; D.3 V01..V06 | Teléfono: longitud y formato | EP/BVA | P2 | API/BD | C1 aún no existe/B3 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-067 | HU-03; RF-05; RNF-04/06; DT-08 | R2-07; D.3 V01..V11 | Correo sintético: límites factibles | EP/BVA | P2 | API/BD | C1 aún no existe/B3 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-068 | HU-03/04A/04B/05; RF-04/06/08/09/11; RNF-01/06; DT-01/02/08 | R2-07; D.3 V01..V08 | Importe y precio esperado: esquema frente a negocio | EP/BVA | P1 | API/BD | B5/F, excepto 0.01 usa Tiny y amount/expected_price 0.01 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-069 | HU-01/02/03/04A; RF-01/03/04/06/09; RNF-01/06; DT-01/08 | R2-07; D.3 V01..V24 | Representación decimal: particiones inválidas | EP | P1 | API/BD | B1 para peso/piedra, B2 para tarifa, B5 para amount/expected_price | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-070 | HU-03/04A/04B/05; RF-06/09/11; RNF-05/06; DT-08 | R2-07; D.3 V01..V06 | Referencia simulada: forma y longitud | EP/BVA | P1 | API/BD | B4/F y C1 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-071 | Todas; RF-01..12 según perfil; RNF-04/06; DT-07/08 | R2-07; D.3 V01..V78 | Obligatoriedad, null y campo adicional por POST | EP/esquema | P2 | API/BD | B1..B7, usar ADM1 autorizado en todas las rutas | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-072 | HU-01/02/03; RF-01/02/03/05; RNF-04/06; DT-08 | R2-07; D.3 V01..V13 | Controles, NFC y texto literal | EP/seguridad | P2 | API/BD/UI si existe | B1 para pieza, B2 para reason, B3 para name | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-073 | Todas; RF-01/03/05/07/10/12; RNF-06; DT-07/08 | R2-07; D.3 V01..V52 | Paginación, filtros y valores por defecto | EP/BVA | P2 | API/BD | P estático de A.1; sesión VEN1 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-074 | HU-03/04A/04B/05; RF-05..11; RNF-04/06; DT-07 | R2-07; D.3 V01..V12 | Precedencia entre errores simultáneos | Tabla de decisión | P1 | API/BD | Perfil por fila; crear C2 y referencias previas cuando se indica | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-075 | Todas; RF-01..12 según perfil; RNF-04; DT-05/09 | R2-07; D.3 V01..V24 | Matriz de sesión, roles y propiedad | EP/seguridad/BVA temporal | P1 | API/BD | B1..B7 y F/R; sesiones de entorno | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-076 | HU-03; RF-01/02/04/05/06/07; RNF-01/02/06; DT-02/08/09 | R2-07; D.3 V01..V07 | Pairwise de reservas válidas | Pairwise | P2 | API/BD | C.4; C1, tarifa/versiones del día por metal | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-077 | HU-03/04B/05; RF-07/08/10/11/12; RNF-02/05/06; DT-03/04/11 | R2-07; D.3 V01..V04 | Estados efectivos y detector tras reinicio | Transiciones/tiempo | P1 | API/BD | R/R600 según fila | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 + E-TIME/E-REC | NOT_RUN |
| TC-078 | Todas según perfil; RF-01/06/09/11/12; RNF-02/03/05/06; DT-05 | R2-07; D.3 V01..V08 | Ciclo de idempotencia y persistencia de claves | Transiciones/recovery | P1 | API/BD | F/R/R600 y B1/B4/B5/B6/B7 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 + E-TIME/E-REC | NOT_RUN |
| TC-079 | HU-01/02/03/04A/05; RF-01/02/03/05/06/09/11; RNF-04/06; DT-05/07/08 | R2-07; D.3 V01..V15 | UUID, transporte y enums no cubiertos | EP/BVA | P2 | API/BD | B4 salvo ruta especificada; ADM1 para B1 | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |
| TC-080 | HU-03/04A/04B; RF-06/09/12; RNF-02/03/05; DT-07/08 | R2-07; D.3 V01..V03 | Duplicidad global de referencia fuera de refund | EP/integración | P1 | API/BD | B4/B5/B6, referencia SIM-PREV-001 confirmada en otra pieza | D.3: filas con valor explícito | A.2 + acción D.3 | HTTP/código/estado e importe de D.3 | E0 | NOT_RUN |

### D.3 Parámetros concretos de ampliación (catálogo único)

Las filas siguientes tienen orden estable: los renglones «reusar TC» enlazan casos existentes y **no consumen número de variante nueva**. Los nuevos se numeran V01.. consecutivamente. Cada tabla/grupo indica ruta, acción y oráculo, que completa la matriz D.2.

#### TC-058 — Talla: límites válidos y tipo

**Ruta/acción:** POST /rings, sustituir size. **Fixture:** F/B1. **Oráculo:** Rechazo sin alta; éxito DISPONIBLE, size exacto.

```gherkin
Feature: TC-058 — Talla: límites válidos y tipo
  Scenario Outline: TC-058 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-058-V01 | size | 1 | 201; una creación y datos conservados |
      | TC-058-V02 | size | 40 | 201; una creación y datos conservados |
      | TC-058-V03 | size | 16.5 como número JSON | 422 VALIDATION_ERROR; fields incluye el campo |
```

**Reutilización, sin nuevas variantes:** TC-003-V02 (size: 0); TC-003-V03 (size: 41).

#### TC-059 — Descripción de piedra: longitud

**Ruta/acción:** POST /rings, sustituir stone_description. **Fixture:** F/B1. **Oráculo:** Conteos A.2; longitud se comprueba tras NFC.

```gherkin
Feature: TC-059 — Descripción de piedra: longitud
  Scenario Outline: TC-059 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-059-V01 | stone_description (0) | cadena vacía | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-059-V02 | stone_description (1) | D | 201; una creación y datos conservados |
      | TC-059-V03 | stone_description (200) | rep(D,200) | 201; una creación y datos conservados |
      | TC-059-V04 | stone_description (201) | rep(D,201) | 422 VALIDATION_ERROR; fields incluye el campo |
```

#### TC-060 — Valor de piedra: extremos

**Ruta/acción:** POST /rings y GET del precio si se crea. **Fixture:** F/B1. **Oráculo:** No precio ni pieza parciales; metal fijo 1000.00.

```gherkin
Feature: TC-060 — Valor de piedra: extremos
  Scenario Outline: TC-060 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-060-V01 | stone_value | 0.00 | 201; una creación y datos conservados; precio 1000.00 |
      | TC-060-V02 | stone_value | 0.01 | 201; una creación y datos conservados; precio 1000.01 |
      | TC-060-V03 | stone_value | 9999999.99 | 201; una creación y datos conservados; precio 10000999.99 |
      | TC-060-V04 | stone_value | 10000000.00 | 422 VALIDATION_ERROR; fields incluye el campo |
```

**Reutilización, sin nuevas variantes:** TC-003-V06 (stone_value: -0.01).

#### TC-061 — Referencias documentales: longitudes

**Ruta/acción:** POST /rings, cambiar una referencia por fila. **Fixture:** F/B1. **Oráculo:** 0 asociaciones y 0 piezas si falla; dos referencias si confirma.

```gherkin
Feature: TC-061 — Referencias documentales: longitudes
  Scenario Outline: TC-061 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-061-V01 | metal_certificate_ref | cadena vacía | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-061-V02 | metal_certificate_ref | rep(R,1) | 201; una creación y datos conservados |
      | TC-061-V03 | metal_certificate_ref | rep(R,100) | 201; una creación y datos conservados |
      | TC-061-V04 | metal_certificate_ref | rep(R,101) | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-061-V05 | stone_document_ref | rep(R,1) | 201; una creación y datos conservados |
      | TC-061-V06 | stone_document_ref | rep(R,100) | 201; una creación y datos conservados |
      | TC-061-V07 | stone_document_ref | rep(R,101) | 422 VALIDATION_ERROR; fields incluye el campo |
```

**Reutilización, sin nuevas variantes:** TC-003-V05 (stone_document_ref: cadena vacía).

#### TC-062 — Motivo de versión: límites

**Ruta/acción:** POST /tariff-versions. **Fixture:** F/B2; TV1 preexistente. **Oráculo:** Solo filas admitidas crean otra versión.

```gherkin
Feature: TC-062 — Motivo de versión: límites
  Scenario Outline: TC-062 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-062-V01 | reason | rep(R,4) | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-062-V02 | reason | rep(R,5) | 201; version 2, TV1 intacta |
      | TC-062-V03 | reason | rep(R,200) | 201; version 2, TV1 intacta |
      | TC-062-V04 | reason | rep(R,201) | 422 VALIDATION_ERROR; fields incluye el campo |
```

#### TC-063 — Fecha de tarifa: rango y calendario

**Ruta/acción:** POST /tariff-versions. **Fixture:** F/B2; sin versión para la fecha bajo prueba. **Oráculo:** No retrodata movimientos ni modifica snapshots de operaciones.

```gherkin
Feature: TC-063 — Fecha de tarifa: rango y calendario
  Scenario Outline: TC-063 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-063-V01 | effective_date | 1999-12-31 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-063-V02 | effective_date | 2000-01-01 | 201; version 1 para esa fecha |
      | TC-063-V03 | effective_date | 2000-01-02 | 201; version 1 para esa fecha |
      | TC-063-V04 | effective_date | 2100-12-30 | 201; version 1 para esa fecha |
      | TC-063-V05 | effective_date | 2100-12-31 | 201; version 1 para esa fecha |
      | TC-063-V06 | effective_date | 2101-01-01 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-063-V07 | effective_date | 2026-02-29 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-063-V08 | effective_date | 2028-02-29 | 201; version 1 para esa fecha |
```

#### TC-064 — Nombre de cliente: longitud

**Ruta/acción:** POST /customers. **Fixture:** C1 aún no existe/B3. **Oráculo:** Una creación solo para entradas admitidas.

```gherkin
Feature: TC-064 — Nombre de cliente: longitud
  Scenario Outline: TC-064 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-064-V01 | name | N | 201; una creación y datos conservados |
      | TC-064-V02 | name | rep(N,100) | 201; una creación y datos conservados |
      | TC-064-V03 | name | rep(N,101) | 422 VALIDATION_ERROR; fields incluye el campo |
```

**Reutilización, sin nuevas variantes:** TC-013-V01 (name: cadena vacía).

#### TC-065 — Documento de cliente: dominio

**Ruta/acción:** POST /customers. **Fixture:** C1 aún no existe/B3. **Oráculo:** No aplicar validación oficial de DNI; duplicados en TC-054.

```gherkin
Feature: TC-065 — Documento de cliente: dominio
  Scenario Outline: TC-065 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-065-V01 | document | QA1 | 201; una creación y datos conservados |
      | TC-065-V02 | document | rep(A,20) | 201; una creación y datos conservados |
      | TC-065-V03 | document | rep(A,21) | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-065-V04 | document | QA_001 | 422 VALIDATION_ERROR; fields incluye el campo |
```

**Reutilización, sin nuevas variantes:** TC-013-V02 (document: QA).

#### TC-066 — Teléfono: longitud y formato

**Ruta/acción:** POST /customers. **Fixture:** C1 aún no existe/B3. **Oráculo:** Sin llamadas/envíos ni verificación de proveedor.

```gherkin
Feature: TC-066 — Teléfono: longitud y formato
  Scenario Outline: TC-066 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-066-V01 | phone | +1234567 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-066-V02 | phone | +12345678 | 201; una creación y datos conservados |
      | TC-066-V03 | phone | +123456789012345 | 201; una creación y datos conservados |
      | TC-066-V04 | phone | +1234567890123456 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-066-V05 | phone | 12345678 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-066-V06 | phone | +1234567A | 422 VALIDATION_ERROR; fields incluye el campo |
```

#### TC-067 — Correo sintético: límites factibles

**Ruta/acción:** POST /customers. **Fixture:** C1 aún no existe/B3. **Oráculo:** El global 254 no es alcanzable válidamente; observar fields.email sin inventar orden de subvalidaciones.

```gherkin
Feature: TC-067 — Correo sintético: límites factibles
  Scenario Outline: TC-067 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-067-V01 | email | @example.test | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-067-V02 | email | a@example.test | 201; una creación y datos conservados |
      | TC-067-V03 | email | rep(a,64)+@example.test | 201; una creación y datos conservados |
      | TC-067-V04 | email | rep(a,65)+@example.test | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-067-V05 | email | a@@example.test | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-067-V06 | email | a b@example.test | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-067-V07 | email | a@EXAMPLE.TEST | 201; una creación y datos conservados; dominio normalizado example.test |
      | TC-067-V08 | email | a@b (3 caracteres) | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-067-V09 | email | @b (2 caracteres) | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-067-V10 | email | rep(a,241)+@example.test (254) | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-067-V11 | email | rep(a,242)+@example.test (255) | 422 VALIDATION_ERROR; fields incluye el campo |
```

**Reutilización, sin nuevas variantes:** TC-013-V04 (email: uno@correo-real.com).

#### TC-068 — Importe y precio esperado: esquema frente a negocio

**Ruta/acción:** POST /sales; mutar un campo y mantener el otro en precio aplicable. **Fixture:** B5/F, excepto 0.01 usa Tiny y amount/expected_price 0.01. **Oráculo:** Un techo técnico admitido no permite cobrar un precio distinto; errores sin pago.

```gherkin
Feature: TC-068 — Importe y precio esperado: esquema frente a negocio
  Scenario Outline: TC-068 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-068-V01 | amount | 0.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-068-V02 | amount | 0.01 | 201 con Tiny, pago/precio 0.01 |
      | TC-068-V03 | amount | 999999999.99 | 422 PAYMENT_AMOUNT_MISMATCH en F |
      | TC-068-V04 | amount | 1000000000.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-068-V05 | expected_price | 0.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-068-V06 | expected_price | 0.01 | 201 con Tiny, pago/precio 0.01 |
      | TC-068-V07 | expected_price | 999999999.99 | 409 PRICE_CHANGED en F; current_price 1500.00 |
      | TC-068-V08 | expected_price | 1000000000.00 | 422 VALIDATION_ERROR; fields incluye el campo |
```

#### TC-069 — Representación decimal: particiones inválidas

**Ruta/acción:** POST del perfil indicado, un campo por variante. **Fixture:** B1 para peso/piedra, B2 para tarifa, B5 para amount/expected_price. **Oráculo:** Nunca redondear entradas inválidas; peso conserva tres decimales e importes dos.

```gherkin
Feature: TC-069 — Representación decimal: particiones inválidas
  Scenario Outline: TC-069 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-069-V01 | net_weight_g | 1,000 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V02 | net_weight_g | 1e0 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V03 | net_weight_g | +1.000 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V04 | net_weight_g | 01.000 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V05 | price_per_gram | 1,00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V06 | price_per_gram | 1e0 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V07 | price_per_gram | +1.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V08 | price_per_gram | 01.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V09 | price_per_gram | 1.001 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V10 | stone_value | 1,00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V11 | stone_value | 1e0 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V12 | stone_value | +1.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V13 | stone_value | 01.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V14 | stone_value | 1.001 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V15 | amount | 1,00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V16 | amount | 1e0 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V17 | amount | +1.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V18 | amount | 01.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V19 | amount | 1.001 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V20 | expected_price | 1,00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V21 | expected_price | 1e0 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V22 | expected_price | +1.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V23 | expected_price | 01.00 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-069-V24 | expected_price | 1.001 | 422 VALIDATION_ERROR; fields incluye el campo |
```

**Reutilización, sin nuevas variantes:** TC-002-V06 (net_weight_g: 1.0001).

#### TC-070 — Referencia simulada: forma y longitud

**Ruta/acción:** POST /reservations; cambiar payment_reference. **Fixture:** B4/F y C1. **Oráculo:** Si confirma, un adelanto 525.00 y saldo 975.00; si falla, cero adelantos.

```gherkin
Feature: TC-070 — Referencia simulada: forma y longitud
  Scenario Outline: TC-070 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-070-V01 | payment_reference | SIM- | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-070-V02 | payment_reference | SIM-A | 201 ACTIVA; referencia SIM-A |
      | TC-070-V03 | payment_reference | SIM-+rep(A,36) | 201 ACTIVA; longitud 40 |
      | TC-070-V04 | payment_reference | SIM-+rep(A,37) | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-070-V05 | payment_reference | REAL-A | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-070-V06 | payment_reference | sim-nueva1 | 201; referencia normalizada SIM-NUEVA1 |
```

#### TC-071 — Obligatoriedad, null y campo adicional por POST

**Ruta/acción:** POST del perfil, una mutación por fila. **Fixture:** B1..B7, usar ADM1 autorizado en todas las rutas. **Oráculo:** fields identifica exactamente el campo mutado; no consumir clave por error de esquema. 37 campos requeridos x 2 + 7 extras = 81 filas, 3 reusadas, 78 nuevas.

```gherkin
Feature: TC-071 — Obligatoriedad, null y campo adicional por POST
  Scenario Outline: TC-071 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-071-V01 | B1.code | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V02 | B1.code | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V03 | B1.metal | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V04 | B1.metal | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V05 | B1.size | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V06 | B1.size | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V07 | B1.net_weight_g | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V08 | B1.net_weight_g | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V09 | B1.stone_description | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V10 | B1.stone_description | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V11 | B1.stone_value | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V12 | B1.stone_value | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V13 | B1.metal_certificate_ref | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V14 | B1.stone_document_type | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V15 | B1.stone_document_type | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V16 | B1.stone_document_ref | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V17 | B1.stone_document_ref | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V18 | B1.confirmed_by | campo adicional UUID de ADM1 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V19 | B2.metal | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V20 | B2.metal | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V21 | B2.effective_date | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V22 | B2.effective_date | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V23 | B2.price_per_gram | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V24 | B2.price_per_gram | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V25 | B2.reason | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V26 | B2.reason | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V27 | B2.confirmed_by | campo adicional UUID de ADM1 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V28 | B3.name | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V29 | B3.name | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V30 | B3.document | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V31 | B3.phone | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V32 | B3.phone | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V33 | B3.email | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V34 | B3.email | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V35 | B3.confirmed_by | campo adicional UUID de ADM1 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V36 | B4.ring_id | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V37 | B4.ring_id | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V38 | B4.customer_id | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V39 | B4.customer_id | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V40 | B4.amount | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V41 | B4.amount | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V42 | B4.payment_reference | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V43 | B4.payment_reference | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V44 | B4.expected_price | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V45 | B4.expected_price | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V46 | B4.expected_tariff_version_id | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V47 | B4.expected_tariff_version_id | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V48 | B4.confirmed_by | campo adicional UUID de ADM1 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V49 | B5.ring_id | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V50 | B5.ring_id | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V51 | B5.customer_id | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V52 | B5.customer_id | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V53 | B5.amount | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V54 | B5.amount | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V55 | B5.payment_reference | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V56 | B5.payment_reference | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V57 | B5.expected_price | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V58 | B5.expected_price | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V59 | B5.expected_tariff_version_id | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V60 | B5.expected_tariff_version_id | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V61 | B5.confirmed_by | campo adicional UUID de ADM1 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V62 | B6.customer_id | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V63 | B6.customer_id | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V64 | B6.amount | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V65 | B6.amount | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V66 | B6.payment_reference | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V67 | B6.payment_reference | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V68 | B6.expected_price | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V69 | B6.expected_price | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V70 | B6.expected_tariff_version_id | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V71 | B6.expected_tariff_version_id | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V72 | B6.confirmed_by | campo adicional UUID de ADM1 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V73 | B7.customer_id | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V74 | B7.customer_id | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V75 | B7.amount | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V76 | B7.amount | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V77 | B7.payment_reference | propiedad ausente | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-071-V78 | B7.payment_reference | null JSON | 422 VALIDATION_ERROR; fields incluye el campo |
```

**Reutilización, sin nuevas variantes:** TC-003-V04 (B1.metal_certificate_ref: propiedad ausente); TC-013-V05 (B3.document: propiedad ausente); TC-047-V06 (B7.confirmed_by: campo adicional UUID de ADM1).

#### TC-072 — Controles, NFC y texto literal

**Ruta/acción:** POST apropiado; GET y UI solo si existe. **Fixture:** B1 para pieza, B2 para reason, B3 para name. **Oráculo:** Ninguna interpretación HTML/rutas; los fallos no crean recursos. UI no disponible se registra como subcomprobación pendiente, no como PASS.

```gherkin
Feature: TC-072 — Controles, NFC y texto literal
  Scenario Outline: TC-072 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-072-V01 | stone_description | QA + carácter U+0001 + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V02 | stone_description | QA + carácter U+007F + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V03 | metal_certificate_ref | QA + carácter U+0001 + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V04 | metal_certificate_ref | QA + carácter U+007F + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V05 | stone_document_ref | QA + carácter U+0001 + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V06 | stone_document_ref | QA + carácter U+007F + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V07 | name | QA + carácter U+0001 + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V08 | name | QA + carácter U+007F + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V09 | reason | QA + carácter U+0001 + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V10 | reason | QA + carácter U+007F + QA | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V11 | name | rep(e + U+0301,100) | 201; tras NFC longitud 100 |
      | TC-072-V12 | name | rep(e + U+0301,101) | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-072-V13 | stone_description | <b>diamante</b> | 201; conservar texto literal, UI futura muestra etiquetas sin interpretarlas |
```

#### TC-073 — Paginación, filtros y valores por defecto

**Ruta/acción:** GET de cada ruta; solo parámetro indicado, los otros por defecto. **Fixture:** P estático de A.1; sesión VEN1. **Oráculo:** Orden contractual, total 120 y as_of presente; en offset 100000 lista vacía, no error. El caso omitido comprueba simultáneamente limit=50 y offset=0.

```gherkin
Feature: TC-073 — Paginación, filtros y valores por defecto
  Scenario Outline: TC-073 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-073-V01 | /rings limit | 0 | 422 VALIDATION_ERROR |
      | TC-073-V02 | /rings limit | 1 | 200; 1 items y total 120 |
      | TC-073-V03 | /rings limit | 100 | 200; 100 items y total 120 |
      | TC-073-V04 | /rings limit | 101 | 422 VALIDATION_ERROR |
      | TC-073-V05 | /rings limit | omitido | 200; 50 items y total 120 |
      | TC-073-V06 | /rings offset | -1 | 422 VALIDATION_ERROR |
      | TC-073-V07 | /rings offset | 0 | 200; 50 items, total 120 |
      | TC-073-V08 | /rings offset | 100000 | 200; 0 items, total 120 |
      | TC-073-V09 | /rings offset | 100001 | 422 VALIDATION_ERROR |
      | TC-073-V10 | /tariff-versions limit | 0 | 422 VALIDATION_ERROR |
      | TC-073-V11 | /tariff-versions limit | 1 | 200; 1 items y total 120 |
      | TC-073-V12 | /tariff-versions limit | 100 | 200; 100 items y total 120 |
      | TC-073-V13 | /tariff-versions limit | 101 | 422 VALIDATION_ERROR |
      | TC-073-V14 | /tariff-versions limit | omitido | 200; 50 items y total 120 |
      | TC-073-V15 | /tariff-versions offset | -1 | 422 VALIDATION_ERROR |
      | TC-073-V16 | /tariff-versions offset | 0 | 200; 50 items, total 120 |
      | TC-073-V17 | /tariff-versions offset | 100000 | 200; 0 items, total 120 |
      | TC-073-V18 | /tariff-versions offset | 100001 | 422 VALIDATION_ERROR |
      | TC-073-V19 | /customers limit | 0 | 422 VALIDATION_ERROR |
      | TC-073-V20 | /customers limit | 1 | 200; 1 items y total 120 |
      | TC-073-V21 | /customers limit | 100 | 200; 100 items y total 120 |
      | TC-073-V22 | /customers limit | 101 | 422 VALIDATION_ERROR |
      | TC-073-V23 | /customers limit | omitido | 200; 50 items y total 120 |
      | TC-073-V24 | /customers offset | -1 | 422 VALIDATION_ERROR |
      | TC-073-V25 | /customers offset | 0 | 200; 50 items, total 120 |
      | TC-073-V26 | /customers offset | 100000 | 200; 0 items, total 120 |
      | TC-073-V27 | /customers offset | 100001 | 422 VALIDATION_ERROR |
      | TC-073-V28 | /reservations limit | 0 | 422 VALIDATION_ERROR |
      | TC-073-V29 | /reservations limit | 1 | 200; 1 items y total 120 |
      | TC-073-V30 | /reservations limit | 100 | 200; 100 items y total 120 |
      | TC-073-V31 | /reservations limit | 101 | 422 VALIDATION_ERROR |
      | TC-073-V32 | /reservations limit | omitido | 200; 50 items y total 120 |
      | TC-073-V33 | /reservations offset | -1 | 422 VALIDATION_ERROR |
      | TC-073-V34 | /reservations offset | 0 | 200; 50 items, total 120 |
      | TC-073-V35 | /reservations offset | 100000 | 200; 0 items, total 120 |
      | TC-073-V36 | /reservations offset | 100001 | 422 VALIDATION_ERROR |
      | TC-073-V37 | /history?ring_id=A1 limit | 0 | 422 VALIDATION_ERROR |
      | TC-073-V38 | /history?ring_id=A1 limit | 1 | 200; 1 items y total 120 |
      | TC-073-V39 | /history?ring_id=A1 limit | 100 | 200; 100 items y total 120 |
      | TC-073-V40 | /history?ring_id=A1 limit | 101 | 422 VALIDATION_ERROR |
      | TC-073-V41 | /history?ring_id=A1 limit | omitido | 200; 50 items y total 120 |
      | TC-073-V42 | /history?ring_id=A1 offset | -1 | 422 VALIDATION_ERROR |
      | TC-073-V43 | /history?ring_id=A1 offset | 0 | 200; 50 items, total 120 |
      | TC-073-V44 | /history?ring_id=A1 offset | 100000 | 200; 0 items, total 120 |
      | TC-073-V45 | /history?ring_id=A1 offset | 100001 | 422 VALIDATION_ERROR |
      | TC-073-V46 | /rings status | DESCONOCIDO | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-073-V47 | /reservations status | DESCONOCIDO | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-073-V48 | /tariff-versions effective_date | 2026-02-29 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-073-V49 | /history filtros | sin ring_id ni customer_id | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-073-V50 | /history ring_id | no-es-uuid | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-073-V51 | /rings limit | 1.5 | 422 VALIDATION_ERROR; fields incluye el campo |
      | TC-073-V52 | /rings offset | abc | 422 VALIDATION_ERROR; fields incluye el campo |
```

#### TC-074 — Precedencia entre errores simultáneos

**Ruta/acción:** POST con las dos condiciones por fila. **Fixture:** Perfil por fila; crear C2 y referencias previas cuando se indica. **Oráculo:** Cero efectos del intento; gana el nivel anterior en DT-07. Esquema válido salvo la mutación explícita. Mismo nivel se comprueba por fields; no se inventa un suborden de códigos.

```gherkin
Feature: TC-074 — Precedencia entre errores simultáneos
  Scenario Outline: TC-074 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-074-V01 | B4 | cuerpo 65537 bytes y sin token | 413 PAYLOAD_TOO_LARGE |
      | TC-074-V02 | B4 | JSON { y sin token | 400 INVALID_JSON |
      | TC-074-V03 | B4 | sin token y amount 525.001 | 401 UNAUTHENTICATED |
      | TC-074-V04 | B7 | VEN1 y amount 600.001 | 403 FORBIDDEN |
      | TC-074-V05 | B4 | customer_id inexistente y pieza RESERVADA | 404 RESOURCE_NOT_FOUND |
      | TC-074-V06 | B4 | pieza RESERVADA y expected_price 1700.00 | 409 PIECE_UNAVAILABLE |
      | TC-074-V07 | B6 | titular C2 y sin tarifa, reserva vigente no protegida | 409 CUSTOMER_MISMATCH |
      | TC-074-V08 | B6 | referencia confirmada ya usada y expected_price obsoleto | 409 DUPLICATE_PAYMENT_REFERENCE |
      | TC-074-V09 | B5 | TV2 ya confirmada 250.00 y amount 1499.99 con expected TV1/1500.00 | 409 PRICE_CHANGED |
      | TC-074-V10 | B7 | DEVUELTA y cliente C2 | 409 REFUND_ALREADY_CONFIRMED |
      | TC-074-V11 | B4 | omitir customer_id y amount null | 422 VALIDATION_ERROR; fields incluye ambos campos |
      | TC-074-V12 | B6 protegida | versión original TV1 y TV2 existente; esperar TV2 y pagar 974.99 en vez de 975.00 | 409 PRICE_CHANGED; current_price 1500.00 y current_tariff_version_id TV1; sin cobro |
```

**Reutilización, sin nuevas variantes:** TC-029-V03 (B6: reserva vencida y sin tarifa).

#### TC-075 — Matriz de sesión, roles y propiedad

**Ruta/acción:** Ruta por fila; auth se verifica antes del negocio. **Fixture:** B1..B7 y F/R; sesiones de entorno. **Oráculo:** Denegación sin movimiento ni consumo de clave. Prohibiciones VEN1 en B1/B2/B7 ya cubiertas por TC-005,046-V03,036; permisos de B4/otros por casos positivos/PW.

```gherkin
Feature: TC-075 — Matriz de sesión, roles y propiedad
  Scenario Outline: TC-075 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-075-V01 | B1 | sin token | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V02 | B1 | token expirado | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V03 | B2 | sin token | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V04 | B2 | token expirado | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V05 | B3 | sin token | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V06 | B3 | token expirado | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V07 | B4 | token expirado | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V08 | B5 | sin token | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V09 | B5 | token expirado | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V10 | B6 | sin token | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V11 | B6 | token expirado | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V12 | B7 | sin token | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V13 | B7 | token expirado | 401 UNAUTHENTICATED; WWW-Authenticate Bearer |
      | TC-075-V14 | B3 | VEN1 | 201; una confirmación según perfil |
      | TC-075-V15 | B3 | ADM1 | 201; una confirmación según perfil |
      | TC-075-V16 | B5 | ADM1 | 201; una confirmación según perfil |
      | TC-075-V17 | B6 | ADM1 | 201; una confirmación según perfil |
      | TC-075-V18 | GET /operations/K1 | VEN1 consulta operación ADM1 | 403 FORBIDDEN |
      | TC-075-V19 | GET /operations/K1 | ADM1 consulta operación VEN1 | 200; resultado persistido |
      | TC-075-V20 | GET /operations/K1 | VEN1 consulta operación propia | 200; resultado persistido |
      | TC-075-V21 | GET /operations/K1 | ADM1 consulta operación propia | 200; resultado persistido |
      | TC-075-V22 | GET /rings/A1 | sesión desde 10:00:00.000; evaluar 10:29:59.999 del mismo día | 200 |
      | TC-075-V23 | GET /rings/A1 | sesión desde 10:00:00.000; evaluar 10:30:00.000 del mismo día | 401 UNAUTHENTICATED |
      | TC-075-V24 | GET /rings/A1 | sesión desde 10:00:00.000; evaluar 10:30:00.001 del mismo día | 401 UNAUTHENTICATED |
```

**Reutilización, sin nuevas variantes:** TC-046-V01 (B4: sin token).

#### TC-076 — Pairwise de reservas válidas

**Ruta/acción:** POST /reservations según PW. **Fixture:** C.4; C1, tarifa/versiones del día por metal. **Oráculo:** Un adelanto, pieza RESERVADA y snapshot íntegro. PW01 reusa TC-012-V01.

```gherkin
Feature: TC-076 — Pairwise de reservas válidas
  Scenario Outline: TC-076 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-076-V01 | PW02 | ORO_18K; VEN1; CERTIFICACION; 900.00 | 201 ACTIVA; balance 600.00 |
      | TC-076-V02 | PW03 | ORO_18K; ADM1; GARANTIA; 900.00 | 201 ACTIVA; balance 600.00 |
      | TC-076-V03 | PW04 | ORO_18K; ADM1; CERTIFICACION; 525.00 | 201 ACTIVA; balance 975.00 |
      | TC-076-V04 | PW05 | PLATA_950; VEN1; GARANTIA; 360.00 | 201 ACTIVA; balance 240.00 |
      | TC-076-V05 | PW06 | PLATA_950; VEN1; CERTIFICACION; 210.00 | 201 ACTIVA; balance 390.00 |
      | TC-076-V06 | PW07 | PLATA_950; ADM1; GARANTIA; 210.00 | 201 ACTIVA; balance 390.00 |
      | TC-076-V07 | PW08 | PLATA_950; ADM1; CERTIFICACION; 360.00 | 201 ACTIVA; balance 240.00 |
```

#### TC-077 — Estados efectivos y detector tras reinicio

**Ruta/acción:** Secuencia por fila con reloj de harness y lectura antes/después. **Fixture:** R/R600 según fila. **Oráculo:** Distinguir estado efectivo desde corte de estado materializado; GET no crea escrituras. La ausencia de API de harness bloquea ejecución, no cambia el contrato.

```gherkin
Feature: TC-077 — Estados efectivos y detector tras reinicio
  Scenario Outline: TC-077 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-077-V01 | R | pasar protection_until sin liquidar ni devolver; GET reserva/pieza/precio | 200; ACTIVA/RESERVADA; 0 pagos o liberaciones |
      | TC-077-V02 | R600 | t*=expires_at, persistencia aún ACTIVA, detector detenido; ADM1 confirma devolución | 201; DEVUELTA/DISPONIBLE; un vencimiento y una devolución 600.00 |
      | TC-077-V03 | R y R600 | reiniciar servicio con una reserva LIQUIDADA y otra vencida pendiente, detector antes de 60 s | solo una transición vencida; LIQUIDADA intacta; ninguna devolución automática |
      | TC-077-V04 | R600 ya DEVUELTA | POST liquidación con clave nueva | 409 RESERVATION_NOT_ACTIVE |
```

#### TC-078 — Ciclo de idempotencia y persistencia de claves

**Ruta/acción:** Secuencias descritas, misma clave solo donde se indica. **Fixture:** F/R/R600 y B1/B4/B5/B6/B7. **Oráculo:** No reiniciar dataset para las variantes de reinicio; recuperar respuesta/operación dentro de 10 s tras restablecer servicio.

```gherkin
Feature: TC-078 — Ciclo de idempotencia y persistencia de claves
  Scenario Outline: TC-078 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-078-V01 | B4 | 525.00 sustituido por 500.00: rechazar; repetir cuerpo; luego cambiar a 525.00 con misma clave y finalmente con clave nueva | 422 ADVANCE_OUT_OF_RANGE; mismo 422 replay; 409 IDEMPOTENCY_CONFLICT; 201 con nueva clave |
      | TC-078-V02 | B4 | amount 525.001 -> esquema 422; corregir a 525.00 con la misma clave | 422 VALIDATION_ERROR; después 201, clave no consumida por esquema |
      | TC-078-V03 | B4 | GET operación K1 antes de visible da 404; enviar/repetir la intención con K1 | 404 OPERATION_NOT_FOUND no prueba fracaso; como máximo una reserva/adelanto |
      | TC-078-V04 | B1 | alta con code A-001; replay reordenando JSON y code " a-001 " | 201 original y 201 replay; una pieza, comparación normalizada |
      | TC-078-V05 | B4 | confirmar, perder respuesta, reiniciar servicio preservando dataset y reintentar misma clave | 201 replay con recurso original; un solo movimiento |
      | TC-078-V06 | B5 | confirmar, perder respuesta, reiniciar servicio preservando dataset y reintentar misma clave | 201 replay con recurso original; un solo movimiento |
      | TC-078-V07 | B6 | confirmar, perder respuesta, reiniciar servicio preservando dataset y reintentar misma clave | 201 replay con recurso original; un solo movimiento |
      | TC-078-V08 | B7 | confirmar, perder respuesta, reiniciar servicio preservando dataset y reintentar misma clave | 201 replay con recurso original; un solo movimiento |
```

#### TC-079 — UUID, transporte y enums no cubiertos

**Ruta/acción:** Una mutación por fila, conservar resto del perfil. **Fixture:** B4 salvo ruta especificada; ADM1 para B1. **Oráculo:** Cada fila usa dataset aislado; no analizar propiedades criptográficas de UUID. Tamaños se cuentan en bytes UTF-8, no caracteres.

```gherkin
Feature: TC-079 — UUID, transporte y enums no cubiertos
  Scenario Outline: TC-079 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-079-V01 | Idempotency-Key | AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA | 400 INVALID_IDEMPOTENCY_KEY |
      | TC-079-V02 | Idempotency-Key | aaaaaaaa-aaaa-1aaa-8aaa-aaaaaaaaaaaa | 400 INVALID_IDEMPOTENCY_KEY |
      | TC-079-V03 | Idempotency-Key | 00000000-0000-0000-0000-000000000000 | 400 INVALID_IDEMPOTENCY_KEY |
      | TC-079-V04 | Idempotency-Key | bad-id | 400 INVALID_IDEMPOTENCY_KEY |
      | TC-079-V05 | GET /rings/{id} | id no-es-uuid | 422 VALIDATION_ERROR |
      | TC-079-V06 | GET /rings/{id} | ffffffff-ffff-4fff-8fff-ffffffffffff inexistente | 404 RESOURCE_NOT_FOUND |
      | TC-079-V07 | B4 customer_id | no-es-uuid | 422 VALIDATION_ERROR |
      | TC-079-V08 | B4 customer_id | ffffffff-ffff-4fff-8fff-ffffffffffff inexistente | 404 RESOURCE_NOT_FOUND |
      | TC-079-V09 | GET /operations/{key} | ffffffff-ffff-4fff-8fff-ffffffffffff no visible | 404 OPERATION_NOT_FOUND |
      | TC-079-V10 | B4 JSON bytes | 65535 bytes mediante whitespace final, cuerpo semántico B4 | 201; un adelanto 525.00 |
      | TC-079-V11 | B4 JSON bytes | 65536 bytes mediante whitespace final, cuerpo semántico B4 | 201; un adelanto 525.00 |
      | TC-079-V12 | B4 cuerpo | { mal formado | 400 INVALID_JSON |
      | TC-079-V13 | B4 Content-Type | application/json; charset=iso-8859-1 | 415 UNSUPPORTED_MEDIA_TYPE |
      | TC-079-V14 | B1 stone_document_type | CERT | 422 VALIDATION_ERROR |
      | TC-079-V15 | B1 metal | oro_18k | 422 VALIDATION_ERROR |
```

#### TC-080 — Duplicidad global de referencia fuera de refund

**Ruta/acción:** POST con clave nueva y payment_reference SIM-PREV-001. **Fixture:** B4/B5/B6, referencia SIM-PREV-001 confirmada en otra pieza. **Oráculo:** Refund reusa TC-041; el replay con la misma clave no se confunde con duplicidad global.

```gherkin
Feature: TC-080 — Duplicidad global de referencia fuera de refund
  Scenario Outline: TC-080 Variantes de la matriz de casos
    Given el fixture y perfil de esta sección preparados en una copia aislada de QA
    When ejecuto la ruta o secuencia de esta sección para "<campo>" usando "<valor>"
    Then el resultado observable es "<resultado>"
      And verifico el oráculo de estado, importes y evidencia de esta sección y de A.2
    Examples:
      | variante | campo | valor | resultado |
      | TC-080-V01 | B4 | referencia SIM-PREV-001 ya confirmada | 409 DUPLICATE_PAYMENT_REFERENCE; 0 movimientos adicionales |
      | TC-080-V02 | B5 | referencia SIM-PREV-001 ya confirmada | 409 DUPLICATE_PAYMENT_REFERENCE; 0 movimientos adicionales |
      | TC-080-V03 | B6 | referencia SIM-PREV-001 ya confirmada | 409 DUPLICATE_PAYMENT_REFERENCE; 0 movimientos adicionales |
```

### D.4 Ampliaciones inequívocas de escenarios transversales originales

No se crean nuevos TC para un mismo escenario transversal. Se conservan sus filas fuente y se concreta cada perfil. No hay multiplicación implícita fuera de esta lista.

| TC | Variantes / datos y acción | Oráculo heredado |
|---|---|---|
| TC-042 | V01 B4 (fila fuente); V02 B1, V03 B2, V04 B3, V05 B5, V06 B6, V07 B7: confirmar y reutilizar clave con otro cuerpo de esquema válido; V08 ADM1 confirma B1 y usa esa clave en B2 con cuerpo B2 válido. Cambios de cuerpo: code A-002, reason Ajuste QAX, name Cliente Dos, amount 526.00/1500.01/975.01/600.01 respectivamente. | 409 IDEMPOTENCY_CONFLICT antes de negocio; no segundo efecto. |
| TC-043 | V01 B4, V02 B1, V03 B2, V04 B3, V05 B5, V06 B6, V07 B7. Mantener primera transacción PENDING más de 1 s con barrera del harness; enviar misma clave/cuerpo. | 409 OPERATION_IN_PROGRESS, Retry-After 1; un solo ejecutor. |
| TC-044 | V01/V02 B4 conservan Examples 1/2; V03/V04 B5, V05/V06 B6, V07/V08 B7. Impares timeout 503 OUTCOME_UNKNOWN; pares corte sin HTTP tras confirmación. | Una confirmación persistida, recuperación SUCCEEDED ≤10 s del restablecimiento y replay 201. |
| TC-045 | V01 B4; V02 B5; V03 B6; V04 B7. Inyectar fallo antes de confirmar la unidad atómica. | Cero efectos antes de rollback verificado; RETRYABLE solo tras demostrarlo; mismo UUID no duplica. |
| TC-046 | V01 fuente token ausente B4; V02 GET /history?ring_id=A1 con token vencido; V03 VEN1 B2. | 401/401/403 con códigos de Examples. |
| TC-047 | V01 65537 bytes B4; V02 text/plain B4; V03 JSON duplicando amount en B4; V04 B4 sin clave; V05 B4 amount número JSON 525.00; V06 B7 con confirmed_by adicional. | 413/415/400/400/422/422 según Examples. |
| TC-048 | V01 B5 de ADM1 y replay por VEN1, conserva fuente; V02 B1, V03 B2, V04 B3, V05 B4, V06 B6, V07 B7: clave original ADM1 y replay por ADM2, ambos con rol autorizado en la ruta. | 403 OPERATION_OWNER_MISMATCH; no confundir con denegación del rol de ruta. |
| TC-050 | V01 B4; V02 B1; V03 B2; V04 B3; V05 B5; V06 B6; V07 B7. En cada perfil una creación y un rechazo de negocio, inspeccionar trazas. | Campos de RNF-05; referencias UUID y ningún dato del cliente/token/cuerpo. Rechazos: pieza duplicada, tarifa fuera de negocio según contrato si disponible; para tarifa usar esquema rechazado y request_id sin afirmar operation_id. |

Para TC-050 B2/B3/B1: B1 duplicidad de código, B3 duplicidad de documento, B2 esquema inválido tarifa 0.00. El rechazo de B2 ocurre antes de reservar operación: exigir request_id/resultado/código, no un operation_id inexistente. Los eventos confirmados sí llevan operation_id. Esta normalización respeta DT-05/07; no declara que un rechazo de esquema sea una transacción de negocio.

## E. Cobertura planificada, contabilidad y pendientes

- Inventario original: **57/57 escenarios** conservados (51 en 05 + 6 en 06), 22 Examples y sus 81 filas intactas. Base de origen 116 variantes; tras concretar T por perfiles, **150 variantes reutilizadas**.
- Ampliación: **23 plantillas nuevas**, TC-058..080, con **308 variantes nuevas**. Las filas alias no se cuentan. Total **80 plantillas / 458 variantes planificadas**, todas NOT_RUN. Las rondas repetidas de carrera, sesiones exploratorias y muestras de carga no son casos adicionales.
- R2-07 queda **cubierta en diseño** mediante EP/BVA de todos los dominios DT-08, tabla de precedencia entre niveles y perfiles POST/GET. Esto no modifica 06 ni declara que el aplicativo cumpla; no supone exhaustividad del producto cartesiano de entradas. Fronteras imposibles se explicitan (email).
- Cobertura planificada: 6/6 HU, 12/12 RF, 6/6 RNF y 11/11 DT; 40/40 hallazgos iniciales enlazados por B, y R2-01..06 por escenarios corregidos y sus TC. Trazabilidad de riesgos y charters continúa en 08/09.
- Falta entorno para todas las ejecuciones. Inyección/reloj/persistencia/UI se declaran dependencias, no PASS/BLOCKED ya observados. Verificar UI solo cuando exista; no declarar conformidad a partir de API únicamente para renderizado/mensajes.
- No existe orden explícito entre varios fallos distintos del **mismo** nivel de DT-07 (por ejemplo clave mal formada más campo omitido). No se impone un código arbitrario: esta combinación queda [PENDIENTE ORÁCULO] y fuera del total ejecutable determinado; consultar criterio antes de ejecutarla. Es una brecha acotada nueva BR-01, no una alteración de la precedencia ya contratada. Los errores de campos simultáneos con clave válida sí se cubren en TC-074.
- L-01 se respeta: no se promete exportación consistente entre páginas con escrituras. L-02/L-03 continúan como evidencia de implementación pendiente. Presupuesto y Go/No-Go en 08; no se ejecuta Fase 5.

