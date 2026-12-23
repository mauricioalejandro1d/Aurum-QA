# TC-044 · Timeout con resultado incierto y confirmación persistida

RBT P1 · Estado PASSED · Fuente: 05:525 T-03; V01..V08.

Trazabilidad: Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 8/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-044-V01 | PASSED | Then de 05:525 T-03; V01..V08; Examples {"fallo":"límite de 5 segundos sin recuperar respuesta terminal","respuesta":"HTTP 503 con OUTCOME_UNKNOWN"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 5.934 | [TC-044-V01.json](TC-044-V01.json) |
| TC-044-V02 | PASSED | Then de 05:525 T-03; V01..V08; Examples {"fallo":"corte de conexión tras confirmación sin enviar respuesta","respuesta":"conexión cerrada sin HTTP final"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.900 | [TC-044-V02.json](TC-044-V02.json) |
| TC-044-V03 | PASSED | Then de 05:525 T-03; V01..V08 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 5.909 | [TC-044-V03.json](TC-044-V03.json) |
| TC-044-V04 | PASSED | Then de 05:525 T-03; V01..V08 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.921 | [TC-044-V04.json](TC-044-V04.json) |
| TC-044-V05 | PASSED | Then de 05:525 T-03; V01..V08 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 5.982 | [TC-044-V05.json](TC-044-V05.json) |
| TC-044-V06 | PASSED | Then de 05:525 T-03; V01..V08 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.227 | [TC-044-V06.json](TC-044-V06.json) |
| TC-044-V07 | PASSED | Then de 05:525 T-03; V01..V08 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 6.281 | [TC-044-V07.json](TC-044-V07.json) |
| TC-044-V08 | PASSED | Then de 05:525 T-03; V01..V08 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.074 | [TC-044-V08.json](TC-044-V08.json) |




