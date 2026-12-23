# TC-060 · Valor de piedra: extremos

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V04.

Trazabilidad: HU-01/02; RF-01/04; RNF-01/06; DT-01/08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 4/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-060-V01 | PASSED | 201; una creación y datos conservados; precio 1000.00 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.505 | [TC-060-V01.json](TC-060-V01.json) |
| TC-060-V02 | PASSED | 201; una creación y datos conservados; precio 1000.01 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.538 | [TC-060-V02.json](TC-060-V02.json) |
| TC-060-V03 | PASSED | 201; una creación y datos conservados; precio 10000999.99 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.508 | [TC-060-V03.json](TC-060-V03.json) |
| TC-060-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.467 | [TC-060-V04.json](TC-060-V04.json) |




