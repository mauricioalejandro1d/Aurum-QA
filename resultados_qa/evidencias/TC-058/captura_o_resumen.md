# TC-058 · Talla: límites válidos y tipo

RBT P2 · Estado PASSED · Fuente: R2-07; D.3 V01..V03.

Trazabilidad: HU-01; RF-01; RNF-06; DT-08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-058-V01 | PASSED | 201; una creación y datos conservados | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.542 | [TC-058-V01.json](TC-058-V01.json) |
| TC-058-V02 | PASSED | 201; una creación y datos conservados | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.572 | [TC-058-V02.json](TC-058-V02.json) |
| TC-058-V03 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.458 | [TC-058-V03.json](TC-058-V03.json) |




