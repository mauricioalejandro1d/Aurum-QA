# TC-072 · Controles, NFC y texto literal

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V13.

Trazabilidad: HU-01/02/03; RF-01/02/03/05; RNF-04/06; DT-08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 13/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-072-V01 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.848 | [TC-072-V01.json](TC-072-V01.json) |
| TC-072-V02 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.749 | [TC-072-V02.json](TC-072-V02.json) |
| TC-072-V03 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.865 | [TC-072-V03.json](TC-072-V03.json) |
| TC-072-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.736 | [TC-072-V04.json](TC-072-V04.json) |
| TC-072-V05 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.193 | [TC-072-V05.json](TC-072-V05.json) |
| TC-072-V06 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.088 | [TC-072-V06.json](TC-072-V06.json) |
| TC-072-V07 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.679 | [TC-072-V07.json](TC-072-V07.json) |
| TC-072-V08 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.515 | [TC-072-V08.json](TC-072-V08.json) |
| TC-072-V09 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.528 | [TC-072-V09.json](TC-072-V09.json) |
| TC-072-V10 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.889 | [TC-072-V10.json](TC-072-V10.json) |
| TC-072-V11 | PASSED | 201; tras NFC longitud 100 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.570 | [TC-072-V11.json](TC-072-V11.json) |
| TC-072-V12 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.610 | [TC-072-V12.json](TC-072-V12.json) |
| TC-072-V13 | PASSED | 201; conservar texto literal, UI futura muestra etiquetas sin interpretarlas | API/SQLite y UI conformes: texto <b>diamante</b> literal, sin nodo b interpretado; captura y DOM registrados. | 0.645 | [TC-072-V13-UI.json](TC-072-V13-UI.json), [TC-072-V13.json](TC-072-V13.json) |

## Intentos conservados y validez

### TC-072-V13

- Intento/subcomprobación 1: BLOCKED; API_SQL_CONFORMES_UI_PENDIENTE. [registro](TC-072-V13.json)
- Intento/subcomprobación 2: PASSED; SUBCOMPROBACION_PLAYWRIGHT_MCP. [registro](TC-072-V13-UI.json), [registro](TC-072-V13-UI.png)

## Complemento Playwright MCP

- [TC-072-V13-UI.json](TC-072-V13-UI.json)
- [TC-072-V13-UI.png](TC-072-V13-UI.png)
