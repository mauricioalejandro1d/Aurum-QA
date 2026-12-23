# TC-002 · Fronteras de peso y escala

RBT P2 · Estado PASSED · Fuente: 05:47 U01-S2; V01..V06.

Trazabilidad: HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 6/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-002-V01 | PASSED | Then de 05:47 U01-S2; V01..V06; Examples {"peso":"-0.001","http":"422","resultado":"VALIDATION_ERROR","piezas":"0"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.055 | [TC-002-V01.json](TC-002-V01.json) |
| TC-002-V02 | PASSED | Then de 05:47 U01-S2; V01..V06; Examples {"peso":"0.000","http":"422","resultado":"VALIDATION_ERROR","piezas":"0"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.873 | [TC-002-V02.json](TC-002-V02.json) |
| TC-002-V03 | PASSED | Then de 05:47 U01-S2; V01..V06; Examples {"peso":"0.001","http":"201","resultado":"DISPONIBLE","piezas":"1"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.827 | [TC-002-V03.json](TC-002-V03.json) |
| TC-002-V04 | PASSED | Then de 05:47 U01-S2; V01..V06; Examples {"peso":"999.999","http":"201","resultado":"DISPONIBLE","piezas":"1"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.396 | [TC-002-V04.json](TC-002-V04.json) |
| TC-002-V05 | PASSED | Then de 05:47 U01-S2; V01..V06; Examples {"peso":"1000.000","http":"422","resultado":"VALIDATION_ERROR","piezas":"0"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.298 | [TC-002-V05.json](TC-002-V05.json) |
| TC-002-V06 | PASSED | Then de 05:47 U01-S2; V01..V06; Examples {"peso":"1.0001","http":"422","resultado":"VALIDATION_ERROR","piezas":"0"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.070 | [TC-002-V06.json](TC-002-V06.json) |




