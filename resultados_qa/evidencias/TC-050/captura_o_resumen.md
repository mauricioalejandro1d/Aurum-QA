# TC-050 · Trazas sin datos personales ni credenciales

RBT P1 · Estado PASSED · Fuente: 05:589 T-09; V01..V07.

Trazabilidad: Todas según ruta; RF-01..12 según perfil; RNF-01..06; DT-05/07/09/10. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 7/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-050-V01 | PASSED | Then de 05:589 T-09; V01..V07 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.601 | [TC-050-V01.json](TC-050-V01.json) |
| TC-050-V02 | PASSED | Then de 05:589 T-09; V01..V07 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.648 | [TC-050-V02.json](TC-050-V02.json) |
| TC-050-V03 | PASSED | Then de 05:589 T-09; V01..V07 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.636 | [TC-050-V03.json](TC-050-V03.json) |
| TC-050-V04 | PASSED | Then de 05:589 T-09; V01..V07 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.709 | [TC-050-V04.json](TC-050-V04.json) |
| TC-050-V05 | PASSED | Then de 05:589 T-09; V01..V07 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.682 | [TC-050-V05.json](TC-050-V05.json) |
| TC-050-V06 | PASSED | Then de 05:589 T-09; V01..V07 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.680 | [TC-050-V06.json](TC-050-V06.json) |
| TC-050-V07 | PASSED | Then de 05:589 T-09; V01..V07 | API, persistencia y trazas conformes tras corregir selector del arnés; intento original fallido preservado como incidencia de instrumentación. | 1.343 | [TC-050-V07-intento02-arnes.json](TC-050-V07-intento02-arnes.json), [TC-050-V07.json](TC-050-V07.json) |

## Intentos conservados y validez

### TC-050-V07

- Intento/subcomprobación 1: FAILED; ARNES_INVALIDO: selector apuntó VENCIMIENTO en vez de DEVOLUCION. [registro](TC-050-V07.json)
- Intento/subcomprobación 2: PASSED; RETEST_ARNES_CORREGIDO. [registro](TC-050-V07-intento02-arnes.json)


