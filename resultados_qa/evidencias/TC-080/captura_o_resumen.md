# TC-080 · Duplicidad global de referencia fuera de refund

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V03.

Trazabilidad: HU-03/04A/04B; RF-06/09/12; RNF-02/03/05; DT-07/08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-080-V01 | PASSED | 409 DUPLICATE_PAYMENT_REFERENCE; 0 movimientos adicionales | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.590 | [TC-080-V01.json](TC-080-V01.json) |
| TC-080-V02 | PASSED | 409 DUPLICATE_PAYMENT_REFERENCE; 0 movimientos adicionales | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.569 | [TC-080-V02.json](TC-080-V02.json) |
| TC-080-V03 | PASSED | 409 DUPLICATE_PAYMENT_REFERENCE; 0 movimientos adicionales | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.569 | [TC-080-V03.json](TC-080-V03.json) |




