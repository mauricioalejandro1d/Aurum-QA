# Aurum — Requerimientos v2 y contratos del prototipo

**Versión:** 2.1 — corregida durante la segunda auditoría · **Fecha:** 22/12/2026, America/Lima.  
**Fuentes:** `01_requerimientos_aurum.md`, `03_auditoria_inicial_aurum.md` y aprobación expresa del usuario en esta conversación.  
**Estado:** especificación documental para revisión; no describe capacidades implementadas ni pruebas superadas.

## 1. Alcance y autoridad

Se conserva el alcance de v1: sistema interno para anillos artesanales de oro 18K o plata 950 con piedras naturales; inventario, tarifas manuales, reservas, venta directa, liquidación y devolución por vencimiento. Se excluyen comercio electrónico, facturación electrónica, pasarelas reales, tarifas externas automáticas, fabricación bajo pedido, otras joyas, cancelaciones voluntarias y abonos intermedios. Todo movimiento de dinero es un registro simulado y todos los clientes de QA son ficticios.

Las RN, los RNF y las convenciones aprobadas por el usuario son base de negocio. Las decisiones **DT-01 a DT-11** detallan contratos y límites técnicos del prototipo por delegación del usuario: sus rangos son límites de validación, no afirmaciones sobre joyería, documentos oficiales o normas financieras. No se atribuyen a la v1. Este archivo centraliza las reglas y los contratos; `05` contiene las historias y Gherkin, y `06` la segunda evaluación y la comparación.

## 2. Reglas de negocio consolidadas

| ID conservado | Regla v2 |
|---|---|
| RN-01 | Solo anillos de compromiso artesanales de oro 18K o plata 950, con piedra natural. |
| RN-02 | Precio en PEN = metal por peso neto × tarifa comercial del día + piedra. Mano de obra incluida en tarifa; certificado del metal, certificación o garantía de piedra, estuche iluminado y bolsa incluidos sin recargos. Cálculo y redondeo: DT-01/02. |
| RN-03 | Código único de pieza, talla, peso neto positivo y documentación obligatoria de ambos materiales. |
| RN-04 | Un adelanto único de al menos 35 % del precio original e inferior al total. Mínimo elevado al céntimo. Si el mínimo no es inferior al total, esa pieza/precio no admite reserva; puede tener venta directa. |
| RN-05 | Precio protegido desde el adelanto hasta terminar el sexto día de atención; contar desde el día siguiente y excluir solo domingos. El día del adelanto también conserva el precio pactado. |
| RN-06 | Fuera de protección y antes del vencimiento definitivo: conservar el mayor entre precio original y precio recalculado del metal con tarifa del día más la piedra fija pactada. Restar el adelanto una sola vez. |
| RN-07 | Fin de protección no libera la pieza. No se permite otra reserva ni venta directa mientras esté reservada, incluida devolución pendiente. Consultar inventario no oculta la pieza ni concede derecho a venderla. |
| RN-08 | Vencer al alcanzar fecha/hora del adelanto + un mes calendario, ajustando al último día del mes destino. Desde la igualdad se impide liquidar, incluso en domingo. Devolver íntegramente lo recibido, una sola vez; liberar únicamente después de confirmar. La atención de devolución puede esperar al siguiente día de atención sin extender la reserva. |
| RN-09 | Venta directa solo de pieza disponible; liquidación solo de reserva vigente y de su titular. Pago exacto completo: sin sobrepagos ni pagos parciales. Solo una venta completada por compromiso comercial. |
| RN-10 | Nombre, documento, teléfono y correo obligatorios del cliente, validación de DT-08 y asociación inequívoca a sus operaciones. No se pretende verificar identidad real ni titularidad de una cuenta bancaria. |
| RN-11 | Conservar historial de tarifas/versiones, componentes de precio, reservas, pagos, ventas y devoluciones. No editar características ni precios históricos de piezas comprometidas; actualizar tarifa crea versión, nunca reescribe operaciones previas. |

## 3. Requerimientos funcionales verificables

