# TC-013 · Datos de cliente inválidos

RBT P2 · Estado PASSED · Fuente: 05:180 U03-S2; V01..V05.

Trazabilidad: HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 5/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-013-V01 | PASSED | Then de 05:180 U03-S2; V01..V05; Examples {"alteracion":"name vacío","campo":"name"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.585 | [TC-013-V01.json](TC-013-V01.json) |
| TC-013-V02 | PASSED | Then de 05:180 U03-S2; V01..V05; Examples {"alteracion":"document QA","campo":"document"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.487 | [TC-013-V02.json](TC-013-V02.json) |
| TC-013-V03 | PASSED | Then de 05:180 U03-S2; V01..V05; Examples {"alteracion":"phone 12345","campo":"phone"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.501 | [TC-013-V03.json](TC-013-V03.json) |
| TC-013-V04 | PASSED | Then de 05:180 U03-S2; V01..V05; Examples {"alteracion":"email [EMAIL_OMITIDO]","campo":"email"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.519 | [TC-013-V04.json](TC-013-V04.json) |
| TC-013-V05 | PASSED | Then de 05:180 U03-S2; V01..V05; Examples {"alteracion":"omitir document","campo":"document"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.462 | [TC-013-V05.json](TC-013-V05.json) |




