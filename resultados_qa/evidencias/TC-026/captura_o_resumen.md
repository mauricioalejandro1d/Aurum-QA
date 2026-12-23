# TC-026 · Precio protegido aunque falte tarifa del día

RBT P1 · Estado PASSED · Fuente: 05:324 U04B-S1; V01..V01.

Trazabilidad: HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 1/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-026-V01 | PASSED | Then de 05:324 U04B-S1; V01..V01 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.650 | [TC-026-V01.json](TC-026-V01.json) |



## Complemento Playwright MCP

- [UI-flow-playwright.json](../UI-representativos/UI-flow-playwright.json)
- [UI-settle-sqlite.json](../UI-representativos/UI-settle-sqlite.json)
