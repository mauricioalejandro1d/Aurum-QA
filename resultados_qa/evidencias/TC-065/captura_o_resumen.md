# TC-065 · Documento de cliente: dominio

RBT P2 · Estado PASSED · Fuente: R2-07; D.3 V01..V04.

Trazabilidad: HU-03; RF-05; RNF-06; DT-08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 4/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-065-V01 | PASSED | 201; una creación y datos conservados | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.683 | [TC-065-V01.json](TC-065-V01.json) |
| TC-065-V02 | PASSED | 201; una creación y datos conservados | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.553 | [TC-065-V02.json](TC-065-V02.json) |
| TC-065-V03 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.574 | [TC-065-V03.json](TC-065-V03.json) |
| TC-065-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.801 | [TC-065-V04.json](TC-065-V04.json) |




