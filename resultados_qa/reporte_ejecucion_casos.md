# Aurum · Fase 5 · Reporte de ejecución de casos

**Dictamen: NO-GO.** TC-051 no puede acreditar el perfil DT-10 de 4 vCPU/8 GB/SSD. No se ha autorizado aceptar ese riesgo residual como excepción.

Campaña autorizada después de Quality Gate 2, exclusivamente QA local, datos y pagos simulados. Inicio 2026-12-22T18:43:37.859Z; cierre 2026-12-22T19:25:52.321Z (UTC). Fecha de negocio de fixtures: America/Lima conforme 07. Ventana de ejecución instrumentada desde el primer manifest: **42.2 min**, dentro del presupuesto inicial máximo de **6 h**; no representa 112 horas-persona ejecutadas. La autoría previa del arnés no está cronometrada por caso y no se convierte en horas de ejecución.

Skill aplicada: [ejecutar-casos-evidencias-ppt](../skills/skill_ejecutar-casos-evidencias-ppt.md), pasos 1–3. **Presentación no iniciada**, por instrucción explícita del usuario. [Alcance y ajustes de presupuesto](alcance_campana.md).

## Resumen ejecutivo

| Alcance congelado | PASSED | FAILED | BLOCKED | SKIPPED | Cobertura ejecutada | Conformidad funcional |
|---|---:|---:|---:|---:|---|---|
| 458 variantes / 80 plantillas | 457 | 0 | 1 | 0 | 457/458 = 99.78 % | 457/457 = 100.00 % |
| 338 P1 / 65 plantillas | 338 | 0 | 0 | 0 | 338/338 = 100.00 % | 338/338 = 100.00 % |
| 120 P2 / 15 plantillas | 119 | 0 | 1 | 0 | 119/120 = 99.17 % | 119/119 = 100.00 % |

Cobertura = (PASSED + FAILED) / variantes congeladas; conformidad = PASSED / (PASSED + FAILED). BLOCKED y SKIPPED no son PASS. El denominador excluye DT-12, los sondeos adicionales, las peticiones de carga y las rondas repetidas. Estado final por variante tras intentos válidos; los intentos inválidos del arnés se conservan y explican en su sección, incluidos dos PASS iniciales que también se invalidaron. No se reemplaza un defecto del aplicativo por un retest exitoso. El smoke de 10 no se incorpora a estos resultados.

Defectos de producto confirmados: **0**; críticos: **0**. 3 fallos iniciales atribuidos a instrumentación, investigados y descartados como defectos de producto; su historial permanece disponible. Conformidad observada en casos ejecutados no demuestra ausencia de defectos ni habilita producción.

## Entorno, build y conservación

- Windows x64, Node v24.12.0; **8 CPU lógicas / 15.89 GiB RAM**. SSD no verificado: consulta Get-PhysicalDisk denegada por CIM. No se extrapolan métricas al perfil contractual.
- Compilación real previa: npm.cmd run build, TypeScript sin emisión y Vite completados con salida 0. El código se ejecuta desde el bundle construido y API Node/SQLite original.
- **Aplicativo y fuentes 01–10 sin cambios**, comprobado por SHA-256 antes/después. [Manifest inicial](manifest_entorno.json) y [verificación final](manifest_cierre.json). No se modificaron reglas, HTTP ni SLA para conseguir PASS.
- Bases nuevas por variante/ronda en .local/qa_campaign; nunca se usó la base de demostración. Base de preparación con esquema original y una pieza marcador; fixtures del caso preparados por API y UUID capturados por alias. Listas P de 120 registros preparadas una vez y copiadas con WAL consolidado, con bases independientes para cada variante.
- API real más SQLite de solo lectura para assertions: estados, movimientos, importes, snapshots, operación terminal, historial e integridad referencial. Oráculos monetarios literales de 05–07 y sumas enteras independientes; no se usa la función de cálculo del aplicativo como oráculo.
- Tokens y datos de cliente enmascarados en evidencias. Los datos UI usan alias ANON. Bases sintéticas conservadas para reproducir hallazgos; no se entregan como dumps de evidencia pública.

## Conformidad funcional observada

| Área | Evidencia y límite de la conclusión |
|---|---|
| Inventario/certificación/clientes | Altas, dominios, obligatoriedad, NFC y longitudes; documentación como referencia textual. TC-001..005,013,052,054,058..067,071..072. Sin validar autenticidad real. |
| Dinero y tarifa | HALF_UP, mínimo elevado al céntimo, adelanto inferior al total, pagos y devoluciones exactos; tarifa/versión esperadas; ausencia bloqueante. TC-006..014,019..022,026..030,033,035,053,055..056,060,068..070,080. |
| Atomicidad y exclusión | **400 rondas**: 50 para TC-004/010/016/024/038 y para cada una de las tres variantes TC-031. Barreras observadas como PENDING antes de t*; un ganador y solo sus efectos, sin duplicados. No es una prueba matemática de ausencia de carreras. |
| Tiempo y estados | Mes calendario con ajuste normal/bisiesto, exclusión de domingos en protección, igualdad/±1 ms, vencimiento efectivo con detector pausado, no liberación al vencer. TC-018,029..031,040,077. |
| Devolución | Importe recibido real, titular, administrador, referencia global única, cierre y liberación conjunta; replay antiguo no libera nueva reserva. TC-034..041,057,070,077,080. |
| Idempotencia/recuperación | Replay de éxito/rechazo, contenido/ruta/propietario, normalización, respuesta perdida, rollback y reinicio. TC-011,017,025,032,039,042..045,048,078 y sondeo PENDING interrumpido. |
| Permisos/contrato | Sesiones a 30 min, rol por servidor, acceso a operación propia/ajena, transporte y precedencia; DT-12 aparte. TC-005,036,046..048,071,074..075,079. No evalúa resistencia criptográfica ni seguridad productiva. |
| Consultas/histórico | Snapshots original/candidato/final, pagos separados del precio, intersección de filtros, orden/defaults/fronteras de paginación sobre 120 registros por lista. TC-049..050,056,073. No promete snapshot entre páginas bajo escritura. |
| Pairwise | Ocho filas factibles, una reutilizada de TC-012 y siete de TC-076: 24 pares de factores cubiertos. No equivale a cobertura de interacciones de tres/cuatro factores. |
| UI representativa | Playwright MCP: vendedor reserva 525.00 y liquida 975.00; administrador devuelve 600.00; red HTTP 201 y SQLite conciliados. Texto HTML literal sin interpretación; capturas y DOM. No es una campaña entre navegadores ni auditoría completa de accesibilidad. |

Las seis HU y RF-01..12 tienen casos asociados ejecutados; el cumplimiento de RNF de rendimiento mantiene la restricción de TC-051. La asociación de trazabilidad no certifica exhaustividad funcional.

## SLA y observación diagnóstica

**TC-051: BLOCKED para conformidad formal**, porque no se dispone del perfil de referencia. Se conservaron los umbrales originales. Se prepararon 1000 piezas/5000 operaciones iniciales; calentamiento 60 s y ventana medida 600 s, 3000 solicitudes (2100 GET/900 POST), diez sesiones. Latencia de extremo a extremo del cliente hasta JSON completo; percentil por nearest rank. No se mezclan inyecciones de fallo con la carga.

| Métrica | Objetivo DT-10 | Observado en equipo disponible |
|---|---|---|
| p95 GET | ≤500 ms | 100.94 ms |
| p95 POST | ≤1000 ms | 26.92 ms |
| p99 global | ≤2000 ms | 146.33 ms |
| HTTP 5xx | ≤1 % | 0/3000 = 0.00 % |

Errores de red: 0; HTTP 4xx: 0. [Muestras CSV](evidencias/TC-051/muestras.csv), [métricas, assertions y conciliación](evidencias/TC-051/metricas_diagnosticas.json), [intenciones](evidencias/TC-051/intenciones_y_conciliacion.json). Resultados de calentamiento separados de la ventana medida. El diagnóstico no cambia BLOCKED por PASS ni satisface por sí solo el Go de 08.

## DT-12 y sondeos adicionales

