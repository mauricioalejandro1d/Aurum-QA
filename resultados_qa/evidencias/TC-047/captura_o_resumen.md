# TC-047 · Fronteras de transporte y esquema

RBT P1 · Estado PASSED · Fuente: 05:557 T-06; V01..V06.

Trazabilidad: Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 6/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-047-V01 | PASSED | Then de 05:557 T-06; V01..V06; Examples {"entrada":"cuerpo de 65537 bytes","http":"413","codigo":"PAYLOAD_TOO_LARGE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.537 | [TC-047-V01.json](TC-047-V01.json) |
| TC-047-V02 | PASSED | Then de 05:557 T-06; V01..V06; Examples {"entrada":"Content-Type text/plain","http":"415","codigo":"UNSUPPORTED_MEDIA_TYPE"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.535 | [TC-047-V02.json](TC-047-V02.json) |
| TC-047-V03 | PASSED | Then de 05:557 T-06; V01..V06; Examples {"entrada":"JSON con propiedades duplicadas","http":"400","codigo":"INVALID_JSON"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.482 | [TC-047-V03.json](TC-047-V03.json) |
| TC-047-V04 | PASSED | Then de 05:557 T-06; V01..V06; Examples {"entrada":"POST sin Idempotency-Key","http":"400","codigo":"INVALID_IDEMPOTENCY_KEY"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.528 | [TC-047-V04.json](TC-047-V04.json) |
| TC-047-V05 | PASSED | Then de 05:557 T-06; V01..V06; Examples {"entrada":"amount como número JSON 525.00","http":"422","codigo":"VALIDATION_ERROR"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.514 | [TC-047-V05.json](TC-047-V05.json) |
| TC-047-V06 | PASSED | Then de 05:557 T-06; V01..V06; Examples {"entrada":"campo no admitido confirmed_by en POST","http":"422","codigo":"VALIDATION_ERROR"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.522 | [TC-047-V06.json](TC-047-V06.json) |




