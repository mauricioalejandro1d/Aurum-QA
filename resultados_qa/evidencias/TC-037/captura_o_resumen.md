# TC-037 · Rechazo por ciclo de vida

RBT P1 · Estado PASSED · Fuente: 05:456 U05-S4; V01..V03.

Trazabilidad: HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-037-V01 | PASSED | Then de 05:456 U05-S4; V01..V03; Examples {"condicion":"ACTIVA aún no vencida","codigo":"REFUND_NOT_DUE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.632 | [TC-037-V01.json](TC-037-V01.json) |
| TC-037-V02 | PASSED | Then de 05:456 U05-S4; V01..V03; Examples {"condicion":"LIQUIDADA","codigo":"REFUND_NOT_DUE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.661 | [TC-037-V02.json](TC-037-V02.json) |
| TC-037-V03 | PASSED | Then de 05:456 U05-S4; V01..V03; Examples {"condicion":"DEVUELTA","codigo":"REFUND_ALREADY_CONFIRMED"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.773 | [TC-037-V03.json](TC-037-V03.json) |