| Registro fuera de las 458 | Estado | Observado | Evidencia |
|---|---|---|---|
| DT-12-C01 | PASSED | Clave inválida y campos omitidos →400 INVALID_IDEMPOTENCY_KEY; transporte y permisos preceden; esquema no consume UUID válido. | [registro](evidencias/DT-12/DT-12-C01.json) |
| UI-TEXTO-LITERAL | PASSED | Playwright MCP muestra etiquetas como texto; sin interpretación HTML. Un arranque UI inicial falló por lectura concurrente del JSON del arnés; conservado, corregido el lector del arnés y completada la subcomprobación. | [registro](evidencias/TC-072/TC-072-V13-UI.json) |
| UI-RESERVE | PASSED | Flujo por Playwright MCP y estados/importes SQLite conformes | [registro](evidencias/UI-representativos/UI-reserve-sqlite.json) |
| UI-SETTLE | PASSED | Flujo por Playwright MCP y estados/importes SQLite conformes | [registro](evidencias/UI-representativos/UI-settle-sqlite.json) |
| UI-REFUND | PASSED | Flujo por Playwright MCP y estados/importes SQLite conformes | [registro](evidencias/UI-representativos/UI-refund-sqlite.json) |
| pending-crash | PASSED | Invariantes y plazo observados conformes; ver tiempos y SQLite en evidencia. | [registro](evidencias/complementos/pending-crash.json) |
| periodic-detector | PASSED | Invariantes y plazo observados conformes; ver tiempos y SQLite en evidencia. | [registro](evidencias/complementos/periodic-detector.json) |
| SLA-DIAGNOSTICO | PASSED | 60 s de calentamiento + 600 s medidos; 3000 muestras 70/30 en hardware disponible; no constituye PASS formal de TC-051. | [registro](evidencias/TC-051/metricas_diagnosticas.json) |

DT-12 confirma 400 INVALID_IDEMPOTENCY_KEY antes de campos omitidos; JSON, sesión y rol conservan precedencia. Un error de esquema con clave válida no la consume. Las comprobaciones PENDING-crash y detector periódico añaden evidencia real, sin recontar variantes ni sustituir las rondas de 07/08.

## Defectos de producto y diagnóstico

No hay defecto de producto confirmado en las ejecuciones válidas. Esto no elimina los pendientes ni demuestra ausencia de fallos fuera de la evidencia.

### Incidencias de instrumentación conservadas

- **AUR-QA-001 / TC-050-V07**: DESCARTADO_COMO_DEFECTO_DE_PRODUCTO. El primer evento del mismo UUID es VENCIMIENTO; el evento DEVOLUCION contiene amount 600.00 y currency PEN. El arnés seleccionaba own[0]. Se corrige solo ese selector y se conserva evidencia de ambos intentos. [Intento original](evidencias/TC-050/TC-050-V07.json); intentos y retests en [resumen del caso](evidencias/TC-050/captura_o_resumen.md).
- **AUR-QA-002 / TC-059-V02**: DESCARTADO_COMO_DEFECTO_DE_PRODUCTO. El arnés enviaba una propiedad desconocida stone_description (n), no mutaba stone_description. Se corrigió solo el mapeo de la columna de diseño. Se repiten las cuatro fronteras, incluyendo los dos PASS iniciales inválidos. [Intento original](evidencias/TC-059/TC-059-V02.json); intentos y retests en [resumen del caso](evidencias/TC-059/captura_o_resumen.md).
- **AUR-QA-003 / TC-059-V03**: DESCARTADO_COMO_DEFECTO_DE_PRODUCTO. El arnés enviaba una propiedad desconocida stone_description (n), no mutaba stone_description. Se corrigió solo el mapeo de la columna de diseño. Se repiten las cuatro fronteras, incluyendo los dos PASS iniciales inválidos. [Intento original](evidencias/TC-059/TC-059-V03.json); intentos y retests en [resumen del caso](evidencias/TC-059/captura_o_resumen.md).

Para TC-059 se repitieron sus cuatro fronteras, no solo los dos fallos: los PASS iniciales también eran inválidos por mutar una propiedad desconocida con anotación de longitud. TC-050-V07 requirió un único retest del selector de evento. Estos cinco retests corrigen el arnés, no el sistema. La lectura concurrente del JSON de progreso, una consulta auxiliar que asumía ring_id en refunds y un selector Playwright no admitido se corrigieron en las utilidades QA; no son defectos del aplicativo ni evidencias de negocio aprobadas. Los registros UI conservan los errores de herramienta y los pasos posteriores válidos.

## Tabla detallada por caso

P/F/B/S son variantes PASSED/FAILED/BLOCKED/SKIPPED. El enlace de cada caso contiene esperado, obtenido, tiempo y todos los archivos de cada variante/ronda.

