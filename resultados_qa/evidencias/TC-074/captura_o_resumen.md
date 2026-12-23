# TC-074 · Precedencia entre errores simultáneos

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V12.

Trazabilidad: HU-03/04A/04B/05; RF-05..11; RNF-04/06; DT-07. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 12/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-074-V01 | PASSED | 413 PAYLOAD_TOO_LARGE | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.626 | [TC-074-V01.json](TC-074-V01.json) |
| TC-074-V02 | PASSED | 400 INVALID_JSON | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.606 | [TC-074-V02.json](TC-074-V02.json) |
| TC-074-V03 | PASSED | 401 UNAUTHENTICATED | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.621 | [TC-074-V03.json](TC-074-V03.json) |
| TC-074-V04 | PASSED | 403 FORBIDDEN | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.601 | [TC-074-V04.json](TC-074-V04.json) |
| TC-074-V05 | PASSED | 404 RESOURCE_NOT_FOUND | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.550 | [TC-074-V05.json](TC-074-V05.json) |
| TC-074-V06 | PASSED | 409 PIECE_UNAVAILABLE | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.063 | [TC-074-V06.json](TC-074-V06.json) |
| TC-074-V07 | PASSED | 409 CUSTOMER_MISMATCH | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.641 | [TC-074-V07.json](TC-074-V07.json) |
| TC-074-V08 | PASSED | 409 DUPLICATE_PAYMENT_REFERENCE | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.556 | [TC-074-V08.json](TC-074-V08.json) |
| TC-074-V09 | PASSED | 409 PRICE_CHANGED | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.710 | [TC-074-V09.json](TC-074-V09.json) |
| TC-074-V10 | PASSED | 409 REFUND_ALREADY_CONFIRMED | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.622 | [TC-074-V10.json](TC-074-V10.json) |
| TC-074-V11 | PASSED | 422 VALIDATION_ERROR; fields incluye ambos campos | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.743 | [TC-074-V11.json](TC-074-V11.json) |
| TC-074-V12 | PASSED | 409 PRICE_CHANGED; current_price 1500.00 y current_tariff_version_id TV1; sin cobro | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.589 | [TC-074-V12.json](TC-074-V12.json) |




