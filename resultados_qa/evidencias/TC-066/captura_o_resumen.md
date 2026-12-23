# TC-066 · Teléfono: longitud y formato

RBT P2 · Estado PASSED · Fuente: R2-07; D.3 V01..V06.

Trazabilidad: HU-03; RF-05; RNF-06; DT-08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 6/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-066-V01 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.621 | [TC-066-V01.json](TC-066-V01.json) |
| TC-066-V02 | PASSED | 201; una creación y datos conservados | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.525 | [TC-066-V02.json](TC-066-V02.json) |
| TC-066-V03 | PASSED | 201; una creación y datos conservados | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.523 | [TC-066-V03.json](TC-066-V03.json) |
| TC-066-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.508 | [TC-066-V04.json](TC-066-V04.json) |
| TC-066-V05 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.547 | [TC-066-V05.json](TC-066-V05.json) |
| TC-066-V06 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.627 | [TC-066-V06.json](TC-066-V06.json) |