| Caso / evidencias | Título | RBT | Estado | P/F/B/S | HU/RF/RNF/DT |
|---|---|---|---|---|---|
| [TC-001](evidencias/TC-001/captura_o_resumen.md) | Alta completa y consulta | P1 | PASSED | 1/0/0/0 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 |
| [TC-002](evidencias/TC-002/captura_o_resumen.md) | Fronteras de peso y escala | P2 | PASSED | 6/0/0/0 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 |
| [TC-003](evidencias/TC-003/captura_o_resumen.md) | Rechazar dominio y documentación incompleta | P2 | PASSED | 6/0/0/0 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 |
| [TC-004](evidencias/TC-004/captura_o_resumen.md) | Altas concurrentes del mismo código normalizado | P1 | PASSED | 1/0/0/0 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 |
| [TC-005](evidencias/TC-005/captura_o_resumen.md) | Vendedor intenta dar de alta | P1 | PASSED | 1/0/0/0 | HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09 |
| [TC-006](evidencias/TC-006/captura_o_resumen.md) | Corregir tarifa sin reescribir una reserva | P1 | PASSED | 1/0/0/0 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 |
| [TC-007](evidencias/TC-007/captura_o_resumen.md) | Fronteras de tarifa | P1 | PASSED | 4/0/0/0 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 |
| [TC-008](evidencias/TC-008/captura_o_resumen.md) | HALF_UP del componente metal | P1 | PASSED | 3/0/0/0 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 |
| [TC-009](evidencias/TC-009/captura_o_resumen.md) | Falta tarifa del día | P1 | PASSED | 1/0/0/0 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 |
| [TC-010](evidencias/TC-010/captura_o_resumen.md) | Correcciones simultáneas ordenadas | P1 | PASSED | 1/0/0/0 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 |
| [TC-011](evidencias/TC-011/captura_o_resumen.md) | Respuesta perdida al crear versión | P1 | PASSED | 1/0/0/0 | HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09 |
| [TC-012](evidencias/TC-012/captura_o_resumen.md) | Reservar con adelanto mínimo | P1 | PASSED | 1/0/0/0 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 |
| [TC-013](evidencias/TC-013/captura_o_resumen.md) | Datos de cliente inválidos | P2 | PASSED | 5/0/0/0 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 |
| [TC-014](evidencias/TC-014/captura_o_resumen.md) | Mínimo elevado al céntimo y máximo inferior al total | P1 | PASSED | 5/0/0/0 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 |
| [TC-015](evidencias/TC-015/captura_o_resumen.md) | Rechazar segunda reserva y conservar la existente | P1 | PASSED | 1/0/0/0 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 |
| [TC-016](evidencias/TC-016/captura_o_resumen.md) | Reserva compite con venta directa | P1 | PASSED | 1/0/0/0 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 |
| [TC-017](evidencias/TC-017/captura_o_resumen.md) | Doble clic y respuesta de reserva perdida | P1 | PASSED | 1/0/0/0 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 |
| [TC-018](evidencias/TC-018/captura_o_resumen.md) | Vencimiento por mes calendario | P1 | PASSED | 3/0/0/0 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 |
| [TC-019](evidencias/TC-019/captura_o_resumen.md) | Tarifa cambia entre consulta y confirmación | P1 | PASSED | 1/0/0/0 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 |
| [TC-020](evidencias/TC-020/captura_o_resumen.md) | Precio que no permite adelanto inferior al total | P1 | PASSED | 1/0/0/0 | HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11 |
| [TC-021](evidencias/TC-021/captura_o_resumen.md) | Venta de pieza disponible | P1 | PASSED | 1/0/0/0 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 |
| [TC-022](evidencias/TC-022/captura_o_resumen.md) | Frontera de pago completo | P1 | PASSED | 3/0/0/0 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 |
| [TC-023](evidencias/TC-023/captura_o_resumen.md) | Pieza no disponible | P1 | PASSED | 2/0/0/0 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 |
| [TC-024](evidencias/TC-024/captura_o_resumen.md) | Dos ventas simultáneas | P1 | PASSED | 1/0/0/0 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 |
| [TC-025](evidencias/TC-025/captura_o_resumen.md) | Reintento después de cambiar el día y perder respuesta | P1 | PASSED | 1/0/0/0 | HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10 |
| [TC-026](evidencias/TC-026/captura_o_resumen.md) | Precio protegido aunque falte tarifa del día | P1 | PASSED | 1/0/0/0 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 |
| [TC-027](evidencias/TC-027/captura_o_resumen.md) | Subida, igualdad y bajada después de protección | P1 | PASSED | 5/0/0/0 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 |
| [TC-028](evidencias/TC-028/captura_o_resumen.md) | Pago exacto de liquidación | P1 | PASSED | 3/0/0/0 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 |
| [TC-029](evidencias/TC-029/captura_o_resumen.md) | Titular, vencimiento y ausencia de tarifa | P1 | PASSED | 4/0/0/0 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 |
| [TC-030](evidencias/TC-030/captura_o_resumen.md) | Igualdad en corte de protección | P1 | PASSED | 2/0/0/0 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 |
| [TC-031](evidencias/TC-031/captura_o_resumen.md) | Liquidación en vuelo y detector de vencimiento | P1 | PASSED | 3/0/0/0 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 |
| [TC-032](evidencias/TC-032/captura_o_resumen.md) | Replay de liquidación después del vencimiento | P1 | PASSED | 1/0/0/0 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 |
| [TC-033](evidencias/TC-033/captura_o_resumen.md) | Cambia versión aunque el máximo conserve precio | P1 | PASSED | 1/0/0/0 | HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11 |
| [TC-034](evidencias/TC-034/captura_o_resumen.md) | Confirmar devolución íntegra | P1 | PASSED | 1/0/0/0 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 |
| [TC-035](evidencias/TC-035/captura_o_resumen.md) | Frontera de devolución íntegra | P1 | PASSED | 3/0/0/0 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 |
| [TC-036](evidencias/TC-036/captura_o_resumen.md) | Vendedor no confirma devoluciones | P1 | PASSED | 1/0/0/0 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 |
| [TC-037](evidencias/TC-037/captura_o_resumen.md) | Rechazo por ciclo de vida | P1 | PASSED | 3/0/0/0 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 |
| [TC-038](evidencias/TC-038/captura_o_resumen.md) | Dos administradores con claves distintas | P1 | PASSED | 1/0/0/0 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 |
| [TC-039](evidencias/TC-039/captura_o_resumen.md) | Replay antiguo después de volver a reservar la pieza | P1 | PASSED | 1/0/0/0 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 |
| [TC-040](evidencias/TC-040/captura_o_resumen.md) | Domingo y detector repetido | P1 | PASSED | 1/0/0/0 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 |
| [TC-041](evidencias/TC-041/captura_o_resumen.md) | Referencia simulada ya utilizada | P1 | PASSED | 1/0/0/0 | HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11 |
| [TC-042](evidencias/TC-042/captura_o_resumen.md) | UUID reutilizado con otra intención | P1 | PASSED | 8/0/0/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-043](evidencias/TC-043/captura_o_resumen.md) | Misma clave aún en proceso | P1 | PASSED | 7/0/0/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-044](evidencias/TC-044/captura_o_resumen.md) | Timeout con resultado incierto y confirmación persistida | P1 | PASSED | 8/0/0/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-045](evidencias/TC-045/captura_o_resumen.md) | Rollback verificado antes de confirmar | P1 | PASSED | 4/0/0/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-046](evidencias/TC-046/captura_o_resumen.md) | Sesión inválida o rol insuficiente | P1 | PASSED | 3/0/0/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-047](evidencias/TC-047/captura_o_resumen.md) | Fronteras de transporte y esquema | P1 | PASSED | 6/0/0/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-048](evidencias/TC-048/captura_o_resumen.md) | Otro actor intenta reproducir una operación | P1 | PASSED | 7/0/0/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-049](evidencias/TC-049/captura_o_resumen.md) | Historial reproducible por pieza y cliente | P1 | PASSED | 1/0/0/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-050](evidencias/TC-050/captura_o_resumen.md) | Trazas sin datos personales ni credenciales | P1 | PASSED | 7/0/0/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-051](evidencias/TC-051/captura_o_resumen.md) | Objetivo de respuesta bajo carga de referencia | P2 | BLOCKED | 0/0/1/0 | Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10 |
| [TC-052](evidencias/TC-052/captura_o_resumen.md) | Límites de longitud del código | P2 | PASSED | 4/0/0/0 | HU-01; RF-01; RNF-06; DT-08 |
| [TC-053](evidencias/TC-053/captura_o_resumen.md) | Frontera de precio positivo después de HALF_UP | P1 | PASSED | 3/0/0/0 | HU-02; RF-04; RNF-01/06; DT-02 |
| [TC-054](evidencias/TC-054/captura_o_resumen.md) | Documento de cliente duplicado tras normalización | P2 | PASSED | 1/0/0/0 | HU-03; RF-05; RNF-06; DT-08 |
| [TC-055](evidencias/TC-055/captura_o_resumen.md) | Nueva venta después de medianoche sin tarifa nueva | P1 | PASSED | 1/0/0/0 | HU-04A; RF-04/09; RNF-01/06; DT-06 |
| [TC-056](evidencias/TC-056/captura_o_resumen.md) | Snapshot candidato y snapshot final no se confunden | P1 | PASSED | 3/0/0/0 | HU-04B; RF-08/12; RNF-01/05; DT-02/06 |
| [TC-057](evidencias/TC-057/captura_o_resumen.md) | Devolución asociada a cliente distinto del titular | P1 | PASSED | 1/0/0/0 | HU-05; RF-05/11; RNF-04/06; DT-07 |
| [TC-058](evidencias/TC-058/captura_o_resumen.md) | Talla: límites válidos y tipo | P2 | PASSED | 3/0/0/0 | HU-01; RF-01; RNF-06; DT-08 |
| [TC-059](evidencias/TC-059/captura_o_resumen.md) | Descripción de piedra: longitud | P2 | PASSED | 4/0/0/0 | HU-01; RF-01; RNF-06; DT-08 |
| [TC-060](evidencias/TC-060/captura_o_resumen.md) | Valor de piedra: extremos | P1 | PASSED | 4/0/0/0 | HU-01/02; RF-01/04; RNF-01/06; DT-01/08 |
| [TC-061](evidencias/TC-061/captura_o_resumen.md) | Referencias documentales: longitudes | P2 | PASSED | 7/0/0/0 | HU-01; RF-02; RNF-06; DT-08 |
| [TC-062](evidencias/TC-062/captura_o_resumen.md) | Motivo de versión: límites | P1 | PASSED | 4/0/0/0 | HU-02; RF-03; RNF-05/06; DT-06/08 |
| [TC-063](evidencias/TC-063/captura_o_resumen.md) | Fecha de tarifa: rango y calendario | P1 | PASSED | 8/0/0/0 | HU-02; RF-03; RNF-06; DT-06/08 |
| [TC-064](evidencias/TC-064/captura_o_resumen.md) | Nombre de cliente: longitud | P2 | PASSED | 3/0/0/0 | HU-03; RF-05; RNF-06; DT-08 |
| [TC-065](evidencias/TC-065/captura_o_resumen.md) | Documento de cliente: dominio | P2 | PASSED | 4/0/0/0 | HU-03; RF-05; RNF-06; DT-08 |
| [TC-066](evidencias/TC-066/captura_o_resumen.md) | Teléfono: longitud y formato | P2 | PASSED | 6/0/0/0 | HU-03; RF-05; RNF-06; DT-08 |
| [TC-067](evidencias/TC-067/captura_o_resumen.md) | Correo sintético: límites factibles | P2 | PASSED | 11/0/0/0 | HU-03; RF-05; RNF-04/06; DT-08 |
| [TC-068](evidencias/TC-068/captura_o_resumen.md) | Importe y precio esperado: esquema frente a negocio | P1 | PASSED | 8/0/0/0 | HU-03/04A/04B/05; RF-04/06/08/09/11; RNF-01/06; DT-01/02/08 |
| [TC-069](evidencias/TC-069/captura_o_resumen.md) | Representación decimal: particiones inválidas | P1 | PASSED | 24/0/0/0 | HU-01/02/03/04A; RF-01/03/04/06/09; RNF-01/06; DT-01/08 |
| [TC-070](evidencias/TC-070/captura_o_resumen.md) | Referencia simulada: forma y longitud | P1 | PASSED | 6/0/0/0 | HU-03/04A/04B/05; RF-06/09/11; RNF-05/06; DT-08 |
| [TC-071](evidencias/TC-071/captura_o_resumen.md) | Obligatoriedad, null y campo adicional por POST | P1 | PASSED | 78/0/0/0 | Todas; RF-01..12 según perfil; RNF-04/06; DT-07/08 |
| [TC-072](evidencias/TC-072/captura_o_resumen.md) | Controles, NFC y texto literal | P1 | PASSED | 13/0/0/0 | HU-01/02/03; RF-01/02/03/05; RNF-04/06; DT-08 |
| [TC-073](evidencias/TC-073/captura_o_resumen.md) | Paginación, filtros y valores por defecto | P2 | PASSED | 52/0/0/0 | Todas; RF-01/03/05/07/10/12; RNF-06; DT-07/08 |
| [TC-074](evidencias/TC-074/captura_o_resumen.md) | Precedencia entre errores simultáneos | P1 | PASSED | 12/0/0/0 | HU-03/04A/04B/05; RF-05..11; RNF-04/06; DT-07 |
| [TC-075](evidencias/TC-075/captura_o_resumen.md) | Matriz de sesión, roles y propiedad | P1 | PASSED | 24/0/0/0 | Todas; RF-01..12 según perfil; RNF-04; DT-05/09 |
| [TC-076](evidencias/TC-076/captura_o_resumen.md) | Pairwise de reservas válidas | P2 | PASSED | 7/0/0/0 | HU-03; RF-01/02/04/05/06/07; RNF-01/02/06; DT-02/08/09 |
| [TC-077](evidencias/TC-077/captura_o_resumen.md) | Estados efectivos y detector tras reinicio | P1 | PASSED | 4/0/0/0 | HU-03/04B/05; RF-07/08/10/11/12; RNF-02/05/06; DT-03/04/11 |
| [TC-078](evidencias/TC-078/captura_o_resumen.md) | Ciclo de idempotencia y persistencia de claves | P1 | PASSED | 8/0/0/0 | Todas según perfil; RF-01/06/09/11/12; RNF-02/03/05/06; DT-05 |
| [TC-079](evidencias/TC-079/captura_o_resumen.md) | UUID, transporte y enums no cubiertos | P1 | PASSED | 15/0/0/0 | HU-01/02/03/04A/05; RF-01/02/03/05/06/09/11; RNF-04/06; DT-05/07/08 |
| [TC-080](evidencias/TC-080/captura_o_resumen.md) | Duplicidad global de referencia fuera de refund | P1 | PASSED | 3/0/0/0 | HU-03/04A/04B; RF-06/09/12; RNF-02/03/05; DT-07/08 |

