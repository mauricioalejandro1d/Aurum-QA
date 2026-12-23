# TC-068 · Importe y precio esperado: esquema frente a negocio

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V08.

Trazabilidad: HU-03/04A/04B/05; RF-04/06/08/09/11; RNF-01/06; DT-01/02/08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 8/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-068-V01 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.575 | [TC-068-V01.json](TC-068-V01.json) |
| TC-068-V02 | PASSED | 201 con Tiny, pago/precio 0.01 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.627 | [TC-068-V02.json](TC-068-V02.json) |
| TC-068-V03 | PASSED | 422 PAYMENT_AMOUNT_MISMATCH en F | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.598 | [TC-068-V03.json](TC-068-V03.json) |
| TC-068-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.655 | [TC-068-V04.json](TC-068-V04.json) |
| TC-068-V05 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.598 | [TC-068-V05.json](TC-068-V05.json) |
| TC-068-V06 | PASSED | 201 con Tiny, pago/precio 0.01 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.730 | [TC-068-V06.json](TC-068-V06.json) |
| TC-068-V07 | PASSED | 409 PRICE_CHANGED en F; current_price 1500.00 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.688 | [TC-068-V07.json](TC-068-V07.json) |
| TC-068-V08 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.752 | [TC-068-V08.json](TC-068-V08.json) |