| ID conservado | Comportamiento v2 | RN / DT | Historia v2 |
|---|---|---|---|
| RF-01 | Alta y consulta de pieza con código único, metal permitido, talla, peso neto, piedra, valor y estado. Rechazar duplicidad y datos fuera de DT-08. | RN-01/03; DT-08 | HU-01 |
| RF-02 | Alta indivisible con referencia del certificado del metal y de certificación o garantía de la piedra. Mostrar presentación incluida. No subir archivos en este prototipo, solo referencias textuales. | RN-02/03; DT-08 | HU-01 |
| RF-03 | Registrar versiones positivas por metal/fecha, listar versiones y seleccionar la última confirmada en el instante de decisión. Conservar todas. | RN-02/11; DT-06 | HU-02 |
| RF-04 | Cotizar en PEN con metal y piedra separados; conservar tarifa/versiones y componentes usados en reserva/venta. Exigir coincidencia del precio esperado antes de registrar dinero. | RN-02/06/11; DT-02/06/07 | HU-02/03/04A/04B |
| RF-05 | Crear/consultar clientes ficticios validados; vincular cliente a reserva, adelanto, venta/liquidación y devolución. Capacidad común entregada con HU-03, utilizable sin reservar. | RN-10/11; DT-08/09 | HU-03/04A/04B/05 |
| RF-06 | Reserva atómica de disponible: cliente existente, adelanto admisible, precio original y componentes, saldo y fechas. Solo al confirmar, pieza RESERVADA y reserva ACTIVA. | RN-04/05/09; DT-02/03/05 | HU-03 |
| RF-07 | Mostrar corte de protección y vencimiento definitivo; mantener exclusividad y rechazar otras reservas/ventas. | RN-05/07/08/09; DT-03/04 | HU-03/04A/04B |
| RF-08 | Calcular saldo protegido o no protegido según RN-06; validar vigencia en el instante autoritativo. No cobrar una tarifa nueva a una reserva protegida. | RN-05/06/07; DT-02/03/07 | HU-04B |
| RF-09 | Registrar pago exacto y venta directa o liquidación; cambiar pieza a VENDIDA y reserva a LIQUIDADA si aplica, conservando evidencia conjunta. | RN-02/06/09; DT-04/05 | HU-04A/04B |
| RF-10 | Vencimiento efectivo desde el corte; bloquear liquidación sin depender de ejecución previa del detector. Materializar VENCIDA_PENDIENTE_DEVOLUCION y obligación de devolución sin liberar la pieza. | RN-08; DT-03/04/11 | HU-05 y HU-04B |
| RF-11 | Confirmación por ADMINISTRADOR con referencia de pago simulada, importe recibido exacto, reserva vencida y cliente correcto. Una devolución por reserva; cierre DEVUELTA y pieza DISPONIBLE en una sola confirmación. | RN-08/10/11; DT-04/05/11 | HU-05 |
| RF-12 | Consultar historial filtrado por pieza o cliente: identificadores, fechas, estados, precio original/final, tarifa/versiones y componentes, adelanto, saldo y movimientos. Históricos inmutables; totales de pagos no vuelven a sumar el precio de venta. | RN-06/10/11; DT-09/10 | Todas; escenario transversal T-08 |

## 4. RNF aprobados y criterios medibles

| ID | Obligación del prototipo | Decisiones relacionadas |
|---|---|---|
| RNF-01 | Aritmética decimal exacta; peso 3 decimales, importes/tarifas 2; salida monetaria 2; HALF_UP y mínimo por exceso. No usar coma flotante binaria para dinero. | DT-01/02 |
| RNF-02 | Una unidad atómica incluye estado, movimientos, componentes y resultado de operación. Serializar conflictos por pieza/reserva y selección de tarifa; ningún efecto parcial ni doble compromiso. No se prescribe motor o algoritmo de bloqueo. | DT-03/05/06 |
| RNF-03 | Todos los POST de negocio exigen UUID de idempotencia persistente. Unicidad de pieza, venta vigente y devolución por reserva además de deduplicación por UUID. | DT-05 |
| RNF-04 | Autenticación y autorización de DT-09, solo QA sintética. Credenciales y datos del cliente ausentes de logs/evidencias; respuestas funcionales a usuarios autorizados sí contienen sus datos sintéticos. | DT-08/09 |
| RNF-05 | Cada evento crítico: UUID de operación/evento, actor y rol, fecha autoritativa, resultado/código, importe/moneda si aplica, referencias a pieza/reserva/cliente y versión de tarifa. Historial append-only. | DT-09/10 |
| RNF-06 | API con errores específicos y UI futura con importes PEN, estados y cortes comprensibles; no mostrar éxito por un timeout ni permitir cambios parciales. Contrato de errores de DT-07. | DT-03/05/07 |

**DT-10 — Objetivos de servicio del prototipo:** entorno de referencia 4 vCPU, 8 GB RAM y SSD; cliente de medición en la misma máquina, sin dependencias de red externas; 1000 piezas y 5000 operaciones previas. Tras 60 s de calentamiento, ventana de 10 min a 5 solicitudes/s, hasta 10 sesiones autenticadas, mezcla 70 % GET y 30 % POST de negocio sin contención intencional: p95 GET ≤ 500 ms, p95 POST ≤ 1000 ms y p99 global ≤ 2000 ms; respuestas 5xx ≤ 1 %. Medir solicitudes completas, incluidas respuestas de error; documentar cantidades por ruta, latencias y percentiles. Las inyecciones de fallos y carreras se verifican aparte por integridad, sin excluirlas silenciosamente de resultados. Un límite servidor de 5 s devuelve 503 si no puede dar resultado final; no equivale a deshacer una operación ya confirmada. Son objetivos definidos, no SLA productivo ni mediciones obtenidas.

## 5. Decisiones técnicas normativas

### DT-01 — Representación y validación numérica

