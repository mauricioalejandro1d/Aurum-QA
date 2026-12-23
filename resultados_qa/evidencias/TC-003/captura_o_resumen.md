# TC-003 · Rechazar dominio y documentación incompleta

RBT P2 · Estado PASSED · Fuente: 05:62 U01-S3; V01..V06.

Trazabilidad: HU-01; RF-01/02; RNF-02/03/04/06; DT-01/05/07/08/09. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 6/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-003-V01 | PASSED | Then de 05:62 U01-S3; V01..V06; Examples {"entrada":"metal ORO_14K","campo":"metal"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.973 | [TC-003-V01.json](TC-003-V01.json) |
| TC-003-V02 | PASSED | Then de 05:62 U01-S3; V01..V06; Examples {"entrada":"size 0","campo":"size"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.781 | [TC-003-V02.json](TC-003-V02.json) |
| TC-003-V03 | PASSED | Then de 05:62 U01-S3; V01..V06; Examples {"entrada":"size 41","campo":"size"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.780 | [TC-003-V03.json](TC-003-V03.json) |
| TC-003-V04 | PASSED | Then de 05:62 U01-S3; V01..V06; Examples {"entrada":"omitir certificado del metal","campo":"metal_certificate_ref"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.867 | [TC-003-V04.json](TC-003-V04.json) |
| TC-003-V05 | PASSED | Then de 05:62 U01-S3; V01..V06; Examples {"entrada":"referencia de piedra vacía","campo":"stone_document_ref"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.593 | [TC-003-V05.json](TC-003-V05.json) |
| TC-003-V06 | PASSED | Then de 05:62 U01-S3; V01..V06; Examples {"entrada":"stone_value -0.01","campo":"stone_value"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.676 | [TC-003-V06.json](TC-003-V06.json) |




