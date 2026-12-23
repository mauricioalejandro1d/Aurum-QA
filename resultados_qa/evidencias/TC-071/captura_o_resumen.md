# TC-071 · Obligatoriedad, null y campo adicional por POST

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V78.

Trazabilidad: Todas; RF-01..12 según perfil; RNF-04/06; DT-07/08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 78/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-071-V01 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.489 | [TC-071-V01.json](TC-071-V01.json) |
| TC-071-V02 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.489 | [TC-071-V02.json](TC-071-V02.json) |
| TC-071-V03 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.502 | [TC-071-V03.json](TC-071-V03.json) |
| TC-071-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.552 | [TC-071-V04.json](TC-071-V04.json) |
| TC-071-V05 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.545 | [TC-071-V05.json](TC-071-V05.json) |
| TC-071-V06 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.482 | [TC-071-V06.json](TC-071-V06.json) |
| TC-071-V07 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.502 | [TC-071-V07.json](TC-071-V07.json) |
| TC-071-V08 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.515 | [TC-071-V08.json](TC-071-V08.json) |
| TC-071-V09 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.527 | [TC-071-V09.json](TC-071-V09.json) |
| TC-071-V10 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.518 | [TC-071-V10.json](TC-071-V10.json) |
| TC-071-V11 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.538 | [TC-071-V11.json](TC-071-V11.json) |
| TC-071-V12 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.462 | [TC-071-V12.json](TC-071-V12.json) |
| TC-071-V13 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.474 | [TC-071-V13.json](TC-071-V13.json) |
| TC-071-V14 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.484 | [TC-071-V14.json](TC-071-V14.json) |
| TC-071-V15 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.502 | [TC-071-V15.json](TC-071-V15.json) |
| TC-071-V16 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.478 | [TC-071-V16.json](TC-071-V16.json) |
| TC-071-V17 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.495 | [TC-071-V17.json](TC-071-V17.json) |
| TC-071-V18 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.637 | [TC-071-V18.json](TC-071-V18.json) |
| TC-071-V19 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.777 | [TC-071-V19.json](TC-071-V19.json) |
| TC-071-V20 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.559 | [TC-071-V20.json](TC-071-V20.json) |
| TC-071-V21 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.599 | [TC-071-V21.json](TC-071-V21.json) |
| TC-071-V22 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.581 | [TC-071-V22.json](TC-071-V22.json) |
| TC-071-V23 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.506 | [TC-071-V23.json](TC-071-V23.json) |
| TC-071-V24 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.653 | [TC-071-V24.json](TC-071-V24.json) |
| TC-071-V25 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.549 | [TC-071-V25.json](TC-071-V25.json) |
| TC-071-V26 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.537 | [TC-071-V26.json](TC-071-V26.json) |
| TC-071-V27 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.545 | [TC-071-V27.json](TC-071-V27.json) |
| TC-071-V28 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.569 | [TC-071-V28.json](TC-071-V28.json) |
| TC-071-V29 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.511 | [TC-071-V29.json](TC-071-V29.json) |
| TC-071-V30 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.572 | [TC-071-V30.json](TC-071-V30.json) |
| TC-071-V31 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.603 | [TC-071-V31.json](TC-071-V31.json) |
| TC-071-V32 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.547 | [TC-071-V32.json](TC-071-V32.json) |
| TC-071-V33 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.554 | [TC-071-V33.json](TC-071-V33.json) |
| TC-071-V34 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.575 | [TC-071-V34.json](TC-071-V34.json) |
| TC-071-V35 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.605 | [TC-071-V35.json](TC-071-V35.json) |
| TC-071-V36 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.539 | [TC-071-V36.json](TC-071-V36.json) |
| TC-071-V37 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.556 | [TC-071-V37.json](TC-071-V37.json) |
| TC-071-V38 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.690 | [TC-071-V38.json](TC-071-V38.json) |
| TC-071-V39 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.604 | [TC-071-V39.json](TC-071-V39.json) |
| TC-071-V40 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.605 | [TC-071-V40.json](TC-071-V40.json) |
| TC-071-V41 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.662 | [TC-071-V41.json](TC-071-V41.json) |
| TC-071-V42 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.617 | [TC-071-V42.json](TC-071-V42.json) |
| TC-071-V43 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.562 | [TC-071-V43.json](TC-071-V43.json) |
| TC-071-V44 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.514 | [TC-071-V44.json](TC-071-V44.json) |
| TC-071-V45 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.662 | [TC-071-V45.json](TC-071-V45.json) |
| TC-071-V46 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.544 | [TC-071-V46.json](TC-071-V46.json) |
| TC-071-V47 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.605 | [TC-071-V47.json](TC-071-V47.json) |
| TC-071-V48 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.551 | [TC-071-V48.json](TC-071-V48.json) |
| TC-071-V49 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.618 | [TC-071-V49.json](TC-071-V49.json) |
| TC-071-V50 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.593 | [TC-071-V50.json](TC-071-V50.json) |
| TC-071-V51 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.611 | [TC-071-V51.json](TC-071-V51.json) |
| TC-071-V52 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.647 | [TC-071-V52.json](TC-071-V52.json) |
| TC-071-V53 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.551 | [TC-071-V53.json](TC-071-V53.json) |
| TC-071-V54 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.798 | [TC-071-V54.json](TC-071-V54.json) |
| TC-071-V55 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.456 | [TC-071-V55.json](TC-071-V55.json) |
| TC-071-V56 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.209 | [TC-071-V56.json](TC-071-V56.json) |
| TC-071-V57 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.181 | [TC-071-V57.json](TC-071-V57.json) |
| TC-071-V58 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.444 | [TC-071-V58.json](TC-071-V58.json) |
| TC-071-V59 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.007 | [TC-071-V59.json](TC-071-V59.json) |
| TC-071-V60 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 2.055 | [TC-071-V60.json](TC-071-V60.json) |
| TC-071-V61 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.601 | [TC-071-V61.json](TC-071-V61.json) |
| TC-071-V62 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.373 | [TC-071-V62.json](TC-071-V62.json) |
| TC-071-V63 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.786 | [TC-071-V63.json](TC-071-V63.json) |
| TC-071-V64 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.900 | [TC-071-V64.json](TC-071-V64.json) |
| TC-071-V65 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.765 | [TC-071-V65.json](TC-071-V65.json) |
| TC-071-V66 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.619 | [TC-071-V66.json](TC-071-V66.json) |
| TC-071-V67 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.622 | [TC-071-V67.json](TC-071-V67.json) |
| TC-071-V68 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.696 | [TC-071-V68.json](TC-071-V68.json) |
| TC-071-V69 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.003 | [TC-071-V69.json](TC-071-V69.json) |
| TC-071-V70 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.305 | [TC-071-V70.json](TC-071-V70.json) |
| TC-071-V71 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.970 | [TC-071-V71.json](TC-071-V71.json) |
| TC-071-V72 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.921 | [TC-071-V72.json](TC-071-V72.json) |
| TC-071-V73 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.789 | [TC-071-V73.json](TC-071-V73.json) |
| TC-071-V74 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 2.740 | [TC-071-V74.json](TC-071-V74.json) |
| TC-071-V75 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.850 | [TC-071-V75.json](TC-071-V75.json) |
| TC-071-V76 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.298 | [TC-071-V76.json](TC-071-V76.json) |
| TC-071-V77 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.917 | [TC-071-V77.json](TC-071-V77.json) |
| TC-071-V78 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.098 | [TC-071-V78.json](TC-071-V78.json) |