JSON UTF-8; dinero/tarifa como cadenas con punto y exactamente dos decimales (`"525.00"`), peso exactamente tres (`"5.000"`). Sin signo positivo, coma, exponentes, separadores de miles ni ceros iniciales salvo `0.xxx`. No truncar ni redondear entradas con escala excesiva: 422 `VALIDATION_ERROR`. Las operaciones internas sí redondean conforme DT-02. Los límites son técnicos; no hay «umbral de seguridad» comercial adicional.

### DT-02 — Orden de cálculo

1. Seleccionar peso `w`, piedra `S` y tarifa/versiones aplicables. `M = HALF_UP(w × T, 2)`, `P = M + S` (ambos a dos decimales). `P` debe ser > 0; si el redondeo produce cero, 422 `PRICE_NOT_POSITIVE` y ningún movimiento.
2. Reserva: `P0 = P`; `Amin = ceil(P0 × 0.35 × 100) / 100`. Exigir `Amin ≤ A < P0`. Si `Amin ≥ P0`, 422 `RESERVATION_NOT_FEASIBLE`; el pago total se tramita con venta directa, sin conversión automática.
3. Conservar `w`, metal, `S`, `T`, UUID de versión, `M`, `P0`, adelanto y fechas originales. Saldo inicial `P0 − A`.
4. Liquidación protegida: `Pfinal = P0`, con versión original aunque falte tarifa del día. Fuera de protección: `Mactual = HALF_UP(w_pactado × Tactual, 2)`; `Precalculado = Mactual + S_pactada`; `Pfinal = max(P0, Precalculado)`. Comparar precios ya redondeados. `saldo = Pfinal − A`.
5. Pago de venta directa = `P`; pago final de reserva = `saldo` exactamente. Diferencia de un céntimo en cualquier dirección: 422 `PAYMENT_AMOUNT_MISMATCH`. Devolución = importe recibido de la reserva exactamente; diferencia: 422 `REFUND_AMOUNT_MISMATCH`.

Ejemplos de referencia: `1.005 g × 1.00 = 1.005 → metal 1.01`; con piedra 0.00, precio 1.01 y adelanto mínimo 0.36. Precio 1000.01 → mínimo 350.01. Precio 0.01 → mínimo 0.01, reserva imposible, venta directa posible. Máximos de DT-08 mantienen el precio derivado por debajo del máximo monetario admitido.

### DT-03 — Reloj, cortes y concurrencia temporal

Reloj autoritativo del servidor, nunca del navegador. Guardar instantes UTC y representar respuestas RFC 3339 con milisegundos y desplazamiento, usando America/Lima para reglas de calendario. Ningún POST recibe fecha/hora de pago ni vencimiento del cliente: el adelanto nace al confirmar la decisión del servidor.

Cada transacción serializada tiene un **instante de decisión `t*`**, obtenido del servidor después de adquirir exclusividad lógica sobre los recursos afectados y seleccionar una vista coherente de tarifas, justo en el punto que decide todos sus efectos. Si después se aborta, no hay confirmación. Si confirma, sus reglas temporales se evalúan con ese mismo `t*`, aunque la respuesta/commit físico termine después. No basta la hora de llegada. Esta es una decisión técnica explícita para cerrar la carrera en vuelo; no se promete validar con un reloj del cliente ni retrospectivamente con el final de la respuesta.

Para protección se guarda `protection_until` **exclusivo**: medianoche local inmediatamente posterior al sexto día contado, saltando solo domingos y sin contar la fecha del adelanto. `t* < protection_until` protege; igualdad recotiza. Guardar también la fecha del sexto día para presentación. Para reserva, `expires_at` = fecha/hora local del adelanto + un mes calendario, preservando hora/milisegundos y ajustando día al último existente. `t* >= expires_at` impide liquidación, antes de consultar tarifa. El domingo no posterga el vencimiento.

Fixture: adelanto `2026-12-21T10:00:00.000-05:00`; días 22, 23, 24, 25, 26 y 28; `protection_until=2026-12-29T00:00:00.000-05:00`; `expires_at=2027-01-21T10:00:00.000-05:00`.

### DT-04 — Estados y exclusividad

| Operación/evento | Reserva final | Pieza final | Efectos atómicos |
|---|---|---|---|
| Alta íntegra | — | DISPONIBLE | Pieza y ambas referencias documentales. |
| Reserva válida | ACTIVA | RESERVADA | Reserva, adelanto, precio/fechas originales, evento y resultado. |
| Fin de protección | ACTIVA | RESERVADA | Ningún pago ni liberación; solo nuevo régimen de precio. |
| Liquidación válida | LIQUIDADA | VENDIDA | Pago de saldo, venta, precio final, evento y resultado. |
| Venta directa válida | — | VENDIDA | Pago total, venta, componentes, evento y resultado. |
| Vencimiento sin liquidación | VENCIDA_PENDIENTE_DEVOLUCION | RESERVADA | Una obligación de devolución, sin movimiento de dinero ni liberación. |
| Devolución confirmada | DEVUELTA | DISPONIBLE | Una devolución íntegra, referencia simulada, cierre, evento y resultado. |

