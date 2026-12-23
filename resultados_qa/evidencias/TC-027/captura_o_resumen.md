# TC-027 · Subida, igualdad y bajada después de protección

RBT P1 · Estado PASSED · Fuente: 05:333 U04B-S2; V01..V05.

Trazabilidad: HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 5/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-027-V01 | PASSED | Then de 05:333 U04B-S2; V01..V05; Examples {"tarifa":"180.00","recalculado":"1400.00","final":"1500.00","saldo":"975.00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.397 | [TC-027-V01.json](TC-027-V01.json), [TC-027-V01-SQL-complemento.json](TC-027-V01-SQL-complemento.json) |
| TC-027-V02 | PASSED | Then de 05:333 U04B-S2; V01..V05; Examples {"tarifa":"199.99","recalculado":"1499.95","final":"1500.00","saldo":"975.00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.443 | [TC-027-V02.json](TC-027-V02.json), [TC-027-V02-SQL-complemento.json](TC-027-V02-SQL-complemento.json) |
| TC-027-V03 | PASSED | Then de 05:333 U04B-S2; V01..V05; Examples {"tarifa":"200.00","recalculado":"1500.00","final":"1500.00","saldo":"975.00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.469 | [TC-027-V03.json](TC-027-V03.json), [TC-027-V03-SQL-complemento.json](TC-027-V03-SQL-complemento.json) |
| TC-027-V04 | PASSED | Then de 05:333 U04B-S2; V01..V05; Examples {"tarifa":"200.01","recalculado":"1500.05","final":"1500.05","saldo":"975.05"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.447 | [TC-027-V04.json](TC-027-V04.json), [TC-027-V04-SQL-complemento.json](TC-027-V04-SQL-complemento.json) |
| TC-027-V05 | PASSED | Then de 05:333 U04B-S2; V01..V05; Examples {"tarifa":"250.00","recalculado":"1750.00","final":"1750.00","saldo":"1225.00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.467 | [TC-027-V05.json](TC-027-V05.json), [TC-027-V05-SQL-complemento.json](TC-027-V05-SQL-complemento.json) |




