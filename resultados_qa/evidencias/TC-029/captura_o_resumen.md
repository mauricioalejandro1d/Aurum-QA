# TC-029 · Titular, vencimiento y ausencia de tarifa

RBT P1 · Estado PASSED · Fuente: 05:362 U04B-S4; V01..V04.

Trazabilidad: HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 4/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-029-V01 | PASSED | Then de 05:362 U04B-S4; V01..V04; Examples {"condicion":"vigente y protegida","cliente":"C2","codigo":"CUSTOMER_MISMATCH"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.567 | [TC-029-V01.json](TC-029-V01.json) |
| TC-029-V02 | PASSED | Then de 05:362 U04B-S4; V01..V04; Examples {"condicion":"vigente sin protección y sin tarifa de hoy","cliente":"C1","codigo":"RATE_MISSING"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.605 | [TC-029-V02.json](TC-029-V02.json) |
| TC-029-V03 | PASSED | Then de 05:362 U04B-S4; V01..V04; Examples {"condicion":"vencida sin tarifa de hoy","cliente":"C1","codigo":"RESERVATION_EXPIRED"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.583 | [TC-029-V03.json](TC-029-V03.json) |
| TC-029-V04 | PASSED | Then de 05:362 U04B-S4; V01..V04; Examples {"condicion":"ya liquidada","cliente":"C1","codigo":"RESERVATION_NOT_ACTIVE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.614 | [TC-029-V04.json](TC-029-V04.json) |