Un rechazo no produce movimientos ni cambios comerciales por ese intento; un vencimiento debido sigue siendo efectivo y puede materializarse por el detector independiente. Una pieza VENDIDA no admite nueva venta. Una devuelta sí admite nueva reserva; toda devolución se vincula a su **reserva original**, por lo que un replay antiguo nunca libera una reserva posterior. La unicidad de devolución por reserva se exige incluso con UUID de solicitud distinto.

### DT-05 — UUID, reintentos y resultado incierto

- Todo POST de la tabla REST requiere `Idempotency-Key: <UUID v4>` en forma canónica minúscula de 36 caracteres. UUID de recursos generados por servidor, también v4. UUID no es credencial. Ámbito de clave: todo el conjunto de POST de la instancia, no solo una ruta. Se conserva durante toda la vida del dataset persistente del prototipo, incluidos reinicios; no caduca y no se reutiliza.
- La primera solicitud autenticada y con esquema válido vincula clave, actor, método, ruta y cuerpo normalizado. Orden de propiedades JSON no importa; valores se comparan tras normalización de DT-08. La misma clave con otro método/ruta/cuerpo da 409 `IDEMPOTENCY_CONFLICT`, sin otro efecto. Otro actor no puede ejecutar/reproducir su solicitud: 403 `OPERATION_OWNER_MISMATCH`.
- Cada registro de operación expone `operation_id` (igual a la clave), `status` (`PENDING`, `SUCCEEDED`, `REJECTED` o `RETRYABLE`), fechas y, al finalizar, `http_status`, `resource_id` y respuesta original. Un resultado terminal 201 o rechazo de negocio se persiste junto a los efectos (o ausencia de ellos). Replay terminal devuelve ese mismo HTTP/cuerpo y `Idempotency-Replayed: true`; no vuelve a calcular tarifa, vigencia ni saldo.
- Solicitud concurrente con misma clave todavía activa: esperar como máximo 1 s y, si sigue activa, 409 `OPERATION_IN_PROGRESS` con `Retry-After: 1`. Cliente consulta `GET /operations/{key}` o reintenta **la misma clave y contenido**. Un 404 de esa consulta solo significa que aún no hay registro visible, no prueba fracaso; tampoco autoriza otra clave.
- Un fallo con rollback comprobado puede dejar `RETRYABLE`; el mismo UUID reejecuta sin efectos previos. Si el resultado no es determinable, 503 `OUTCOME_UNKNOWN` y `PENDING`, sin declarar fracaso financiero. Dentro de 10 s de restablecido el servicio, reconciliar contra confirmación persistente: resultado terminal si existía, o `RETRYABLE` solo si se verifica que no hubo efectos. Sin prueba de rollback no reejecutar a ciegas. Reserva UUID, recuperación y transacción de efectos deben impedir dos ejecutores efectivos.
- Fallos anteriores a registrar clave —400, 401, 403 de permisos, 413, 415, 422 de esquema— no la consumen; los rechazos de negocio posteriores sí son terminales. Corrección de una intención rechazada de negocio requiere UUID nuevo. POST no terminal no se presenta como completado en la UI futura.
- La deduplicación no sustituye validaciones de dominio: distinto UUID sobre pieza ya comprometida da 409 `PIECE_UNAVAILABLE`; segunda devolución con distinta clave da 409 `REFUND_ALREADY_CONFIRMED`.

### DT-06 — Versiones de tarifa y precio esperado

Cada versión contiene UUID, metal, `effective_date` local, `price_per_gram`, número `version` entero creciente por metal/fecha, `reason`, actor y `recorded_at`. Toda corrección es otro POST. Se admiten fechas válidas entre 2000-01-01 y 2100-12-31 para consulta/mantenimiento; no se retrodata una operación de dinero ni se altera su snapshot. Para la fecha requerida gana la última versión confirmada anterior o incluida en el punto serializado `t*`. Dos correcciones con claves distintas crean dos versiones ordenadas; no existe «actualización perdida» ni mezcla de componentes. No hay DELETE/PATCH.

Cotización nueva, reserva y venta directa usan tarifa de la fecha local de `t*`. Liquidación sin protección usa esa fecha; protegida conserva su snapshot. POST reserva/venta/liquidación incluye `expected_price` y `expected_tariff_version_id` obtenidos de la consulta previa. Se revalida en `t*`: si existe tarifa pero precio **o versión** difieren, 409 `PRICE_CHANGED` sin movimiento, con importe/versión actuales para volver a consultar. En liquidación protegida se espera versión original. Se rechaza aunque el monto no cambie si cambió la versión. Reintentar tras el conflicto de negocio usa clave nueva y consentimiento sobre el precio consultado, nunca cobro automático.

### DT-07 — Errores, precedencia y semántica HTTP

