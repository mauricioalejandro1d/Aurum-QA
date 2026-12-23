# TC-022 · Frontera de pago completo

RBT P1 · Estado PASSED · Fuente: 05:276 U04A-S2; V01..V03.

Trazabilidad: HU-04A; RF-04/05/07/09/12; RNF-01..06; DT-02..10. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-022-V01 | PASSED | Then de 05:276 U04A-S2; V01..V03; Examples {"importe":"1499.99","http":"422","resultado":"PAYMENT_AMOUNT_MISMATCH","ventas":"0","pagos":"0","estado":"DISPONIBLE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.668 | [TC-022-V01.json](TC-022-V01.json) |
| TC-022-V02 | PASSED | Then de 05:276 U04A-S2; V01..V03; Examples {"importe":"1500.00","http":"201","resultado":"venta confirmada","ventas":"1","pagos":"1","estado":"VENDIDA"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.798 | [TC-022-V02.json](TC-022-V02.json) |
| TC-022-V03 | PASSED | Then de 05:276 U04A-S2; V01..V03; Examples {"importe":"1500.01","http":"422","resultado":"PAYMENT_AMOUNT_MISMATCH","ventas":"0","pagos":"0","estado":"DISPONIBLE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.691 | [TC-022-V03.json](TC-022-V03.json) |




