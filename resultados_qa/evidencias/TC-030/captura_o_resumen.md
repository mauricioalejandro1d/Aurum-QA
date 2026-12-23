# TC-030 · Igualdad en corte de protección

RBT P1 · Estado PASSED · Fuente: 05:376 U04B-S5; V01..V02.

Trazabilidad: HU-04B; RF-04/05/07/08/09/10/12; RNF-01..06; DT-02..11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 2/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-030-V01 | PASSED | Then de 05:376 U04B-S5; V01..V02; Examples {"instante":"2026-12-28T23:59:59.999-05:00","precio":"1500.00","saldo":"975.00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.434 | [TC-030-V01.json](TC-030-V01.json), [TC-030-V01-SQL-complemento.json](TC-030-V01-SQL-complemento.json) |
| TC-030-V02 | PASSED | Then de 05:376 U04B-S5; V01..V02; Examples {"instante":"2026-12-29T00:00:00.000-05:00","precio":"1750.00","saldo":"1225.00"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.422 | [TC-030-V02.json](TC-030-V02.json), [TC-030-V02-SQL-complemento.json](TC-030-V02-SQL-complemento.json) |