Respuestas de error: `{"error":{"code":"...","message":"...","fields":[]},"request_id":"<uuid>"}`; `fields` lista `{field, reason}` sin repetir valores de entrada. `message` en español informativo; aceptación automatizable por `code`, HTTP, `fields` y estado, no por redacción libre. Cuerpo de éxito con `operation_id`, recurso y datos de la tabla REST. HTTP/error de Aurum son contrato local; no se presentan como estándares de negocio.

Solo para `PRICE_CHANGED`, `error` incluye además `current_price` (precio total exigible, dos decimales) y `current_tariff_version_id` (versión aplicable de DT-06); no son importes ya cobrados. Los errores previos a reservar una operación conservan `request_id` sin afirmar que exista `operation_id`; los posteriores incorporan `operation_id` al nivel superior. `request_id` identifica un intento HTTP, no la intención idempotente.

| HTTP | `error.code` | Situación exacta |
|---|---|---|
| 400 | INVALID_JSON / INVALID_IDEMPOTENCY_KEY | JSON mal formado/propiedades duplicadas; o clave ausente/no UUID v4 canónico. |
| 401 | UNAUTHENTICATED | Sesión ausente, inválida o vencida; incluir `WWW-Authenticate: Bearer`. |
| 403 | FORBIDDEN / OPERATION_OWNER_MISMATCH | Rol insuficiente; o clave de otro actor. |
| 404 | RESOURCE_NOT_FOUND / OPERATION_NOT_FOUND | UUID válido de recurso inexistente; operación no visible según DT-05. |
| 405 | METHOD_NOT_ALLOWED | Método no soportado en ruta existente; incluir `Allow`. |
| 409 | DUPLICATE_RING_CODE / DUPLICATE_CUSTOMER_DOCUMENT | Unicidad del código/documento normalizados. |
| 409 | PIECE_UNAVAILABLE / RESERVATION_NOT_ACTIVE / RESERVATION_EXPIRED / CUSTOMER_MISMATCH | Disponibilidad; reserva cerrada; vencida; titular solicitado distinto. |
| 409 | RATE_MISSING / PRICE_CHANGED | No existe tarifa aplicable; o versión/importe esperado obsoleto. No usar cero ni arrastrar tarifa de otro día. |
| 409 | IDEMPOTENCY_CONFLICT / OPERATION_IN_PROGRESS | Clave reutilizada con otra intención; misma intención aún en curso. |
| 409 | REFUND_NOT_DUE / REFUND_ALREADY_CONFIRMED / DUPLICATE_PAYMENT_REFERENCE | Devolución antes de vencer o reserva liquidada; reserva ya devuelta; referencia simulada ya usada. |
| 413 / 415 | PAYLOAD_TOO_LARGE / UNSUPPORTED_MEDIA_TYPE | Cuerpo > 65536 bytes; cuerpo distinto de `application/json` UTF-8. |
| 422 | VALIDATION_ERROR | Campo fuera de DT-08, UUID de recurso mal formado, campo desconocido o ausente; `fields` identifica todos los errores de esquema detectados. |
| 422 | PRICE_NOT_POSITIVE / RESERVATION_NOT_FEASIBLE | Cálculo redondeado no positivo; mínimo no inferior al total. |
| 422 | ADVANCE_OUT_OF_RANGE / PAYMENT_AMOUNT_MISMATCH / REFUND_AMOUNT_MISMATCH | Adelanto no cumple límites; pago no exacto; devolución no íntegra. |
| 503 | SERVICE_UNAVAILABLE / OUTCOME_UNKNOWN | No es posible iniciar sin efectos; o solicitud iniciada sin resultado final conocido. `Retry-After: 1`, misma clave al reintentar. |

Orden para casos con varios defectos: (1) tamaño/tipo de cuerpo y JSON; (2) autenticación y rol de ruta; (3) esquema/clave; (4) propiedad y replay de operación; (5) existencia de recursos; (6) estado/disponibilidad; (7) titular de reserva; (8) referencia simulada duplicada; (9) tarifa/versión/precio esperado; (10) importe de negocio. El replay terminal se resuelve antes de revalidar recursos/estados actuales, pero después de verificar que el actor sigue autorizado. En liquidación: cerrada → `RESERVATION_NOT_ACTIVE`; si activa con `t* >= expires_at` o estado vencida → `RESERVATION_EXPIRED`, antes de tarifa. En devolución: DEVUELTA → `REFUND_ALREADY_CONFIRMED`; LIQUIDADA/ACTIVA no vencida → `REFUND_NOT_DUE`. No se exponen rastros de pila o datos personales en errores.

### DT-08 — Campos y límites técnicos

Obligatorios salvo mención expresa. Cadenas: Unicode NFC y trim externo; rechazar controles U+0000–U+001F/U+007F, renderizar como texto sin interpretar HTML ni rutas. Longitudes en puntos de código tras normalizar. Valores numéricos textuales respetan DT-01 sin trim ni signos. Campos desconocidos, `null` no indicado y cadenas vacías: 422 `VALIDATION_ERROR`. Identificadores `*_id` son UUID v4. Enum exacto, sensible a mayúsculas.

