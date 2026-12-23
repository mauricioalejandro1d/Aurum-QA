# TC-035 · Frontera de devolución íntegra

RBT P1 · Estado PASSED · Fuente: 05:437 U05-S2; V01..V03.

Trazabilidad: HU-05; RF-05/10/11/12; RNF-02..06; DT-03..11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-035-V01 | PASSED | Then de 05:437 U05-S2; V01..V03; Examples {"importe":"599.99","http":"422","resultado":"REFUND_AMOUNT_MISMATCH","devoluciones":"0","estado":"RESERVADA"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.586 | [TC-035-V01.json](TC-035-V01.json) |
| TC-035-V02 | PASSED | Then de 05:437 U05-S2; V01..V03; Examples {"importe":"600.00","http":"201","resultado":"DEVUELTA","devoluciones":"1","estado":"DISPONIBLE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.557 | [TC-035-V02.json](TC-035-V02.json) |
| TC-035-V03 | PASSED | Then de 05:437 U05-S2; V01..V03; Examples {"importe":"600.01","http":"422","resultado":"REFUND_AMOUNT_MISMATCH","devoluciones":"0","estado":"RESERVADA"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.576 | [TC-035-V03.json](TC-035-V03.json) |




