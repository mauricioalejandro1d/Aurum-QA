# TC-012 · Reservar con adelanto mínimo

RBT P1 · Estado PASSED · Fuente: 05:169 U03-S1; V01..V01.

Trazabilidad: HU-03; RF-04/05/06/07/12; RNF-01..06; DT-01..09/11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 1/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-012-V01 | PASSED | Then de 05:169 U03-S1; V01..V01 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.691 | [TC-012-V01.json](TC-012-V01.json) |



## Complemento Playwright MCP

- [UI-flow-playwright.json](../UI-representativos/UI-flow-playwright.json)
- [UI-reserve-sqlite.json](../UI-representativos/UI-reserve-sqlite.json)