| Campo | Dominio técnico / normalización |
|---|---|
| `code` | Mayúsculas ASCII después de trim, 1–32; `[A-Z0-9][A-Z0-9-]{0,31}`; único de por vida del dataset. |
| `metal` | `ORO_18K` o `PLATA_950`. |
| `size` | Entero JSON de 1 a 40; escala abstracta del prototipo, sin conversión comercial de tallas. |
| `net_weight_g` | Cadena de 0.001 a 999.999, exactamente tres decimales. |
| `stone_description` | Texto natural de 1–200 caracteres; atestación del usuario, sin validar autenticidad gemológica. |
| `stone_value` | PEN 0.00–9999999.99. Cero permitido como valor registrado; no vuelve válido un precio total cero. |
| `metal_certificate_ref` | Texto de 1–100. No es ruta de archivo ni URL ejecutable. |
| `stone_document_type`, `stone_document_ref` | Enum `CERTIFICACION` o `GARANTIA`; referencia de 1–100. Ambos obligatorios. |
| `price_per_gram` | PEN 0.01–99999.99, exactamente dos decimales. |
| `effective_date`, `reason` | Fecha real `YYYY-MM-DD` entre 2000-01-01 y 2100-12-31; razón de versión de 5–200 caracteres en toda alta/corrección. |
| `name` | Texto de 1–100; identidad ficticia. |
| `document` | Mayúsculas ASCII tras trim, `[A-Z0-9-]{3,20}`; único por cliente. No exigir DNI peruano ni dígito oficial. |
| `phone` | `+` y de 8–15 dígitos ASCII. Sin verificar proveedor ni envío real. |
| `email` | 3–254 caracteres; un solo `@`, parte local 1–64 con `[A-Za-z0-9._+-]+`, dominio exactamente `example.test` en minúsculas tras normalización; solo direcciones sintéticas. No se verifica entrega. |
| `amount`, `expected_price` | PEN 0.01–999999999.99; dos decimales. `amount` es importe real simulado de ese movimiento; precio esperado es precio total, no saldo. |
| `payment_reference` | Mayúsculas ASCII, `SIM-[A-Z0-9-]{1,36}` tras trim; 5–40 caracteres. Obligatoria en adelanto, venta, liquidación y devolución; única globalmente entre movimientos confirmados. No es evidencia bancaria real. |
| `limit`, `offset` | Consulta: enteros, `limit` 1–100 (predeterminado 50), `offset` 0–100000 (predeterminado 0). Fechas/filtros inválidos → 422. |

Importes del cliente nunca sustituyen un cálculo servidor. No hay actualización/eliminación de características, clientes, operaciones ni precios históricos en la API v2. Esta restricción técnica aplica también a piezas aún disponibles y evita introducir un flujo de edición no solicitado; una ampliación futura se refina aparte.

### DT-09 — Roles, sesión, acceso y trazas

Sesiones opacas de prueba aprovisionadas por configuración segura del entorno, rol asociado por servidor; `Authorization: Bearer <token>`, expiración 30 minutos tras emisión. No aceptar rol/actor desde JSON. Login, alta de usuarios y recuperación de contraseñas fuera de la API de negocio del prototipo; el entorno de QA proporciona sesiones de ambos roles, expiradas e inválidas sin publicarlas en evidencias. HTTPS fuera de localhost. Este documento no prescribe un algoritmo criptográfico ni contiene credenciales.

| Capacidad | ADMINISTRADOR | VENDEDOR |
|---|---|---|
| Consultar piezas, precios, clientes, reservas, ventas e historial internos | Sí | Sí |
| Alta de pieza/documentación; versiones de tarifa | Sí | No |
| Crear cliente; registrar reserva, venta directa y liquidación | Sí | Sí |
| Listar reservas vencidas y deuda de devolución | Sí | Sí |
| Confirmar devolución simulada | Sí | No |
| Consultar resultado de operación | Propias y de otros usuarios | Solo propias |
| Reproducir POST con una clave existente | Solo su actor original | Solo su actor original |

Ambos roles ven datos sintéticos internos; no hay autoservicio de clientes ni acceso público. Registrar solo referencias UUID a clientes en trazas: omitir nombre, documento, teléfono, correo, tokens y cuerpos completos. Historial y operaciones de idempotencia se conservan durante la vida del dataset; reinicio normal no los borra. Cualquier futura destrucción de dataset es una acción administrativa externa, no endpoint y no está autorizada aquí. No se define disponibilidad productiva ni obligación legal de retención.

### DT-11 — Detección y confirmación de devolución

Detector interno cada 60 s; después de reinicio/recuperación, primera pasada en ≤ 60 s. Una sola transición de vencimiento por reserva, idempotente aun si varias pasadas compiten. Tiempo de negocio de vencimiento = `expires_at`; guardar además cuándo se detectó. Toda consulta de reserva muestra estado **efectivo** y `as_of`, considerando el vencimiento aunque falte materializar; GET no escribe. Liquidación y devolución revalidan en `t*`; no dependen del detector. Confirmar devolución de una ACTIVA ya vencida puede materializar vencimiento y devolución en la misma transacción.

