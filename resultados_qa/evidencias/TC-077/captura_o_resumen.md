# TC-077 · Estados efectivos y detector tras reinicio

RBT P1 · Estado PASSED · Fuente: R2-07; D.3 V01..V04.

Trazabilidad: HU-03/04B/05; RF-07/08/10/11/12; RNF-02/05/06; DT-03/04/11. El texto íntegro de Gherkin se conserva en 05/06 y el diseño/variantes en 07. No se reescriben sus oráculos.

PASSED/FAILED/BLOCKED/SKIPPED = 4/0/0/0. Tiempo = ejecución API/SQL con preparación y rondas; UI adicional tiene su propio registro.

| Variante | Estado | Esperado | Obtenido | Tiempo s | Evidencias |
|---|---|---|---|---:|---|
| TC-077-V01 | PASSED | 200; ACTIVA/RESERVADA; 0 pagos o liberaciones | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.009 | [TC-077-V01.json](TC-077-V01.json) |
| TC-077-V02 | PASSED | 201; DEVUELTA/DISPONIBLE; un vencimiento y una devolución 600.00 | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.805 | [TC-077-V02.json](TC-077-V02.json) |
| TC-077-V03 | PASSED | solo una transición vencida; LIQUIDADA intacta; ninguna devolución automática | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 1.118 | [TC-077-V03.json](TC-077-V03.json) |
| TC-077-V04 | PASSED | 409 RESERVATION_NOT_ACTIVE | Oráculo de API y persistencia conforme; 1/1 ronda(s). | 0.611 | [TC-077-V04.json](TC-077-V04.json) |




