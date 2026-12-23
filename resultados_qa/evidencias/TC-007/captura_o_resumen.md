# TC-007 · Fronteras de tarifa

RBT P1 · Estado PASSED · Fuente: 05:112 U02-S2; V01..V04.

Trazabilidad: HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 4/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-007-V01 | PASSED | Then de 05:112 U02-S2; V01..V04; Examples {"tarifa":"0.00","http":"422","resultado":"VALIDATION_ERROR","versiones":"0"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.583 | [TC-007-V01.json](TC-007-V01.json) |
| TC-007-V02 | PASSED | Then de 05:112 U02-S2; V01..V04; Examples {"tarifa":"0.01","http":"201","resultado":"version 1","versiones":"1"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.605 | [TC-007-V02.json](TC-007-V02.json) |
| TC-007-V03 | PASSED | Then de 05:112 U02-S2; V01..V04; Examples {"tarifa":"99999.99","http":"201","resultado":"version 1","versiones":"1"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.594 | [TC-007-V03.json](TC-007-V03.json) |
| TC-007-V04 | PASSED | Then de 05:112 U02-S2; V01..V04; Examples {"tarifa":"100000.00","http":"422","resultado":"VALIDATION_ERROR","versiones":"0"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.552 | [TC-007-V04.json](TC-007-V04.json) |




