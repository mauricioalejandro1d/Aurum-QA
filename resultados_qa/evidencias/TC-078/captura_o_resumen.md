# TC-078 · Ciclo de idempotencia y persistencia de claves

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V08.

Trazabilidad: Todas según perfil; RF-01/06/09/11/12; RNF-02/03/05/06; DT-05. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 8/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-078-V01 | PASSED | 422 ADVANCE_OUT_OF_RANGE; mismo 422 replay; 409 IDEMPOTENCY_CONFLICT; 201 con nueva clave | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.957 | [TC-078-V01.json](TC-078-V01.json) |
| TC-078-V02 | PASSED | 422 VALIDATION_ERROR; después 201, clave no consumida por esquema | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.805 | [TC-078-V02.json](TC-078-V02.json) |
| TC-078-V03 | PASSED | 404 OPERATION_NOT_FOUND no prueba fracaso; como máximo una reserva/adelanto | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.663 | [TC-078-V03.json](TC-078-V03.json) |
| TC-078-V04 | PASSED | 201 original y 201 replay; una pieza, comparación normalizada | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.583 | [TC-078-V04.json](TC-078-V04.json) |
| TC-078-V05 | PASSED | 201 replay con recurso original; un solo movimiento | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.903 | [TC-078-V05.json](TC-078-V05.json) |
| TC-078-V06 | PASSED | 201 replay con recurso original; un solo movimiento | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.069 | [TC-078-V06.json](TC-078-V06.json) |
| TC-078-V07 | PASSED | 201 replay con recurso original; un solo movimiento | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.072 | [TC-078-V07.json](TC-078-V07.json) |
| TC-078-V08 | PASSED | 201 replay con recurso original; un solo movimiento | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.199 | [TC-078-V08.json](TC-078-V08.json) |




