# TC-046 · Sesión inválida o rol insuficiente

RBT P1 · Estado PASSED · Fuente: 05:546 T-05; V01..V03.

Trazabilidad: Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-046-V01 | PASSED | Then de 05:546 T-05; V01..V03; Examples {"condicion":"token ausente","ruta":"POST /reservations","http":"401","codigo":"UNAUTHENTICATED"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.495 | [TC-046-V01.json](TC-046-V01.json) |
| TC-046-V02 | PASSED | Then de 05:546 T-05; V01..V03; Examples {"condicion":"token vencido","ruta":"GET /history con filtro","http":"401","codigo":"UNAUTHENTICATED"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.520 | [TC-046-V02.json](TC-046-V02.json) |
| TC-046-V03 | PASSED | Then de 05:546 T-05; V01..V03; Examples {"condicion":"rol VENDEDOR","ruta":"POST /tariff-versions","http":"403","codigo":"FORBIDDEN"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.498 | [TC-046-V03.json](TC-046-V03.json) |




