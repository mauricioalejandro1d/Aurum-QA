# TC-067 · Correo sintético: límites factibles

RBT P2 · Estado PASSED · Fuente: R2-07; D.3 V01..V11.

Trazabilidad: HU-03; RF-05; RNF-04/06; DT-08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 11/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-067-V01 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.768 | [TC-067-V01.json](TC-067-V01.json) |
| TC-067-V02 | PASSED | 201; una creación y datos conservados | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.013 | [TC-067-V02.json](TC-067-V02.json) |
| TC-067-V03 | PASSED | 201; una creación y datos conservados | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.067 | [TC-067-V03.json](TC-067-V03.json) |
| TC-067-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.744 | [TC-067-V04.json](TC-067-V04.json) |
| TC-067-V05 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.790 | [TC-067-V05.json](TC-067-V05.json) |
| TC-067-V06 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.918 | [TC-067-V06.json](TC-067-V06.json) |
| TC-067-V07 | PASSED | 201; una creación y datos conservados; dominio normalizado example.test | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.547 | [TC-067-V07.json](TC-067-V07.json) |
| TC-067-V08 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.573 | [TC-067-V08.json](TC-067-V08.json) |
| TC-067-V09 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.530 | [TC-067-V09.json](TC-067-V09.json) |
| TC-067-V10 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.504 | [TC-067-V10.json](TC-067-V10.json) |
| TC-067-V11 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.761 | [TC-067-V11.json](TC-067-V11.json) |




