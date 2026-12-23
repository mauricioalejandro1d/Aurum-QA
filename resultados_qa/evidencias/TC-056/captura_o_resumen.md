# TC-056 · Snapshot candidato y snapshot final no se confunden

RBT P1 · Estado PASSED · Fuente: 06:272 A04B-S1; V01..V03.

Trazabilidad: HU-04B; RF-08/12; RNF-01/05; DT-02/06. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 3/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-056-V01 | PASSED | Then de 06:272 A04B-S1; V01..V03; Examples {"candidato":"1400.00","final":"1500.00","elegida":"TV1"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.757 | [TC-056-V01.json](TC-056-V01.json) |
| TC-056-V02 | PASSED | Then de 06:272 A04B-S1; V01..V03; Examples {"candidato":"1500.00","final":"1500.00","elegida":"TV1"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.589 | [TC-056-V02.json](TC-056-V02.json) |
| TC-056-V03 | PASSED | Then de 06:272 A04B-S1; V01..V03; Examples {"candidato":"1750.00","final":"1750.00","elegida":"TV2"} | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.578 | [TC-056-V03.json](TC-056-V03.json) |




