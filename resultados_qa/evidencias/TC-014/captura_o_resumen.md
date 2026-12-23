# TC-014 · Mínimo elevado al céntimo y máximo inferior al total

RBT P1 · Estado PASSED · Fuente: 05:194 U03-S3; V01..V05.

Trazabilidad: HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 5/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-014-V01 | PASSED | Then de 05:194 U03-S3; V01..V05; Examples {"adelanto":"350.00","http":"422","resultado":"ADVANCE_OUT_OF_RANGE","reservas":"0","pagos":"0","estado":"DISPONIBLE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.602 | [TC-014-V01.json](TC-014-V01.json) |
| TC-014-V02 | PASSED | Then de 05:194 U03-S3; V01..V05; Examples {"adelanto":"350.01","http":"201","resultado":"balance 650.00","reservas":"1","pagos":"1","estado":"RESERVADA"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.434 | [TC-014-V02.json](TC-014-V02.json) |
| TC-014-V03 | PASSED | Then de 05:194 U03-S3; V01..V05; Examples {"adelanto":"1000.00","http":"201","resultado":"balance 0.01","reservas":"1","pagos":"1","estado":"RESERVADA"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.749 | [TC-014-V03.json](TC-014-V03.json) |
| TC-014-V04 | PASSED | Then de 05:194 U03-S3; V01..V05; Examples {"adelanto":"1000.01","http":"422","resultado":"ADVANCE_OUT_OF_RANGE","reservas":"0","pagos":"0","estado":"DISPONIBLE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.637 | [TC-014-V04.json](TC-014-V04.json) |
| TC-014-V05 | PASSED | Then de 05:194 U03-S3; V01..V05; Examples {"adelanto":"1000.02","http":"422","resultado":"ADVANCE_OUT_OF_RANGE","reservas":"0","pagos":"0","estado":"DISPONIBLE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.708 | [TC-014-V05.json](TC-014-V05.json) |




