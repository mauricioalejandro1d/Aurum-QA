# TC-053 · Frontera de precio positivo después de HALF_UP

RBT P1 · Estado PASSED · Fuente: 06:128 A02-S1; V01..V03.

Trazabilidad: HU-02; RF-04; RNF-01/06; DT-02. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-053-V01 | PASSED | Then de 06:128 A02-S1; V01..V03; Examples {"peso":"0.004","http":"422","resultado":"PRICE_NOT_POSITIVE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.400 | [TC-053-V01.json](TC-053-V01.json), [TC-053-V01-SQL-complemento.json](TC-053-V01-SQL-complemento.json) |
| TC-053-V02 | PASSED | Then de 06:128 A02-S1; V01..V03; Examples {"peso":"0.005","http":"200","resultado":"price 0.01"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.367 | [TC-053-V02.json](TC-053-V02.json), [TC-053-V02-SQL-complemento.json](TC-053-V02-SQL-complemento.json) |
| TC-053-V03 | PASSED | Then de 06:128 A02-S1; V01..V03; Examples {"peso":"0.006","http":"200","resultado":"price 0.01"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.470 | [TC-053-V03.json](TC-053-V03.json), [TC-053-V03-SQL-complemento.json](TC-053-V03-SQL-complemento.json) |




