# TC-059 · Descripción de piedra: longitud

RBT P2 · Estado PASSED · Fuente: R2-07; D.3 V01..V04.

Trazabilidad: HU-01; RF-01; RNF-06; DT-08. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 4/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-059-V01 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Campo stone_description y frontera literal conformes; intento inicial invalidado por incluir anotación de longitud en la clave JSON. | 1.124 | [TC-059-V01-intento02-arnes.json](TC-059-V01-intento02-arnes.json), [TC-059-V01.json](TC-059-V01.json) |
| TC-059-V02 | PASSED | 201; una creación y datos conservados | Campo stone_description y frontera literal conformes; intento inicial invalidado por incluir anotación de longitud en la clave JSON. | 1.390 | [TC-059-V02-intento02-arnes.json](TC-059-V02-intento02-arnes.json), [TC-059-V02.json](TC-059-V02.json) |
| TC-059-V03 | PASSED | 201; una creación y datos conservados | Campo stone_description y frontera literal conformes; intento inicial invalidado por incluir anotación de longitud en la clave JSON. | 1.035 | [TC-059-V03-intento02-arnes.json](TC-059-V03-intento02-arnes.json), [TC-059-V03.json](TC-059-V03.json) |
| TC-059-V04 | PASSED | 422 VALIDATION_ERROR; fields incluye el campo | Campo stone_description y frontera literal conformes; intento inicial invalidado por incluir anotación de longitud en la clave JSON. | 1.028 | [TC-059-V04-intento02-arnes.json](TC-059-V04-intento02-arnes.json), [TC-059-V04.json](TC-059-V04.json) |

## Intentos conservados y validez

### TC-059-V01

- Intento/subcomprobación 1: PASSED; INTENTO_INVALIDADO_ARNES: anotación de longitud enviada como parte del nombre del campo. [registro](TC-059-V01.json)
- Intento/subcomprobación 2: PASSED; RETEST_ARNES_CORREGIDO. [registro](TC-059-V01-intento02-arnes.json)

### TC-059-V02

- Intento/subcomprobación 1: FAILED; INTENTO_INVALIDADO_ARNES: anotación de longitud enviada como parte del nombre del campo. [registro](TC-059-V02.json)
- Intento/subcomprobación 2: PASSED; RETEST_ARNES_CORREGIDO. [registro](TC-059-V02-intento02-arnes.json)

### TC-059-V03

- Intento/subcomprobación 1: FAILED; INTENTO_INVALIDADO_ARNES: anotación de longitud enviada como parte del nombre del campo. [registro](TC-059-V03.json)
- Intento/subcomprobación 2: PASSED; RETEST_ARNES_CORREGIDO. [registro](TC-059-V03-intento02-arnes.json)

### TC-059-V04

- Intento/subcomprobación 1: PASSED; INTENTO_INVALIDADO_ARNES: anotación de longitud enviada como parte del nombre del campo. [registro](TC-059-V04.json)
- Intento/subcomprobación 2: PASSED; RETEST_ARNES_CORREGIDO. [registro](TC-059-V04-intento02-arnes.json)


