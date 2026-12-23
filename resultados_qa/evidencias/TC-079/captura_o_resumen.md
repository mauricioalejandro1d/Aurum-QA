# TC-079 · UUID, transporte y enums no cubiertos

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V15.

Trazabilidad: HU-01/02/03/04A/05; RF-01/02/03/05/06/09/11; RNF-04/06; DT-05/07/08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 15/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-079-V01 | PASSED | 400 INVALID_IDEMPOTENCY_KEY | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.586 | [TC-079-V01.json](TC-079-V01.json) |
| TC-079-V02 | PASSED | 400 INVALID_IDEMPOTENCY_KEY | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.555 | [TC-079-V02.json](TC-079-V02.json) |
| TC-079-V03 | PASSED | 400 INVALID_IDEMPOTENCY_KEY | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.617 | [TC-079-V03.json](TC-079-V03.json) |
| TC-079-V04 | PASSED | 400 INVALID_IDEMPOTENCY_KEY | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.506 | [TC-079-V04.json](TC-079-V04.json) |
| TC-079-V05 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.566 | [TC-079-V05.json](TC-079-V05.json) |
| TC-079-V06 | PASSED | 404 RESOURCE_NOT_FOUND | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.507 | [TC-079-V06.json](TC-079-V06.json) |
| TC-079-V07 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.567 | [TC-079-V07.json](TC-079-V07.json) |
| TC-079-V08 | PASSED | 404 RESOURCE_NOT_FOUND | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.599 | [TC-079-V08.json](TC-079-V08.json) |
| TC-079-V09 | PASSED | 404 OPERATION_NOT_FOUND | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.761 | [TC-079-V09.json](TC-079-V09.json) |
| TC-079-V10 | PASSED | 201; un adelanto 525.00 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.789 | [TC-079-V10.json](TC-079-V10.json) |
| TC-079-V11 | PASSED | 201; un adelanto 525.00 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.720 | [TC-079-V11.json](TC-079-V11.json) |
| TC-079-V12 | PASSED | 400 INVALID_JSON | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.824 | [TC-079-V12.json](TC-079-V12.json) |
| TC-079-V13 | PASSED | 415 UNSUPPORTED_MEDIA_TYPE | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.524 | [TC-079-V13.json](TC-079-V13.json) |
| TC-079-V14 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.576 | [TC-079-V14.json](TC-079-V14.json) |
| TC-079-V15 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.495 | [TC-079-V15.json](TC-079-V15.json) |




