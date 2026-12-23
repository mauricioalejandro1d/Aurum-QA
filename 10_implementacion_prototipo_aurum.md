# 10 · Implementación del prototipo Aurum

Fecha: 2026-12-22, America/Lima. Alcance autorizado: implementación funcional local y smoke técnico. Los documentos 01–09 se conservan; no se reescribe su estado de auditoría ni se declaran ejecutados sus casos. Operación local: [README](README.md).

## Decisión adicional DT-12 · cierre de BR-01

**Aprobación explícita del usuario:** si la clave de idempotencia está ausente o no es UUID v4 canónico en minúsculas, devolver **HTTP 400 `INVALID_IDEMPOTENCY_KEY` antes de validar campos**.

Precisión añadida al paso 3 de DT-07: transporte/JSON → autenticación y rol de ruta → clave de idempotencia → esquema de campos y UUID de recurso → propiedad/replay → existencia → estado → titular → referencia duplicada → tarifa/precio esperado → importe. Permanecen las validaciones de ruta/método de HTTP. La precedencia de clave no sustituye los errores previos de JSON, sesión o rol.

Ejemplo: sesión autorizada, JSON `{}`, cabecera `Idempotency-Key: invalid` en POST `/api/v1/reservations` → 400 `INVALID_IDEMPOTENCY_KEY`, sin registrar una operación ni efectos. Con clave válida, ese cuerpo produce 422 `VALIDATION_ERROR`. Una clave válida con un rechazo de negocio se conserva como terminal conforme DT-05. Esta decisión resuelve BR-01 de 08 sin alterar retrospectivamente los escenarios o resultados documentales de 07–09.

## Construcción y trazabilidad

| Fuente | Implementación |
|---|---|
| HU-01; RF-01/02 | Inventario y referencias documentales obligatorias; presentación incluida; alta indivisible y código único. |
| HU-02; RF-03/04 | Tarifas versionadas, cotización por componentes, ausencia de tarifa bloqueante y control optimista de precio/versión. |
| HU-03; RF-05/06/07 | Clientes sintéticos, reserva/adelanto, snapshots, exclusividad y fechas calculadas por servidor. |
| HU-04A; RF-09 | Venta directa por importe exacto y movimiento único. |
| HU-04B; RF-08/09 | Liquidación protegida o máximo original/recotizado; descuento del adelanto una sola vez. |
| HU-05; RF-10/11 | Vencimiento efectivo independiente del detector; devolución íntegra por administrador antes de liberar. |
| Todas; RF-12 | Historial filtrable y detalles persistidos de pagos/ventas/liquidaciones/devoluciones. |
| RNF-01/02/03 | `server/domain.ts`, `server/store.ts`: enteros escalados, atomicidad y registro persistente de idempotencia. |
| RNF-04/05/06 | `server/index.ts`, `src/main.tsx`: sesión/rol autoritativo, trazas sin contactos/tokens, errores y recuperación UI. |
| 07–09 | Reloj, dos slots por rol, detector controlable, fallos por UUID e inspección QA para futura ejecución autorizada. No se modifica la campaña planificada. |

El contrato REST de negocio, límites de campos y reglas se implementan conforme 04, sin duplicar aquí sus tablas. `GET /api/v1/session` es una **extensión técnica de lectura**: Bearer requerido, respuesta `{actor, role, expires_at}`; permite que la UI conozca el rol aprovisionado sin aceptarlo desde el navegador. No emite sesión ni modifica negocio.

## Decisiones técnicas de implementación

- **Dependencias:** React/React DOM; TypeScript, Vite y tipos durante construcción. HTTP, SQLite, UUID y sesiones usan APIs incluidas en Node. `package-lock.json` fija las versiones instaladas. Carga nativa de configuración Vite para evitar empaquetar configuración fuera del workspace restringido.
- **Dinero:** `BigInt` para miligramos y céntimos; metal `(peso_miligramos × tarifa_céntimos + 500) / 1000`, división entera positiva HALF_UP; piedra se suma después. Mínimo `(precio_céntimos × 35 + 99) / 100`. API expone cadenas decimales, sin `Number` en cálculos monetarios.
- **Tiempo:** calendario America/Lima, corte de protección exclusivo y mes calendario ajustado. El servidor lee `t*` dentro de `BEGIN IMMEDIATE`; demoras QA ocurren antes. GET calcula vencimiento efectivo sin escribir. Detector cada 60 s y primera pasada al iniciar; su evento distingue vencimiento y detección.
- **Exclusión:** un proceso por base, comprobado mediante PID persistido y existencia del proceso. SQLite WAL, `synchronous=FULL`, claves foráneas, índices únicos y escritor serializado. No se despliega un clúster de procesos compartiendo esta base.
- **Unidad atómica:** movimiento, estados, recursos, snapshots, historial y resultado terminal de operación se confirman juntos. Un rechazo de negocio revierte su savepoint y conserva rechazo/evento, sin efecto financiero.
- **Idempotencia:** UUID global ligado al actor/ruta/cuerpo normalizado; registro `PENDING` duradero antes de ejecutar. Resultado terminal se reproduce byte a byte en su cuerpo JSON y HTTP, con `Idempotency-Replayed`. Consulta de operación, conflicto de contenido y propietario aplican DT-05/09. Solicitud en curso espera 1 s y devuelve 409 si continúa; límite de espera de resultado 5 s devuelve 503 incierto, sin afirmar rollback.
- **Recuperación:** al reiniciar, SQLite recupera WAL antes de consultar operaciones. Si efectos y resultado se confirmaron, existe terminal; un `PENDING` restante no tiene efectos confirmados porque ambos pertenecían a la misma transacción y se marca `RETRYABLE`. La instancia exclusiva evita reconciliar mientras otro ejecutor sigue activo. No se reejecuta tras una confirmación terminal.
- **Inmutabilidad:** API sin edición/eliminación, triggers para datos históricos, referencias de pago globalmente únicas, una reserva abierta por pieza y una venta/liquidación/devolución según restricciones. Una versión de tarifa nueva conserva las previas.
- **Sesiones y QA:** tokens opacos aleatorios almacenados como hash estándar, rol asociado en servidor y vencimiento de 30 minutos. La fábrica que permite seleccionar rol es exclusiva de QA local, nunca una entrada del contrato de negocio. `start:locked`/`NODE_ENV=production` deshabilitan rutas QA e ignoran reloj/pausa de prueba. No hay tokens de muestra en el repositorio.
- **UI:** español/PEN, navegación por capacidades, referencias y fechas visibles, importes desglosados, bloqueo de nuevo envío cuando existe una intención incierta. UUID/cuerpo se conservan por pestaña; no se declara éxito por timeout. Modales con foco, cierre por Escape y contención de tabulación; diseño adaptable sin servicios visuales externos.

