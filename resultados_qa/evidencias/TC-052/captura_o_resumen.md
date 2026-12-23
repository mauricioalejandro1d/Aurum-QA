# TC-052 · Límites de longitud del código

RBT P2 · Estado PASSED · Fuente: 06:78 A01-S1; V01..V04.

Trazabilidad: HU-01; RF-01; RNF-06; DT-08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 4/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-052-V01 | PASSED | Then de 06:78 A01-S1; V01..V04; Examples {"longitud":"0","http":"422","resultado":"VALIDATION_ERROR","altas":"0"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.471 | [TC-052-V01.json](TC-052-V01.json) |
| TC-052-V02 | PASSED | Then de 06:78 A01-S1; V01..V04; Examples {"longitud":"1","http":"201","resultado":"DISPONIBLE","altas":"1"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.503 | [TC-052-V02.json](TC-052-V02.json) |
| TC-052-V03 | PASSED | Then de 06:78 A01-S1; V01..V04; Examples {"longitud":"32","http":"201","resultado":"DISPONIBLE","altas":"1"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.492 | [TC-052-V03.json](TC-052-V03.json) |
| TC-052-V04 | PASSED | Then de 06:78 A01-S1; V01..V04; Examples {"longitud":"33","http":"422","resultado":"VALIDATION_ERROR","altas":"0"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.519 | [TC-052-V04.json](TC-052-V04.json) |




