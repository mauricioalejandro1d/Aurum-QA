# TC-070 · Referencia simulada: forma y longitud

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V06.

Trazabilidad: HU-03/04A/04B/05; RF-06/09/11; RNF-05/06; DT-08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 6/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-070-V01 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.680 | [TC-070-V01.json](TC-070-V01.json) |
| TC-070-V02 | PASSED | 201 ACTIVA; referencia SIM-A | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.559 | [TC-070-V02.json](TC-070-V02.json) |
| TC-070-V03 | PASSED | 201 ACTIVA; longitud 40 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.506 | [TC-070-V03.json](TC-070-V03.json) |
| TC-070-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.501 | [TC-070-V04.json](TC-070-V04.json) |
| TC-070-V05 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.509 | [TC-070-V05.json](TC-070-V05.json) |
| TC-070-V06 | PASSED | 201; referencia normalizada SIM-NUEVA1 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.523 | [TC-070-V06.json](TC-070-V06.json) |




