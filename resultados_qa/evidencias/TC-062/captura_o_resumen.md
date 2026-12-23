# TC-062 · Motivo de versión: límites

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V04.

Trazabilidad: HU-02; RF-03; RNF-05/06; DT-06/08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 4/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-062-V01 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.596 | [TC-062-V01.json](TC-062-V01.json) |
| TC-062-V02 | PASSED | 201; version 2, TV1 intacta | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.562 | [TC-062-V02.json](TC-062-V02.json) |
| TC-062-V03 | PASSED | 201; version 2, TV1 intacta | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.593 | [TC-062-V03.json](TC-062-V03.json) |
| TC-062-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.873 | [TC-062-V04.json](TC-062-V04.json) |




