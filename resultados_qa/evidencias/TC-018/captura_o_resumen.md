# TC-018 · Vencimiento por mes calendario

RBT P1 · Estado PASSED · Fuente: 05:233 U03-S7; V01..V03.

Trazabilidad: HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-018-V01 | PASSED | Then de 05:233 U03-S7; V01..V03; Examples {"origen":"2026-12-21T10:00:00.000-05:00","destino":"2027-01-21T10:00:00.000-05:00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.610 | [TC-018-V01.json](TC-018-V01.json) |
| TC-018-V02 | PASSED | Then de 05:233 U03-S7; V01..V03; Examples {"origen":"2027-01-31T10:00:00.000-05:00","destino":"2027-02-28T10:00:00.000-05:00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.800 | [TC-018-V02.json](TC-018-V02.json) |
| TC-018-V03 | PASSED | Then de 05:233 U03-S7; V01..V03; Examples {"origen":"2028-01-31T10:00:00.000-05:00","destino":"2028-02-29T10:00:00.000-05:00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.342 | [TC-018-V03.json](TC-018-V03.json) |