Los fixtures iniciales se insertan como preparación sintética en una transacción, con sus propios UUID de procedencia; no representan solicitudes HTTP ejecutadas ni una campaña anterior. Los eventos del detector también tienen procedencia de sistema. La tabla de operaciones HTTP corresponde a solicitudes de negocio realmente recibidas por la API.

## Evidencia técnica observada

`npm.cmd run build`: comprobación TypeScript y bundle Vite completados. Node observado: **v24.12.0**; `node:sqlite` muestra su aviso experimental en esta versión. No se atribuye a ese aviso un fallo de ejecución.

`npm.cmd run smoke`: ejecución con base nueva aislada; resumen exacto y hora de la última pasada en `.local/smoke-last.json`. Grupos comprobados:

1. Arranque, HTML compilado y sesiones por rol.
2. Precedencia BR-01 y denegación del alta de pieza al vendedor.
3. Reserva → vínculo de pago → replay idéntico → liquidación exacta y pieza vendida.
4. Devolución íntegra de fixture vencido y pieza liberada.
5. Dos solicitudes simultáneas de venta: una confirmación y un `PIECE_UNAVAILABLE`.
6. Fallo antes de commit, `RETRYABLE` y reintento con el mismo UUID.
7. Persistencia de operación/recurso tras reiniciar el proceso.

Revisión técnica de UI: acceso de administrador, apertura/cancelación de cotización sin registrar pagos; vistas a 1440×960 y 390×844 sin desbordamiento horizontal de página. Consola consultada: cero errores. Se corrigió ajuste del logotipo. Capturas locales: `.local/aurum-desktop.png`, `.local/aurum-mobile.png`. No es una certificación de accesibilidad ni una sesión exploratoria de 09.

El servidor temporal de revisión se detiene al terminar. URL al ejecutar `npm.cmd start`: **http://127.0.0.1:5173**. Los smoke se detienen por sí mismos y mantienen su base de evidencia separada.

## Pendientes reales y límites de la evidencia

- Ejecutar, solo con autorización posterior, los casos y charters de 07–09: fronteras temporales completas, particiones/tablas/Pairwise, carreras prolongadas, fallos tras commit, expiración de sesión y combinaciones de permisos. El smoke no acredita su aprobación.
- Medir SLA, carga, recuperación bajo fallos de almacenamiento y todas las combinaciones de concurrencia; no se publican percentiles ni cumplimiento de objetivos no medidos. El control de espera no sustituye la medición de latencia ni puede interrumpir una llamada SQLite síncrona bloqueada por el sistema operativo.
- Revisar formalmente accesibilidad, compatibilidad entre navegadores y seguridad antes de ampliar el entorno. La autenticación productiva, usuarios reales e integraciones de pago/archivos continúan fuera del alcance aprobado.
- Los datos de demostración y reloj fijo persisten deliberadamente en QA; gestionar tarifas para el día del servidor. No hay restauración destructiva automatizada. Una ruta nueva de base crea un dataset independiente.

No hay módulos funcionales solicitados pendientes de implementación conocidos tras el smoke. Esta afirmación describe alcance construido, no ausencia demostrada de defectos ni un Go de campaña formal.

## Conservación documental

No se editaron 01–09. Los SHA-256 de 01–06 coinciden con los de la etapa documental; hashes registrados de las fuentes 04–09 en esta implementación:

| Documento | SHA-256 |
|---|---|
| 04 | `D15D63FC628B14161E7175FEEF7E32B2ADC77F33037EEA5AC7FDE520AE807613` |
| 05 | `D86C97BD93246295F5C06D1F76B6D4B5ECD426627087301CFDCECCC86A0AEDF1` |
| 06 | `1A4CCAA4F1DE76515C370FCF0479A91A32FF81C45F4011C3A58FACAAD33C21BE` |
| 07 | `1E0E0BEA30CE243C122B4E79C8ECA45DB6954B56250A61869D5F43F8217D9A70` |
| 08 | `B93E7632794FB8B6A4066D22550100855A5D95B55084BC89AD9213DECBB94109` |
| 09 | `350965DFCDBEAE1464967DB4F8B1DE92B59534EAE7C297E3BD3AF6AC1BF28237` |
