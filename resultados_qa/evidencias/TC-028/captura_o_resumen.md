# TC-028 · Pago exacto de liquidación

RBT P1 · Estado PASSED · Fuente: 05:350 U04B-S3; V01..V03.

Trazabilidad: HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-028-V01 | PASSED | Then de 05:350 U04B-S3; V01..V03; Examples {"pago":"974.99","http":"422","resultado":"PAYMENT_AMOUNT_MISMATCH","pagos":"0","estado":"RESERVADA"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.663 | [TC-028-V01.json](TC-028-V01.json) |
| TC-028-V02 | PASSED | Then de 05:350 U04B-S3; V01..V03; Examples {"pago":"975.00","http":"201","resultado":"balance 0.00","pagos":"1","estado":"VENDIDA"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.795 | [TC-028-V02.json](TC-028-V02.json) |
| TC-028-V03 | PASSED | Then de 05:350 U04B-S3; V01..V03; Examples {"pago":"975.01","http":"422","resultado":"PAYMENT_AMOUNT_MISMATCH","pagos":"0","estado":"RESERVADA"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.574 | [TC-028-V03.json](TC-028-V03.json) |