La confirmación del administrador consiste en POST con importe íntegro, cliente titular y una referencia simulada nueva conforme DT-08. Al confirmar se guarda actor, referencia, importe y `t*`; no hay aprobación bancaria ni fase de desembolso externa. No se admite confirmar parcialmente. Si falla antes de confirmar, la pieza sigue reservada y el importe pendiente; después de confirmar, recuperar resultado conforme DT-05. Referencias repetidas en UUID distintos se rechazan, pero replay del mismo UUID devuelve resultado original.

## 6. Contrato REST de negocio

Base `/api/v1`; JSON en respuestas, `Cache-Control: no-store`; sin caché compartida de datos internos. Todas las rutas requieren sesión. POST exige cabecera DT-05; respuesta 201 `Created` con `Location` del recurso creado. GET devuelve 200. No hay PUT/PATCH/DELETE. Listas paginadas con `items`, `limit`, `offset`, `total`, `as_of`; ordenar por `(created_at, id)` ascendente (tarifas por `effective_date, metal, version`; historial por `occurred_at, id`). La paginación usa vista de cada consulta, sin prometer snapshot entre páginas bajo escrituras.

| Método y ruta | Rol | Entrada de negocio | Respuesta 2xx / campos específicos |
|---|---|---|---|
| POST `/rings` | Administrador | `code, metal, size, net_weight_g, stone_description, stone_value, metal_certificate_ref, stone_document_type, stone_document_ref` | Pieza con UUID, datos, `status=DISPONIBLE`, `created_at`, `presentation` con certificados/estuche iluminado/bolsa incluidos. |
| GET `/rings`, `/rings/{id}` | Ambos | Lista filtra opcionalmente `status, code`; detalle por UUID. | Piezas con datos/documentación/estado. |
| POST `/tariff-versions` | Administrador | `metal, effective_date, price_per_gram, reason` | Versión de DT-06, `created_at=recorded_at`. |
| GET `/tariff-versions` | Ambos | `metal, effective_date` opcionales. | Todas las versiones que cumplan filtros; sin sobrescritura. |
| GET `/tariff-versions/{id}` | Ambos | UUID de versión. | Versión persistida, incluidos motivo, actor y número. |
| GET `/rings/{id}/price` | Ambos | Sin fecha de cliente; usa día del servidor. | `ring_id, as_of, currency=PEN, tariff_version_id, price_per_gram, net_weight_g, metal_value, stone_value, price, minimum_advance`. No modifica pieza ni emite compromiso de precio. |
| POST `/customers` | Ambos | `name, document, phone, email` | Cliente con UUID, datos y `created_at`. |
| GET `/customers`, `/customers/{id}` | Ambos | Lista filtra opcionalmente `document`. | Datos sintéticos registrados. |
| POST `/reservations` | Ambos | `ring_id, customer_id, amount, payment_reference, expected_price, expected_tariff_version_id` | `reservation_id, ring_id, customer_id, status=ACTIVA, advance_payment_id, advance_amount, original_price, balance, pricing_snapshot, protection_until, expires_at, created_at`. |
| GET `/reservations`, `/reservations/{id}` | Ambos | Lista filtra `ring_id, customer_id, status`; estado efectivo según DT-11. | Reserva con snapshot/fechas, estado efectivo, `as_of`, `pending_refund_amount`; saldo original identificado como `balance_at_reservation`, no confundir con saldo recotizado. |
| GET `/reservations/{id}/settlement-quote` | Ambos | Reserva por UUID; sin importe recibido. | `reservation_id, customer_id, as_of, protected, original_price, recalculated_price, final_price, advance_amount, balance, tariff_version_id, original_pricing_snapshot, recalculation_snapshot, pricing_snapshot`. Vencida → 409 antes de tarifa. |
| POST `/sales` | Ambos | `ring_id, customer_id, amount, payment_reference, expected_price, expected_tariff_version_id` | `sale_id, payment_id, ring_id, customer_id, amount, final_price, pricing_snapshot, created_at`; pieza VENDIDA. |
| POST `/reservations/{id}/settlements` | Ambos | `customer_id, amount, payment_reference, expected_price, expected_tariff_version_id` | `settlement_id, sale_id, payment_id, reservation_id, original_price, recalculated_price, final_price, advance_amount, amount, balance=0.00, tariff_version_id, original_pricing_snapshot, recalculation_snapshot, pricing_snapshot, created_at`; reserva LIQUIDADA. `Location` del settlement. |
| GET `/sales/{id}`, `/settlements/{id}` | Ambos | UUID del recurso. | Detalle persistido con snapshots y enlaces de operación. |
| GET `/payments/{id}` | Ambos | UUID de pago de adelanto, venta o liquidación. | `payment_id, operation_id, type, ring_id, customer_id, reservation_id` si aplica, `amount, currency, payment_reference, created_at`. Una devolución se consulta como refund, no como pago de ingreso. |
| POST `/reservations/{id}/refunds` | Administrador | `customer_id, amount, payment_reference` | `refund_id, reservation_id, ring_id, customer_id, amount, payment_reference, confirmed_by, confirmed_at, created_at`; reserva DEVUELTA, pieza DISPONIBLE. |
| GET `/refunds/{id}` | Ambos | UUID de devolución. | Devolución confirmada persistida. |
| GET `/history` | Ambos | Al menos uno de `ring_id, customer_id`; ambos = intersección; paginación. | Eventos RF-12 con `operation_id, occurred_at, type, result, ring_id, customer_id, reservation_id`, detalle financiero/snapshots aplicables y enlaces a pagos/venta/devolución. |
| GET `/operations/{key}` | Según DT-09 | UUID de idempotencia. | Estado y resultado de DT-05. Para recurso de otro actor el vendedor recibe 403 `FORBIDDEN`; UUID no visible 404 `OPERATION_NOT_FOUND`. |