## Resultado por variante

Tiempo API/SQLite incluye fixture y rondas; las sesiones UI/sondeos tienen duración propia en su evidencia. Los intentos inválidos están preservados y no se presentan como conformidad del producto.

| Variante | RBT | Estado | Tiempo s | Rondas | Obtenido o motivo | Evidencia / esperado |
|---|---|---|---:|---|---|---|
| TC-001-V01 | P1 | PASSED | 0.607 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-001/captura_o_resumen.md) |
| TC-002-V01 | P2 | PASSED | 1.055 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-002/captura_o_resumen.md) |
| TC-002-V02 | P2 | PASSED | 0.873 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-002/captura_o_resumen.md) |
| TC-002-V03 | P2 | PASSED | 0.827 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-002/captura_o_resumen.md) |
| TC-002-V04 | P2 | PASSED | 1.396 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-002/captura_o_resumen.md) |
| TC-002-V05 | P2 | PASSED | 1.298 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-002/captura_o_resumen.md) |
| TC-002-V06 | P2 | PASSED | 1.070 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-002/captura_o_resumen.md) |
| TC-003-V01 | P2 | PASSED | 0.973 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-003/captura_o_resumen.md) |
| TC-003-V02 | P2 | PASSED | 0.781 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-003/captura_o_resumen.md) |
| TC-003-V03 | P2 | PASSED | 0.780 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-003/captura_o_resumen.md) |
| TC-003-V04 | P2 | PASSED | 0.867 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-003/captura_o_resumen.md) |
| TC-003-V05 | P2 | PASSED | 0.593 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-003/captura_o_resumen.md) |
| TC-003-V06 | P2 | PASSED | 0.676 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-003/captura_o_resumen.md) |
| TC-004-V01 | P1 | PASSED | 46.385 | 50/50 | Oráculo de API y persistencia conforme; 50/50 ronda(s). | [detalle](evidencias/TC-004/captura_o_resumen.md) |
| TC-005-V01 | P1 | PASSED | 0.587 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-005/captura_o_resumen.md) |
| TC-006-V01 | P1 | PASSED | 0.457 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-006/captura_o_resumen.md) |
| TC-007-V01 | P1 | PASSED | 0.583 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-007/captura_o_resumen.md) |
| TC-007-V02 | P1 | PASSED | 0.605 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-007/captura_o_resumen.md) |
| TC-007-V03 | P1 | PASSED | 0.594 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-007/captura_o_resumen.md) |
| TC-007-V04 | P1 | PASSED | 0.552 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-007/captura_o_resumen.md) |
| TC-008-V01 | P1 | PASSED | 0.401 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-008/captura_o_resumen.md) |
| TC-008-V02 | P1 | PASSED | 0.416 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-008/captura_o_resumen.md) |
| TC-008-V03 | P1 | PASSED | 0.437 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-008/captura_o_resumen.md) |
| TC-009-V01 | P1 | PASSED | 0.593 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-009/captura_o_resumen.md) |
| TC-010-V01 | P1 | PASSED | 34.430 | 50/50 | Oráculo de API y persistencia conforme; 50/50 ronda(s). | [detalle](evidencias/TC-010/captura_o_resumen.md) |
| TC-011-V01 | P1 | PASSED | 0.582 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-011/captura_o_resumen.md) |
| TC-012-V01 | P1 | PASSED | 0.691 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-012/captura_o_resumen.md) |
| TC-013-V01 | P2 | PASSED | 0.585 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-013/captura_o_resumen.md) |
| TC-013-V02 | P2 | PASSED | 0.487 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-013/captura_o_resumen.md) |
| TC-013-V03 | P2 | PASSED | 0.501 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-013/captura_o_resumen.md) |
| TC-013-V04 | P2 | PASSED | 0.519 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-013/captura_o_resumen.md) |
| TC-013-V05 | P2 | PASSED | 0.462 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-013/captura_o_resumen.md) |
| TC-014-V01 | P1 | PASSED | 0.602 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-014/captura_o_resumen.md) |
| TC-014-V02 | P1 | PASSED | 1.434 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-014/captura_o_resumen.md) |
| TC-014-V03 | P1 | PASSED | 0.749 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-014/captura_o_resumen.md) |
| TC-014-V04 | P1 | PASSED | 0.637 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-014/captura_o_resumen.md) |
| TC-014-V05 | P1 | PASSED | 0.708 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-014/captura_o_resumen.md) |
| TC-015-V01 | P1 | PASSED | 0.673 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-015/captura_o_resumen.md) |
| TC-016-V01 | P1 | PASSED | 41.915 | 50/50 | Oráculo de API y persistencia conforme; 50/50 ronda(s). | [detalle](evidencias/TC-016/captura_o_resumen.md) |
| TC-017-V01 | P1 | PASSED | 0.508 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-017/captura_o_resumen.md) |
| TC-018-V01 | P1 | PASSED | 0.610 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-018/captura_o_resumen.md) |
| TC-018-V02 | P1 | PASSED | 0.800 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-018/captura_o_resumen.md) |
| TC-018-V03 | P1 | PASSED | 1.342 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-018/captura_o_resumen.md) |
| TC-019-V01 | P1 | PASSED | 0.646 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-019/captura_o_resumen.md) |
| TC-020-V01 | P1 | PASSED | 0.671 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-020/captura_o_resumen.md) |
| TC-021-V01 | P1 | PASSED | 0.655 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-021/captura_o_resumen.md) |
| TC-022-V01 | P1 | PASSED | 0.668 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-022/captura_o_resumen.md) |
| TC-022-V02 | P1 | PASSED | 0.798 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-022/captura_o_resumen.md) |
| TC-022-V03 | P1 | PASSED | 0.691 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-022/captura_o_resumen.md) |
| TC-023-V01 | P1 | PASSED | 0.699 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-023/captura_o_resumen.md) |
| TC-023-V02 | P1 | PASSED | 0.658 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-023/captura_o_resumen.md) |
| TC-024-V01 | P1 | PASSED | 40.386 | 50/50 | Oráculo de API y persistencia conforme; 50/50 ronda(s). | [detalle](evidencias/TC-024/captura_o_resumen.md) |
| TC-025-V01 | P1 | PASSED | 0.710 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-025/captura_o_resumen.md) |
| TC-026-V01 | P1 | PASSED | 0.650 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-026/captura_o_resumen.md) |
| TC-027-V01 | P1 | PASSED | 0.397 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-027/captura_o_resumen.md) |
| TC-027-V02 | P1 | PASSED | 0.443 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-027/captura_o_resumen.md) |
| TC-027-V03 | P1 | PASSED | 0.469 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-027/captura_o_resumen.md) |
| TC-027-V04 | P1 | PASSED | 0.447 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-027/captura_o_resumen.md) |
| TC-027-V05 | P1 | PASSED | 0.467 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-027/captura_o_resumen.md) |
| TC-028-V01 | P1 | PASSED | 0.663 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-028/captura_o_resumen.md) |
| TC-028-V02 | P1 | PASSED | 0.795 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-028/captura_o_resumen.md) |
| TC-028-V03 | P1 | PASSED | 0.574 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-028/captura_o_resumen.md) |
| TC-029-V01 | P1 | PASSED | 0.567 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-029/captura_o_resumen.md) |
| TC-029-V02 | P1 | PASSED | 0.605 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-029/captura_o_resumen.md) |
| TC-029-V03 | P1 | PASSED | 0.583 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-029/captura_o_resumen.md) |
| TC-029-V04 | P1 | PASSED | 0.614 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-029/captura_o_resumen.md) |
| TC-030-V01 | P1 | PASSED | 0.434 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-030/captura_o_resumen.md) |
| TC-030-V02 | P1 | PASSED | 0.422 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-030/captura_o_resumen.md) |
| TC-031-V01 | P1 | PASSED | 40.155 | 50/50 | Oráculo de API y persistencia conforme; 50/50 ronda(s). | [detalle](evidencias/TC-031/captura_o_resumen.md) |
| TC-031-V02 | P1 | PASSED | 39.251 | 50/50 | Oráculo de API y persistencia conforme; 50/50 ronda(s). | [detalle](evidencias/TC-031/captura_o_resumen.md) |
| TC-031-V03 | P1 | PASSED | 38.191 | 50/50 | Oráculo de API y persistencia conforme; 50/50 ronda(s). | [detalle](evidencias/TC-031/captura_o_resumen.md) |
| TC-032-V01 | P1 | PASSED | 0.495 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-032/captura_o_resumen.md) |
| TC-033-V01 | P1 | PASSED | 0.701 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-033/captura_o_resumen.md) |
| TC-034-V01 | P1 | PASSED | 0.549 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-034/captura_o_resumen.md) |
| TC-035-V01 | P1 | PASSED | 0.586 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-035/captura_o_resumen.md) |
| TC-035-V02 | P1 | PASSED | 0.557 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-035/captura_o_resumen.md) |
| TC-035-V03 | P1 | PASSED | 0.576 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-035/captura_o_resumen.md) |
| TC-036-V01 | P1 | PASSED | 0.636 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-036/captura_o_resumen.md) |
| TC-037-V01 | P1 | PASSED | 0.632 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-037/captura_o_resumen.md) |
| TC-037-V02 | P1 | PASSED | 0.661 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-037/captura_o_resumen.md) |
| TC-037-V03 | P1 | PASSED | 0.773 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-037/captura_o_resumen.md) |
| TC-038-V01 | P1 | PASSED | 40.369 | 50/50 | Oráculo de API y persistencia conforme; 50/50 ronda(s). | [detalle](evidencias/TC-038/captura_o_resumen.md) |
| TC-039-V01 | P1 | PASSED | 0.959 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-039/captura_o_resumen.md) |
| TC-040-V01 | P1 | PASSED | 1.081 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-040/captura_o_resumen.md) |
| TC-041-V01 | P1 | PASSED | 1.166 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-041/captura_o_resumen.md) |
| TC-042-V01 | P1 | PASSED | 0.816 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-042/captura_o_resumen.md) |
| TC-042-V02 | P1 | PASSED | 0.689 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-042/captura_o_resumen.md) |
| TC-042-V03 | P1 | PASSED | 0.683 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-042/captura_o_resumen.md) |
| TC-042-V04 | P1 | PASSED | 0.722 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-042/captura_o_resumen.md) |
| TC-042-V05 | P1 | PASSED | 0.677 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-042/captura_o_resumen.md) |
| TC-042-V06 | P1 | PASSED | 0.720 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-042/captura_o_resumen.md) |
| TC-042-V07 | P1 | PASSED | 0.736 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-042/captura_o_resumen.md) |
| TC-042-V08 | P1 | PASSED | 0.724 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-042/captura_o_resumen.md) |
| TC-043-V01 | P1 | PASSED | 2.694 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-043/captura_o_resumen.md) |
| TC-043-V02 | P1 | PASSED | 2.666 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-043/captura_o_resumen.md) |
| TC-043-V03 | P1 | PASSED | 2.736 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-043/captura_o_resumen.md) |
| TC-043-V04 | P1 | PASSED | 2.674 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-043/captura_o_resumen.md) |
| TC-043-V05 | P1 | PASSED | 2.667 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-043/captura_o_resumen.md) |
| TC-043-V06 | P1 | PASSED | 2.732 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-043/captura_o_resumen.md) |
| TC-043-V07 | P1 | PASSED | 2.690 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-043/captura_o_resumen.md) |
| TC-044-V01 | P1 | PASSED | 5.934 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-044/captura_o_resumen.md) |
| TC-044-V02 | P1 | PASSED | 0.900 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-044/captura_o_resumen.md) |
| TC-044-V03 | P1 | PASSED | 5.909 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-044/captura_o_resumen.md) |
| TC-044-V04 | P1 | PASSED | 0.921 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-044/captura_o_resumen.md) |
| TC-044-V05 | P1 | PASSED | 5.982 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-044/captura_o_resumen.md) |
| TC-044-V06 | P1 | PASSED | 1.227 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-044/captura_o_resumen.md) |
| TC-044-V07 | P1 | PASSED | 6.281 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-044/captura_o_resumen.md) |
| TC-044-V08 | P1 | PASSED | 1.074 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-044/captura_o_resumen.md) |
| TC-045-V01 | P1 | PASSED | 1.746 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-045/captura_o_resumen.md) |
| TC-045-V02 | P1 | PASSED | 0.691 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-045/captura_o_resumen.md) |
| TC-045-V03 | P1 | PASSED | 0.810 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-045/captura_o_resumen.md) |
| TC-045-V04 | P1 | PASSED | 0.715 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-045/captura_o_resumen.md) |
| TC-046-V01 | P1 | PASSED | 0.495 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-046/captura_o_resumen.md) |
| TC-046-V02 | P1 | PASSED | 0.520 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-046/captura_o_resumen.md) |
| TC-046-V03 | P1 | PASSED | 0.498 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-046/captura_o_resumen.md) |
| TC-047-V01 | P1 | PASSED | 0.537 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-047/captura_o_resumen.md) |
| TC-047-V02 | P1 | PASSED | 0.535 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-047/captura_o_resumen.md) |
| TC-047-V03 | P1 | PASSED | 0.482 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-047/captura_o_resumen.md) |
| TC-047-V04 | P1 | PASSED | 0.528 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-047/captura_o_resumen.md) |
| TC-047-V05 | P1 | PASSED | 0.514 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-047/captura_o_resumen.md) |
| TC-047-V06 | P1 | PASSED | 0.522 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-047/captura_o_resumen.md) |
| TC-048-V01 | P1 | PASSED | 0.653 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-048/captura_o_resumen.md) |
| TC-048-V02 | P1 | PASSED | 0.643 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-048/captura_o_resumen.md) |
| TC-048-V03 | P1 | PASSED | 0.614 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-048/captura_o_resumen.md) |
| TC-048-V04 | P1 | PASSED | 0.722 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-048/captura_o_resumen.md) |
| TC-048-V05 | P1 | PASSED | 0.688 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-048/captura_o_resumen.md) |
| TC-048-V06 | P1 | PASSED | 0.805 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-048/captura_o_resumen.md) |
| TC-048-V07 | P1 | PASSED | 0.766 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-048/captura_o_resumen.md) |
| TC-049-V01 | P1 | PASSED | 0.594 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-049/captura_o_resumen.md) |
| TC-050-V01 | P1 | PASSED | 0.601 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-050/captura_o_resumen.md) |
| TC-050-V02 | P1 | PASSED | 0.648 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-050/captura_o_resumen.md) |
| TC-050-V03 | P1 | PASSED | 0.636 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-050/captura_o_resumen.md) |
| TC-050-V04 | P1 | PASSED | 0.709 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-050/captura_o_resumen.md) |
| TC-050-V05 | P1 | PASSED | 0.682 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-050/captura_o_resumen.md) |
| TC-050-V06 | P1 | PASSED | 0.680 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-050/captura_o_resumen.md) |
| TC-050-V07 | P1 | PASSED | 1.343 | 0/1 | API, persistencia y trazas conformes tras corregir selector del arnés; intento original fallido preservado como incidencia de instrumentación. | [detalle](evidencias/TC-050/captura_o_resumen.md) |
| TC-051-V01 | P2 | BLOCKED | 691.479 | 0/— | Diagnóstico real completado en hardware disponible; ver percentiles y conciliación. TC-051 continúa BLOCKED por perfil. | [detalle](evidencias/TC-051/captura_o_resumen.md) |
| TC-052-V01 | P2 | PASSED | 0.471 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-052/captura_o_resumen.md) |
| TC-052-V02 | P2 | PASSED | 0.503 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-052/captura_o_resumen.md) |
| TC-052-V03 | P2 | PASSED | 0.492 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-052/captura_o_resumen.md) |
| TC-052-V04 | P2 | PASSED | 0.519 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-052/captura_o_resumen.md) |
| TC-053-V01 | P1 | PASSED | 0.400 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-053/captura_o_resumen.md) |
| TC-053-V02 | P1 | PASSED | 0.367 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-053/captura_o_resumen.md) |
| TC-053-V03 | P1 | PASSED | 0.470 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-053/captura_o_resumen.md) |
| TC-054-V01 | P2 | PASSED | 0.675 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-054/captura_o_resumen.md) |
| TC-055-V01 | P1 | PASSED | 0.545 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-055/captura_o_resumen.md) |
| TC-056-V01 | P1 | PASSED | 0.757 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-056/captura_o_resumen.md) |
| TC-056-V02 | P1 | PASSED | 0.589 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-056/captura_o_resumen.md) |
| TC-056-V03 | P1 | PASSED | 0.578 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-056/captura_o_resumen.md) |
| TC-057-V01 | P1 | PASSED | 0.608 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-057/captura_o_resumen.md) |
| TC-058-V01 | P2 | PASSED | 0.542 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-058/captura_o_resumen.md) |
| TC-058-V02 | P2 | PASSED | 0.572 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-058/captura_o_resumen.md) |
| TC-058-V03 | P2 | PASSED | 0.458 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-058/captura_o_resumen.md) |
| TC-059-V01 | P2 | PASSED | 1.124 | 1/1 | Campo stone_description y frontera literal conformes; intento inicial invalidado por incluir anotación de longitud en la clave JSON. | [detalle](evidencias/TC-059/captura_o_resumen.md) |
| TC-059-V02 | P2 | PASSED | 1.390 | 0/1 | Campo stone_description y frontera literal conformes; intento inicial invalidado por incluir anotación de longitud en la clave JSON. | [detalle](evidencias/TC-059/captura_o_resumen.md) |
| TC-059-V03 | P2 | PASSED | 1.035 | 0/1 | Campo stone_description y frontera literal conformes; intento inicial invalidado por incluir anotación de longitud en la clave JSON. | [detalle](evidencias/TC-059/captura_o_resumen.md) |
| TC-059-V04 | P2 | PASSED | 1.028 | 1/1 | Campo stone_description y frontera literal conformes; intento inicial invalidado por incluir anotación de longitud en la clave JSON. | [detalle](evidencias/TC-059/captura_o_resumen.md) |
| TC-060-V01 | P1 | PASSED | 0.505 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-060/captura_o_resumen.md) |
| TC-060-V02 | P1 | PASSED | 0.538 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-060/captura_o_resumen.md) |
| TC-060-V03 | P1 | PASSED | 0.508 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-060/captura_o_resumen.md) |
| TC-060-V04 | P1 | PASSED | 0.467 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-060/captura_o_resumen.md) |
| TC-061-V01 | P2 | PASSED | 0.501 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-061/captura_o_resumen.md) |
| TC-061-V02 | P2 | PASSED | 0.578 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-061/captura_o_resumen.md) |
| TC-061-V03 | P2 | PASSED | 0.584 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-061/captura_o_resumen.md) |
| TC-061-V04 | P2 | PASSED | 0.555 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-061/captura_o_resumen.md) |
| TC-061-V05 | P2 | PASSED | 0.479 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-061/captura_o_resumen.md) |
| TC-061-V06 | P2 | PASSED | 0.469 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-061/captura_o_resumen.md) |
| TC-061-V07 | P2 | PASSED | 0.500 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-061/captura_o_resumen.md) |
| TC-062-V01 | P1 | PASSED | 0.596 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-062/captura_o_resumen.md) |
| TC-062-V02 | P1 | PASSED | 0.562 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-062/captura_o_resumen.md) |
| TC-062-V03 | P1 | PASSED | 0.593 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-062/captura_o_resumen.md) |
| TC-062-V04 | P1 | PASSED | 0.873 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-062/captura_o_resumen.md) |
| TC-063-V01 | P1 | PASSED | 0.672 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-063/captura_o_resumen.md) |
| TC-063-V02 | P1 | PASSED | 0.753 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-063/captura_o_resumen.md) |
| TC-063-V03 | P1 | PASSED | 0.605 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-063/captura_o_resumen.md) |
| TC-063-V04 | P1 | PASSED | 0.742 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-063/captura_o_resumen.md) |
| TC-063-V05 | P1 | PASSED | 1.224 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-063/captura_o_resumen.md) |
| TC-063-V06 | P1 | PASSED | 0.944 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-063/captura_o_resumen.md) |
| TC-063-V07 | P1 | PASSED | 0.581 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-063/captura_o_resumen.md) |
| TC-063-V08 | P1 | PASSED | 0.648 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-063/captura_o_resumen.md) |
| TC-064-V01 | P2 | PASSED | 0.478 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-064/captura_o_resumen.md) |
| TC-064-V02 | P2 | PASSED | 0.463 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-064/captura_o_resumen.md) |
| TC-064-V03 | P2 | PASSED | 0.502 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-064/captura_o_resumen.md) |
| TC-065-V01 | P2 | PASSED | 0.683 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-065/captura_o_resumen.md) |
| TC-065-V02 | P2 | PASSED | 0.553 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-065/captura_o_resumen.md) |
| TC-065-V03 | P2 | PASSED | 0.574 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-065/captura_o_resumen.md) |
| TC-065-V04 | P2 | PASSED | 0.801 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-065/captura_o_resumen.md) |
| TC-066-V01 | P2 | PASSED | 0.621 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-066/captura_o_resumen.md) |
| TC-066-V02 | P2 | PASSED | 0.525 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-066/captura_o_resumen.md) |
| TC-066-V03 | P2 | PASSED | 0.523 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-066/captura_o_resumen.md) |
| TC-066-V04 | P2 | PASSED | 0.508 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-066/captura_o_resumen.md) |
| TC-066-V05 | P2 | PASSED | 0.547 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-066/captura_o_resumen.md) |
| TC-066-V06 | P2 | PASSED | 0.627 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-066/captura_o_resumen.md) |
| TC-067-V01 | P2 | PASSED | 0.768 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V02 | P2 | PASSED | 1.013 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V03 | P2 | PASSED | 1.067 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V04 | P2 | PASSED | 0.744 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V05 | P2 | PASSED | 0.790 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V06 | P2 | PASSED | 0.918 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V07 | P2 | PASSED | 0.547 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V08 | P2 | PASSED | 0.573 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V09 | P2 | PASSED | 0.530 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V10 | P2 | PASSED | 0.504 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-067-V11 | P2 | PASSED | 0.761 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-067/captura_o_resumen.md) |
| TC-068-V01 | P1 | PASSED | 0.575 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-068/captura_o_resumen.md) |
| TC-068-V02 | P1 | PASSED | 0.627 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-068/captura_o_resumen.md) |
| TC-068-V03 | P1 | PASSED | 0.598 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-068/captura_o_resumen.md) |
| TC-068-V04 | P1 | PASSED | 0.655 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-068/captura_o_resumen.md) |
| TC-068-V05 | P1 | PASSED | 0.598 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-068/captura_o_resumen.md) |
| TC-068-V06 | P1 | PASSED | 0.730 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-068/captura_o_resumen.md) |
| TC-068-V07 | P1 | PASSED | 0.688 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-068/captura_o_resumen.md) |
| TC-068-V08 | P1 | PASSED | 0.752 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-068/captura_o_resumen.md) |
| TC-069-V01 | P1 | PASSED | 0.634 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V02 | P1 | PASSED | 0.810 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V03 | P1 | PASSED | 0.895 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V04 | P1 | PASSED | 0.481 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V05 | P1 | PASSED | 0.499 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V06 | P1 | PASSED | 0.558 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V07 | P1 | PASSED | 0.503 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V08 | P1 | PASSED | 0.537 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V09 | P1 | PASSED | 0.486 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V10 | P1 | PASSED | 0.536 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V11 | P1 | PASSED | 0.525 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V12 | P1 | PASSED | 0.496 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V13 | P1 | PASSED | 0.478 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V14 | P1 | PASSED | 0.511 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V15 | P1 | PASSED | 0.510 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V16 | P1 | PASSED | 0.500 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V17 | P1 | PASSED | 0.471 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V18 | P1 | PASSED | 0.538 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V19 | P1 | PASSED | 0.475 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V20 | P1 | PASSED | 0.496 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V21 | P1 | PASSED | 0.524 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V22 | P1 | PASSED | 0.544 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V23 | P1 | PASSED | 0.599 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-069-V24 | P1 | PASSED | 0.686 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-069/captura_o_resumen.md) |
| TC-070-V01 | P1 | PASSED | 0.680 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-070/captura_o_resumen.md) |
| TC-070-V02 | P1 | PASSED | 0.559 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-070/captura_o_resumen.md) |
| TC-070-V03 | P1 | PASSED | 0.506 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-070/captura_o_resumen.md) |
| TC-070-V04 | P1 | PASSED | 0.501 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-070/captura_o_resumen.md) |
| TC-070-V05 | P1 | PASSED | 0.509 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-070/captura_o_resumen.md) |
| TC-070-V06 | P1 | PASSED | 0.523 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-070/captura_o_resumen.md) |
| TC-071-V01 | P1 | PASSED | 0.489 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V02 | P1 | PASSED | 0.489 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V03 | P1 | PASSED | 0.502 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V04 | P1 | PASSED | 0.552 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V05 | P1 | PASSED | 0.545 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V06 | P1 | PASSED | 0.482 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V07 | P1 | PASSED | 0.502 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V08 | P1 | PASSED | 0.515 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V09 | P1 | PASSED | 0.527 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V10 | P1 | PASSED | 0.518 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V11 | P1 | PASSED | 0.538 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V12 | P1 | PASSED | 0.462 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V13 | P1 | PASSED | 0.474 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V14 | P1 | PASSED | 0.484 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V15 | P1 | PASSED | 0.502 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V16 | P1 | PASSED | 0.478 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V17 | P1 | PASSED | 0.495 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V18 | P1 | PASSED | 0.637 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V19 | P1 | PASSED | 0.777 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V20 | P1 | PASSED | 0.559 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V21 | P1 | PASSED | 0.599 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V22 | P1 | PASSED | 0.581 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V23 | P1 | PASSED | 0.506 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V24 | P1 | PASSED | 0.653 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V25 | P1 | PASSED | 0.549 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V26 | P1 | PASSED | 0.537 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V27 | P1 | PASSED | 0.545 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V28 | P1 | PASSED | 0.569 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V29 | P1 | PASSED | 0.511 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V30 | P1 | PASSED | 0.572 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V31 | P1 | PASSED | 0.603 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V32 | P1 | PASSED | 0.547 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V33 | P1 | PASSED | 0.554 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V34 | P1 | PASSED | 0.575 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V35 | P1 | PASSED | 0.605 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V36 | P1 | PASSED | 0.539 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V37 | P1 | PASSED | 0.556 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V38 | P1 | PASSED | 0.690 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V39 | P1 | PASSED | 0.604 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V40 | P1 | PASSED | 0.605 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V41 | P1 | PASSED | 0.662 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V42 | P1 | PASSED | 0.617 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V43 | P1 | PASSED | 0.562 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V44 | P1 | PASSED | 0.514 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V45 | P1 | PASSED | 0.662 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V46 | P1 | PASSED | 0.544 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V47 | P1 | PASSED | 0.605 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V48 | P1 | PASSED | 0.551 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V49 | P1 | PASSED | 0.618 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V50 | P1 | PASSED | 0.593 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V51 | P1 | PASSED | 0.611 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V52 | P1 | PASSED | 0.647 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V53 | P1 | PASSED | 0.551 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V54 | P1 | PASSED | 0.798 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V55 | P1 | PASSED | 1.456 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V56 | P1 | PASSED | 1.209 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V57 | P1 | PASSED | 1.181 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V58 | P1 | PASSED | 1.444 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V59 | P1 | PASSED | 1.007 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V60 | P1 | PASSED | 2.055 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V61 | P1 | PASSED | 1.601 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V62 | P1 | PASSED | 1.373 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V63 | P1 | PASSED | 0.786 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V64 | P1 | PASSED | 0.900 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V65 | P1 | PASSED | 0.765 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V66 | P1 | PASSED | 0.619 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V67 | P1 | PASSED | 0.622 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V68 | P1 | PASSED | 0.696 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V69 | P1 | PASSED | 1.003 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V70 | P1 | PASSED | 1.305 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V71 | P1 | PASSED | 0.970 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V72 | P1 | PASSED | 0.921 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V73 | P1 | PASSED | 0.789 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V74 | P1 | PASSED | 2.740 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V75 | P1 | PASSED | 1.850 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V76 | P1 | PASSED | 1.298 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V77 | P1 | PASSED | 0.917 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-071-V78 | P1 | PASSED | 1.098 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-071/captura_o_resumen.md) |
| TC-072-V01 | P1 | PASSED | 0.848 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V02 | P1 | PASSED | 0.749 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V03 | P1 | PASSED | 0.865 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V04 | P1 | PASSED | 0.736 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V05 | P1 | PASSED | 1.193 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V06 | P1 | PASSED | 1.088 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V07 | P1 | PASSED | 0.679 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V08 | P1 | PASSED | 0.515 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V09 | P1 | PASSED | 0.528 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V10 | P1 | PASSED | 0.889 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V11 | P1 | PASSED | 0.570 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V12 | P1 | PASSED | 0.610 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-072-V13 | P1 | PASSED | 0.645 | 0/1 | API/SQLite y UI conformes: texto <b>diamante</b> literal, sin nodo b interpretado; captura y DOM registrados. | [detalle](evidencias/TC-072/captura_o_resumen.md) |
| TC-073-V01 | P2 | PASSED | 0.458 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V02 | P2 | PASSED | 0.468 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V03 | P2 | PASSED | 0.448 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V04 | P2 | PASSED | 0.424 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V05 | P2 | PASSED | 0.380 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V06 | P2 | PASSED | 0.444 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V07 | P2 | PASSED | 0.503 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V08 | P2 | PASSED | 0.706 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V09 | P2 | PASSED | 0.986 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V10 | P2 | PASSED | 0.564 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V11 | P2 | PASSED | 0.613 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V12 | P2 | PASSED | 0.605 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V13 | P2 | PASSED | 0.564 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V14 | P2 | PASSED | 0.452 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V15 | P2 | PASSED | 0.450 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V16 | P2 | PASSED | 0.453 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V17 | P2 | PASSED | 0.541 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V18 | P2 | PASSED | 0.447 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V19 | P2 | PASSED | 0.433 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V20 | P2 | PASSED | 0.550 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V21 | P2 | PASSED | 0.546 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V22 | P2 | PASSED | 0.440 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V23 | P2 | PASSED | 0.469 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V24 | P2 | PASSED | 0.655 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V25 | P2 | PASSED | 0.673 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V26 | P2 | PASSED | 0.442 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V27 | P2 | PASSED | 0.522 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V28 | P2 | PASSED | 0.431 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V29 | P2 | PASSED | 0.508 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V30 | P2 | PASSED | 0.468 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V31 | P2 | PASSED | 0.413 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V32 | P2 | PASSED | 0.440 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V33 | P2 | PASSED | 0.465 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V34 | P2 | PASSED | 0.541 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V35 | P2 | PASSED | 0.439 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V36 | P2 | PASSED | 0.441 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V37 | P2 | PASSED | 0.448 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V38 | P2 | PASSED | 0.410 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V39 | P2 | PASSED | 0.549 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V40 | P2 | PASSED | 0.428 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V41 | P2 | PASSED | 0.427 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V42 | P2 | PASSED | 0.490 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V43 | P2 | PASSED | 0.467 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V44 | P2 | PASSED | 0.451 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V45 | P2 | PASSED | 0.400 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V46 | P2 | PASSED | 0.422 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V47 | P2 | PASSED | 0.449 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V48 | P2 | PASSED | 0.401 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V49 | P2 | PASSED | 0.390 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V50 | P2 | PASSED | 0.395 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V51 | P2 | PASSED | 0.437 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-073-V52 | P2 | PASSED | 0.398 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-073/captura_o_resumen.md) |
| TC-074-V01 | P1 | PASSED | 0.626 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V02 | P1 | PASSED | 0.606 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V03 | P1 | PASSED | 0.621 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V04 | P1 | PASSED | 0.601 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V05 | P1 | PASSED | 0.550 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V06 | P1 | PASSED | 1.063 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V07 | P1 | PASSED | 0.641 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V08 | P1 | PASSED | 0.556 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V09 | P1 | PASSED | 0.710 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V10 | P1 | PASSED | 0.622 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V11 | P1 | PASSED | 0.743 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-074-V12 | P1 | PASSED | 0.589 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-074/captura_o_resumen.md) |
| TC-075-V01 | P1 | PASSED | 0.607 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V02 | P1 | PASSED | 0.547 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V03 | P1 | PASSED | 0.465 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V04 | P1 | PASSED | 0.750 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V05 | P1 | PASSED | 0.971 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V06 | P1 | PASSED | 0.719 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V07 | P1 | PASSED | 0.882 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V08 | P1 | PASSED | 0.527 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V09 | P1 | PASSED | 0.556 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V10 | P1 | PASSED | 0.550 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V11 | P1 | PASSED | 0.586 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V12 | P1 | PASSED | 0.559 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V13 | P1 | PASSED | 0.722 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V14 | P1 | PASSED | 0.713 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V15 | P1 | PASSED | 0.816 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V16 | P1 | PASSED | 1.031 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V17 | P1 | PASSED | 0.821 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V18 | P1 | PASSED | 0.524 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V19 | P1 | PASSED | 0.661 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V20 | P1 | PASSED | 0.747 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V21 | P1 | PASSED | 0.518 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V22 | P1 | PASSED | 0.629 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V23 | P1 | PASSED | 0.691 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-075-V24 | P1 | PASSED | 0.764 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-075/captura_o_resumen.md) |
| TC-076-V01 | P2 | PASSED | 0.607 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-076/captura_o_resumen.md) |
| TC-076-V02 | P2 | PASSED | 0.757 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-076/captura_o_resumen.md) |
| TC-076-V03 | P2 | PASSED | 0.619 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-076/captura_o_resumen.md) |
| TC-076-V04 | P2 | PASSED | 0.608 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-076/captura_o_resumen.md) |
| TC-076-V05 | P2 | PASSED | 0.692 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-076/captura_o_resumen.md) |
| TC-076-V06 | P2 | PASSED | 0.491 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-076/captura_o_resumen.md) |
| TC-076-V07 | P2 | PASSED | 0.508 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-076/captura_o_resumen.md) |
| TC-077-V01 | P1 | PASSED | 1.009 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-077/captura_o_resumen.md) |
| TC-077-V02 | P1 | PASSED | 0.805 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-077/captura_o_resumen.md) |
| TC-077-V03 | P1 | PASSED | 1.118 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-077/captura_o_resumen.md) |
| TC-077-V04 | P1 | PASSED | 0.611 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-077/captura_o_resumen.md) |
| TC-078-V01 | P1 | PASSED | 0.957 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-078/captura_o_resumen.md) |
| TC-078-V02 | P1 | PASSED | 0.805 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-078/captura_o_resumen.md) |
| TC-078-V03 | P1 | PASSED | 0.663 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-078/captura_o_resumen.md) |
| TC-078-V04 | P1 | PASSED | 0.583 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-078/captura_o_resumen.md) |
| TC-078-V05 | P1 | PASSED | 0.903 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-078/captura_o_resumen.md) |
| TC-078-V06 | P1 | PASSED | 1.069 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-078/captura_o_resumen.md) |
| TC-078-V07 | P1 | PASSED | 1.072 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-078/captura_o_resumen.md) |
| TC-078-V08 | P1 | PASSED | 1.199 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-078/captura_o_resumen.md) |
| TC-079-V01 | P1 | PASSED | 0.586 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V02 | P1 | PASSED | 0.555 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V03 | P1 | PASSED | 0.617 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V04 | P1 | PASSED | 0.506 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V05 | P1 | PASSED | 0.566 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V06 | P1 | PASSED | 0.507 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V07 | P1 | PASSED | 0.567 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V08 | P1 | PASSED | 0.599 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V09 | P1 | PASSED | 0.761 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V10 | P1 | PASSED | 0.789 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V11 | P1 | PASSED | 0.720 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V12 | P1 | PASSED | 0.824 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V13 | P1 | PASSED | 0.524 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V14 | P1 | PASSED | 0.576 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-079-V15 | P1 | PASSED | 0.495 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-079/captura_o_resumen.md) |
| TC-080-V01 | P1 | PASSED | 0.590 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-080/captura_o_resumen.md) |
| TC-080-V02 | P1 | PASSED | 0.569 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-080/captura_o_resumen.md) |
| TC-080-V03 | P1 | PASSED | 0.569 | 1/1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | [detalle](evidencias/TC-080/captura_o_resumen.md) |

