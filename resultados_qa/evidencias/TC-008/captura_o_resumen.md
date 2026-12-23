# TC-008 · HALF_UP del componente metal

RBT P1 · Estado PASSED · Fuente: 05:124 U02-S3; V01..V03.

Trazabilidad: HU-02; RF-03/04/12; RNF-01/02/03/04/05/06; DT-01/02/05/06/07/09. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-008-V01 | PASSED | Then de 05:124 U02-S3; V01..V03; Examples {"peso":"1.004","precio":"1.00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.401 | [TC-008-V01.json](TC-008-V01.json), [TC-008-V01-SQL-complemento.json](TC-008-V01-SQL-complemento.json) |
| TC-008-V02 | PASSED | Then de 05:124 U02-S3; V01..V03; Examples {"peso":"1.005","precio":"1.01"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.416 | [TC-008-V02.json](TC-008-V02.json), [TC-008-V02-SQL-complemento.json](TC-008-V02-SQL-complemento.json) |
| TC-008-V03 | PASSED | Then de 05:124 U02-S3; V01..V03; Examples {"peso":"1.006","precio":"1.01"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.437 | [TC-008-V03.json](TC-008-V03.json), [TC-008-V03-SQL-complemento.json](TC-008-V03-SQL-complemento.json) |