Todo recurso de creación tiene `id` UUID además de su alias explícito (`sale_id`, etc.), `operation_id` y `created_at`; `Location` usa el identificador del recurso, no de operación. `GET /reservations/{id}` expone siempre `balance_at_reservation`; `balance` del POST es su valor inicial. Pendiente de devolución solo existe desde vencimiento hasta confirmación, con valor abonado, y vale 0.00 tras DEVUELTA/LIQUIDADA.

Snapshot de precio: `metal, net_weight_g, stone_value, tariff_version_id, price_per_gram, metal_value, price`. En liquidación, `original_pricing_snapshot` conserva el pacto; fuera de protección, `recalculation_snapshot` conserva el candidato del día y `recalculated_price` su total, aunque no gane. `pricing_snapshot` siempre representa el precio final elegido: el original si es mayor **o igual**, el candidato si es mayor. Así se fija también la evidencia en empates sin cambiar el precio de RN-06. El `tariff_version_id` de primer nivel y la versión esperada se refieren al candidato usado para recotizar, incluso si el máximo conserva el original. En protegido, `recalculated_price` y `recalculation_snapshot` son `null`, `pricing_snapshot` = original y la versión de primer nivel es la original. Historial y detalle de settlement conservan esos mismos campos; nunca se deducen retrospectivamente del catálogo actual.

## 7. Cierre trazable de D-01 a D-11

| Decisión inicial | Cierre documental v2 | Origen |
|---|---|---|
| D-01 Dinero y precisión | DT-01/02/08; HALF_UP, 3/2 decimales, mínimo ceil y orden de cálculo. | Usuario + límites técnicos delegados. |
| D-02 Protección | RN-05; DT-03, corte exclusivo al día posterior al sexto. | Usuario + representación técnica. |
| D-03 Vencimiento/carrera temporal | RN-08; DT-03/04/11, misma hora, mes ajustado, igualdad y `t*`. | Usuario + punto de decisión delegado. |
| D-04 Adelanto/pagos | RN-04/09; DT-02, mínimo ≤ A < total, exactitud de pago. | Usuario y convenciones aprobadas. |
| D-05 Atomicidad/idempotencia | RNF-02/03; DT-04/05/07, UUID, replay, conflictos y reconciliación. | Usuario + contrato técnico delegado. |
| D-06 Tarifas | RF-03/04; DT-06, versiones ordenadas y precio esperado. | Usuario + contrato técnico delegado. |
| D-07 Tarifa ausente | DT-06/07: 409 RATE_MISSING para nueva cotización/reserva/venta o liquidación no protegida; excepción protegida. | Usuario y convenciones aprobadas. |
| D-08 Dominios/roles | RF-01/02/05; DT-08/09, documentación obligatoria y matriz de roles. | Usuario + validación técnica delegada. |
| D-09 Errores, auditoría y SLA | RNF-04/05/06; DT-07/09/10. | Usuario + contrato técnico delegado. |
| D-10 Inmutabilidad | RN-11; DT-02/06/08: snapshots y ausencia de edición. | Usuario + restricción de API delegada. |
| D-11 Devolución/detección | RF-10/11; DT-04/05/11, administrador + referencia simulada, detector y recuperación. | Usuario + operación técnica delegada. |

«Cerrado» significa definición documentada bajo autorización, no verificación de implementación ni aprobación adicional del usuario sobre cada elección técnica. Observaciones de la revisión independiente de pasada están en `06`.

## 8. Referencias técnicas primarias

Los códigos HTTP y cabeceras siguen la semántica de [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html); los códigos `error.code` son propios de Aurum. El formato UUID se apoya en [RFC 9562](https://www.rfc-editor.org/rfc/rfc9562.html), eligiendo v4 para el prototipo. Los instantes siguen [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339.html), con perfil de milisegundos y zona de negocio definido aquí. `Idempotency-Key`, retención, comparaciones, SLA y rangos son decisiones de Aurum, no garantías atribuidas a esas RFC.