## Pendientes, riesgo residual y siguiente revisión

1. Ejecutar TC-051 en **4 vCPU, 8 GB y SSD verificable**, manteniendo dataset/calentamiento/ventana/mezcla/umbrales. El resultado en hardware distinto no se traslada automáticamente al perfil contratado. Sin esta evidencia no se cumple la salida de 08; no hay excepción de riesgo aceptada implícitamente.
2. Los ocho charters de 09 no se ejecutaron como sesiones SBTM completas de 60 min; los recorridos dirigidos cubren partes de sus caminos, no sus timeboxes. Mantener sus hipótesis restantes pendientes y acordar su ejecución posterior. No se atribuyen 8 horas de exploración ficticias.
3. No se evalúan producción, pagos/certificaciones reales, autenticación productiva, exportación consistente bajo escritura ni una matriz completa de navegadores/accesibilidad. Riesgos de dinero/exclusividad tienen evidencia favorable en este build, pero no se rebajan automáticamente las probabilidades ordinales de 08.
4. Revisar este reporte y las evidencias reales con el usuario. **No se generó presentación PowerPoint**. Los servidores de prueba se detienen y las bases aisladas se preservan; no se borran documentos ni datos anteriores.

[Resultados estructurados](resultados_variantes.json) · [Matriz CSV](matriz_resultados.csv) · [Manifest y hashes de evidencias](manifest_cierre.json).
