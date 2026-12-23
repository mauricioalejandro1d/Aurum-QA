# TC-051 · Objetivo de respuesta bajo carga de referencia

RBT P2 · Estado BLOCKED · Fuente: 05:597 T-10; V01..V01.

Trazabilidad: Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 0/0/1/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-051-V01 | BLOCKED | Then de 05:597 T-10; V01..V01 | Diagnóstico real completado en hardware disponible; ver percentiles y conciliación. TC-051 continúa BLOCKED por perfil. | 691.479 | [metricas_diagnosticas.json](metricas_diagnosticas.json) |




