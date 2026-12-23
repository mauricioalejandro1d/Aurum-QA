# TC-073 · Paginación, filtros y valores por defecto

RBT P2 · Estado PASSED · Fuente: R2-07; D.3 V01..V52.

Trazabilidad: Todas; RF-01/03/05/07/10/12; RNF-06; DT-07/08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 52/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-073-V01 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.458 | [TC-073-V01.json](TC-073-V01.json) |
| TC-073-V02 | PASSED | 200; 1 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.468 | [TC-073-V02.json](TC-073-V02.json) |
| TC-073-V03 | PASSED | 200; 100 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.448 | [TC-073-V03.json](TC-073-V03.json) |
| TC-073-V04 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.424 | [TC-073-V04.json](TC-073-V04.json) |
| TC-073-V05 | PASSED | 200; 50 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.380 | [TC-073-V05.json](TC-073-V05.json) |
| TC-073-V06 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.444 | [TC-073-V06.json](TC-073-V06.json) |
| TC-073-V07 | PASSED | 200; 50 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.503 | [TC-073-V07.json](TC-073-V07.json) |
| TC-073-V08 | PASSED | 200; 0 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.706 | [TC-073-V08.json](TC-073-V08.json) |
| TC-073-V09 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.986 | [TC-073-V09.json](TC-073-V09.json) |
| TC-073-V10 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.564 | [TC-073-V10.json](TC-073-V10.json) |
| TC-073-V11 | PASSED | 200; 1 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.613 | [TC-073-V11.json](TC-073-V11.json) |
| TC-073-V12 | PASSED | 200; 100 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.605 | [TC-073-V12.json](TC-073-V12.json) |
| TC-073-V13 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.564 | [TC-073-V13.json](TC-073-V13.json) |
| TC-073-V14 | PASSED | 200; 50 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.452 | [TC-073-V14.json](TC-073-V14.json) |
| TC-073-V15 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.450 | [TC-073-V15.json](TC-073-V15.json) |
| TC-073-V16 | PASSED | 200; 50 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.453 | [TC-073-V16.json](TC-073-V16.json) |
| TC-073-V17 | PASSED | 200; 0 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.541 | [TC-073-V17.json](TC-073-V17.json) |
| TC-073-V18 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.447 | [TC-073-V18.json](TC-073-V18.json) |
| TC-073-V19 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.433 | [TC-073-V19.json](TC-073-V19.json) |
| TC-073-V20 | PASSED | 200; 1 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.550 | [TC-073-V20.json](TC-073-V20.json) |
| TC-073-V21 | PASSED | 200; 100 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.546 | [TC-073-V21.json](TC-073-V21.json) |
| TC-073-V22 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.440 | [TC-073-V22.json](TC-073-V22.json) |
| TC-073-V23 | PASSED | 200; 50 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.469 | [TC-073-V23.json](TC-073-V23.json) |
| TC-073-V24 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.655 | [TC-073-V24.json](TC-073-V24.json) |
| TC-073-V25 | PASSED | 200; 50 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.673 | [TC-073-V25.json](TC-073-V25.json) |
| TC-073-V26 | PASSED | 200; 0 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.442 | [TC-073-V26.json](TC-073-V26.json) |
| TC-073-V27 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.522 | [TC-073-V27.json](TC-073-V27.json) |
| TC-073-V28 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.431 | [TC-073-V28.json](TC-073-V28.json) |
| TC-073-V29 | PASSED | 200; 1 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.508 | [TC-073-V29.json](TC-073-V29.json) |
| TC-073-V30 | PASSED | 200; 100 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.468 | [TC-073-V30.json](TC-073-V30.json) |
| TC-073-V31 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.413 | [TC-073-V31.json](TC-073-V31.json) |
| TC-073-V32 | PASSED | 200; 50 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.440 | [TC-073-V32.json](TC-073-V32.json) |
| TC-073-V33 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.465 | [TC-073-V33.json](TC-073-V33.json) |
| TC-073-V34 | PASSED | 200; 50 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.541 | [TC-073-V34.json](TC-073-V34.json) |
| TC-073-V35 | PASSED | 200; 0 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.439 | [TC-073-V35.json](TC-073-V35.json) |
| TC-073-V36 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.441 | [TC-073-V36.json](TC-073-V36.json) |
| TC-073-V37 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.448 | [TC-073-V37.json](TC-073-V37.json) |
| TC-073-V38 | PASSED | 200; 1 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.410 | [TC-073-V38.json](TC-073-V38.json) |
| TC-073-V39 | PASSED | 200; 100 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.549 | [TC-073-V39.json](TC-073-V39.json) |
| TC-073-V40 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.428 | [TC-073-V40.json](TC-073-V40.json) |
| TC-073-V41 | PASSED | 200; 50 items y total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.427 | [TC-073-V41.json](TC-073-V41.json) |
| TC-073-V42 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.490 | [TC-073-V42.json](TC-073-V42.json) |
| TC-073-V43 | PASSED | 200; 50 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.467 | [TC-073-V43.json](TC-073-V43.json) |
| TC-073-V44 | PASSED | 200; 0 items, total 120 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.451 | [TC-073-V44.json](TC-073-V44.json) |
| TC-073-V45 | PASSED | 422 VALIDATION_ERROR | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.400 | [TC-073-V45.json](TC-073-V45.json) |
| TC-073-V46 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.422 | [TC-073-V46.json](TC-073-V46.json) |
| TC-073-V47 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.449 | [TC-073-V47.json](TC-073-V47.json) |
| TC-073-V48 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.401 | [TC-073-V48.json](TC-073-V48.json) |
| TC-073-V49 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.390 | [TC-073-V49.json](TC-073-V49.json) |
| TC-073-V50 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.395 | [TC-073-V50.json](TC-073-V50.json) |
| TC-073-V51 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.437 | [TC-073-V51.json](TC-073-V51.json) |
| TC-073-V52 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.398 | [TC-073-V52.json](TC-073-V52.json) |




