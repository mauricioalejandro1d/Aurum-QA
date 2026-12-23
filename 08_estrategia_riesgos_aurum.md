# Aurum — Fase 3: estrategia basada en riesgos

**Fecha:** 22/12/2026, America/Lima · **Versión:** 1.0.  
**Skill:** `skills/03_estrategia-risk-based-testing.md`, adaptación autorizada.  
**Dictamen inicial:** **PENDIENTE DE EJECUCIÓN**. No hay resultados reales ni autorización para Fase 5.

## A. Objetivo, contexto, alcance y método

Entradas: base aprobada 04/05/06 y diseño de Fase 2 en `07_casos_prueba_aurum.md`: 80 plantillas, 458 variantes determinadas, 57 escenarios heredados y ampliación de R2-07. Objetivo: impedir pérdidas por precio/saldo/devolución incorrectos, compromiso doble de una pieza, movimientos duplicados y liquidaciones vencidas, conservando evidencia reproducible. Mantener las exclusiones del prototipo de 04.

**[SUPUESTO DE PLANIFICACIÓN]** No se comunicó un presupuesto de QA: se propone una futura campaña de **112 horas-persona**, ajustable antes de ejecutar. Son estimaciones de esfuerzo QA, no horas ya consumidas, precio de proyecto ni compromiso de calendario. No incluyen desarrollar el aplicativo, implantar infraestructura productiva o integrar pagos reales. El diseño documental actual no consume ficticiamente este presupuesto de ejecución futura.

Impacto y probabilidad son juicios ordinales ex ante. No se infieren incidentes ni frecuencias observadas de un Gherkin o de la complejidad.

| Valor | Impacto I | Probabilidad estimada P |
|---|---|---|
| 1 | Molestia menor sin afectar operación | Muy improbable con condiciones actuales. |
| 2 | Afectación localizada y reversible | Poco probable. |
| 3 | Degradación significativa / reproceso | Posible. |
| 4 | Fallo grave o pérdida relevante | Probable por complejidad/exposición. |
| 5 | Pérdida financiera, integridad, acceso indebido o flujo esencial comprometido | Muy probable ante condiciones conocidas; no se usa sin justificación concreta. |

`R = I × P`. P1 crítico 20–25; P2 alto 12–19; P3 medio 6–11; P4 bajo 1–5. **Excepción de la skill:** impacto 5 relacionado con dinero, exclusividad o autorización y sin evidencia suficiente de control se escala a P1 aunque R < 20; se conserva R numérico. Estas P1–P4 son prioridades RBT, distintas de P0/P1/P2 de 03/06.

Si un TC cubre varios riesgos, adopta la prioridad más alta. Para evitar un filtro accidental de variantes críticas, se clasifica **toda la plantilla** por el máximo de sus riesgos; cada variante hereda esa prioridad. El esfuerzo se asigna una sola vez por TC en C; repetir una prueba para otro riesgo no duplica su contabilidad. Rondas de carrera, muestras de carga y exploración se contabilizan como esfuerzo, no como nuevos casos de 07.

## B. Matriz de riesgos

| Risk_ID | HU/RF/RNF/DT | Hallazgo | Causa/evento/impacto | I | P | R | Prioridad | Justificación | TC_ID | Control/evidencia esperada |
|---|---|---|---|---:|---:|---:|---|---|---|---|
| RSK-01 | HU-02/03/04A/04B/05; RF-04/06/08/09/11; RNF-01/06; DT-01/02/08 | H02-02/07; H03-01/07; H04-01/03/07; H05-02/07; R2-07 | Redondeo/escala/orden incorrectos → mínimo, máximo original/candidato, pago o devolución incorrectos → pérdida o saldo falso. | 5 | 4 | 20 | P1 | Varias fórmulas y fronteras interactúan con dinero; no hay evidencia de implementación. | TC-007,008,012,014,020,021,022,026,027,028,034,035,053,056,060,068,069,071 | E-API/DATA con decimal exacto, snapshot original/candidato/final, mínimos y sumas; sin pagos parciales. |
| RSK-02 | HU-01/03/04A/05; RF-01/06/07/09/11; RNF-02; DT-04/05 | H01-05; H03-05; H04-05; H05-05/06; L-02 | Check de disponibilidad separado de escritura → dos confirmaciones incompatibles de una pieza o reserva. | 5 | 4 | 20 | P1 | Múltiples sesiones pueden competir; el botón deshabilitado no demuestra exclusión. | TC-004,015,016,023,024,038,039 | E-RACE/DATA: un ganador y solo su dinero; unicidad de dominio con claves distintas. |
| RSK-03 | Todas según POST; RF-06/09/11/12; RNF-03; DT-05 | H03-06; H04-06; H05-06; L-02 | Doble clic, timeout o reinicio → repetir un efecto ya confirmado o reutilizar UUID con otro contenido. | 5 | 4 | 20 | P1 | Camino transversal de resultado incierto y persistencia de claves; recuperación aún no observada. | TC-011,017,025,032,039,042,043,044,048,078 | Un resultado por UUID, comparación normalizada, propietario y resultado terminal durables; E-REC. |
| RSK-04 | HU-03/04B/05; RF-07/08/10/11; RNF-02/06; DT-03/11 | H03-02; H04-02/05; H05-01/03; R2-04 | Hora de llegada/cliente o detector retrasado usado como autoridad → liquidación vencida o recotización prematura. | 5 | 4 | 20 | P1 | Dos calendarios, igualdad, domingo y carrera en vuelo. | TC-018,029,030,031,040,055,077 | E-TIME/RACE: t* servidor, ±1 ms, mes ajustado y bloqueo aun antes de materializar vencimiento. |
| RSK-05 | HU-05; RF-05/10/11; RNF-02/03/04; DT-04/11 | H05-02/03/04/05/06/07 | Devolución por porcentaje, destinatario erróneo o liberación anticipada → dinero/pieza indebidamente entregados. | 5 | 4 | 20 | P1 | Un cierre controla deuda y disponibilidad; dos administradores/replay viejo aumentan exposición. | TC-034,035,036,037,038,039,040,041,057,070,077,080 | Una devolución del ingreso real, titular, administrador y referencia; pieza reservada hasta confirmar. |
| RSK-06 | HU-02/03/04A/04B; RF-03/04/08/12; RNF-02/05; DT-06/07 | H01-06; H02-03/04/05/06; H03-08; H04-04; R2-01/02/03 | Corrección concurrente o precio esperado obsoleto → usar tarifa inexistente/incoherente o reescribir pacto. | 5 | 3 | 15 | P1, escalado | No hay frecuencia observada; es posible por versiones y vista mutable. Impacto financiero 5 sin prueba de control. | TC-006,009,010,019,025,026,027,029,033,049,055,056,062,063,074 | Versión coherente, PRICE_CHANGED exacto, RATE_MISSING salvo protección, snapshots históricos íntegros. |
| RSK-07 | Todas; RF-01/03/05/06/09/11; RNF-04; DT-09 | H01-08; H02-08; H03-07; H04-08; H05-08 | Confiar en rol/actor del body, sesión caducada o clave de otro actor → operación administrativa o financiera no autorizada. | 5 | 3 | 15 | P1, escalado | Dos roles y operaciones sensibles; seguridad no demostrada, acceso indebido tiene I=5. | TC-005,036,046,047,048,071,074,075,079 | 401/403 específicos, propiedad/roles por servidor; ningún movimiento ni cuerpo de otro actor. |
| RSK-08 | HU-01/03/04A/04B/05; RF-02/06/09/11/12; RNF-02/05/06; DT-04/05 | H01-04; H03-04; H04-06; H05-04; L-02 | Fallo entre pago/estado/evento/resultado → confirmación parcial, rollback no probado o reejecución incierta. | 5 | 3 | 15 | P1, escalado | No se conoce implementación; el riesgo depende del límite transaccional, no de un fallo real informado. | TC-001,012,021,026,034,043,044,045,077,078 | E-REC/DATA: unidad atómica; RETRYABLE solo tras rollback; reconciliar ≤10 s desde restablecimiento. |
| RSK-09 | Todas; RF-05/12; RNF-05; DT-06/09 | H02-04; H03-03; H04-08; H05-08; R2-02/05 | Histórico/consulta pierde enlaces o suma precio y pago dos veces → conciliación irreproducible y reproceso grave. | 4 | 3 | 12 | P2 | La base define snapshots y movimientos; su consulta todavía no está verificada. | TC-006,049,050,054,056,057,073 | E-DATA: filtros por intersección, movimiento individual, originales inmutables y referencias navegables. |
| RSK-10 | HU-01/02/03; RF-01/02/03/05; RNF-06; DT-08 | H01-01/02/03/07; H02-01; H03-03; R2-07 | Dominios/textos/documentos/fechas mal validados → datos no utilizables, errores inconsistentes y reproceso. | 3 | 4 | 12 | P2 | Muchos límites y formatos manuales; impacto aquí se limita a datos no financieros (dinero está en RSK-01). | TC-002,003,007,013,052,054,058,059,061,062,063,064,065,066,067,071,076,079 | EP/BVA de DT-08, NFC, certificados obligatorios, datos ficticios y campos específicos en errores. |
| RSK-11 | Todas las listas; RF-01/03/05/07/10/12; RNF-06; DT-08 | R2-07; L-01 | Filtros/offset/defaults incorrectos o uso de páginas mutables como exportación → registros omitidos/repetidos y consulta engañosa. | 3 | 3 | 9 | P3 | Posible al consultar bajo cambios; no se requiere snapshot de exportación en este alcance. | TC-049,073 | P estático con 120 items, límites/defaults/orden; exploración acota L-01 sin prometer exportación consistente. |
| RSK-12 | Todas; RF-10; RNF-06; DT-10/11 | L-03; R2-04 | Latencia alta o detector sin recuperación → operación lenta y cola de obligaciones; no sustituye bloqueo autoritativo. | 4 | 3 | 12 | P2 | Carga, persistencia y recuperación requieren medición separada. No se inventan incumplimientos. | TC-040,043,044,051,075,077 | E-PERF/TIME: objetivos de DT-10, detector ≤60 s y recuperación; integridad no se relaja bajo carga. |
| RSK-13 | HU-01/02/03 y trazas; RF-01/02/03/05; RNF-04/05/06; DT-08/09 | H01-08; H05-08; R2-07 | Texto interpretado o token/PII en evidencias → acceso indebido o exposición evitable de credenciales/datos. | 5 | 2 | 10 | P1, escalado | QA sintética reduce exposición, pero no prueba tratamiento seguro; si hay credenciales, impacto sigue siendo 5. | TC-047,050,072,075 | E-API/UI saneadas; texto literal y NFC; ninguna credencial/body del cliente en trazas. |
| RSK-14 | Transversal; RNF-06; DT-07 | BR-01 de 07 | Clave mal formada y campo omitido al mismo nivel sin orden definido → oráculo 400/422 no determinable para ese compuesto. | 2 | 3 | 6 | P3 | Brecha acotada del contrato de error; no autoriza efectos ni invalida los casos de un defecto aislado. | TC-074/079 cubren vecinos determinados; compuesto BR-01 fuera de 458 | Acordar precedencia entre clave y esquema antes de añadir esa variante; no inventar resultado ni ocultar brecha. |

**Resumen de prioridad de riesgos:** 9 P1 (cinco con R=20 y cuatro escalados), 3 P2, 2 P3, 0 P4. Todo riesgo conserva su I/P/R aun si su prioridad se escala. Los hallazgos iniciales no se reclasifican automáticamente: los de datos no financieros pasan a RSK-10; dinero, exclusividad, autorización y fallos parciales a RSK-01..08/13. El mapa 07 B agrupa los 40 IDs iniciales; esta matriz propaga sus flujos a la campaña.

### B.1 Prioridad definitiva por TC

El máximo de B rige, incluso cuando D.1/D.2 de 07 tengan otra prioridad preliminar. Se aplica a todas sus variantes. Casos sin una coincidencia directa se asignan por riesgo de flujo; la lista completa se contrasta al cerrar el diseño.

| Prioridad final | TC_ID (todas sus variantes) |
|---|---|
| P1 | TC-001, TC-004, TC-005, TC-006, TC-007, TC-008, TC-009, TC-010, TC-011, TC-012, TC-014, TC-015, TC-016, TC-017, TC-018, TC-019, TC-020, TC-021, TC-022, TC-023, TC-024, TC-025, TC-026, TC-027, TC-028, TC-029, TC-030, TC-031, TC-032, TC-033, TC-034, TC-035, TC-036, TC-037, TC-038, TC-039, TC-040, TC-041, TC-042, TC-043, TC-044, TC-045, TC-046, TC-047, TC-048, TC-049, TC-050, TC-053, TC-055, TC-056, TC-057, TC-060, TC-062, TC-063, TC-068, TC-069, TC-070, TC-071, TC-072, TC-074, TC-075, TC-077, TC-078, TC-079, TC-080 |
| P2 | TC-002, TC-003, TC-013, TC-051, TC-052, TC-054, TC-058, TC-059, TC-061, TC-064, TC-065, TC-066, TC-067, TC-073, TC-076 |
| P3 | Ninguno como prioridad máxima; riesgos de esa clase pueden estar cubiertos por casos de mayor prioridad. |
| P4 | Ninguno como prioridad máxima; riesgos de esa clase pueden estar cubiertos por casos de mayor prioridad. |

El detalle de B permite reconstruir Risk_ID por TC; esta vista agrupa el máximo sin duplicar casos.

**Denominadores del alcance determinado:** P1 = 65 plantillas / 338 variantes; P2 = 15 plantillas / 120 variantes; total 80 / 458. Ningún TC tiene P3/P4 como máxima porque los que cubren esos riesgos también cubren otro mayor. BR-01 no está incluido como variante ejecutable; se informa aparte.

## C. Estrategia, secuencia y esfuerzo

API y lectura de persistencia son la base; UI solo para presentación, interacción y renderizado cuando exista. El harness debe poder fijar reloj, detener el detector, crear barreras y cortar la respuesta antes/después de confirmar sin exponer esos controles en el negocio. Una prueba que solo registra HTTP no demuestra atomicidad ni ausencia de duplicación.

| Grupo/flujo (dueño de esfuerzo) | Risk_ID | TC_ID/variantes | Prioridad | Capas/técnicas | Horas estimadas | Dependencias y entorno |
|---|---|---|---|---|---:|---|
| G0 Preparación común | Todos | Fixtures F/R/R600/Q/Tiny/P y DT-10; sin volver a contar casos | Entrada | Semillas, sesiones, reloj, barreras, lectura BD, saneamiento y manifest | 16 | Build/URL y harness disponibles; no incluye desarrollar el aplicativo. |
| G1 Dinero y tarifas | RSK-01/05/06/08 | TC-006,008,009,012,014,019,020,021,022,026,027,028,030,033,034,035,041,053,055,056,057,060,068,069,070,080 | P1 | API/BD; decimal, BVA, EP y DT | 20 | G0; tarifas/versiones controladas, sin reloj del navegador. |
| G2 Carreras y recuperación | RSK-02/03/04/08 | TC-004,010,011,016,017,024,025,031,032,038,039,042,043,044,045,078 | P1 | API/BD; barreras, timeout, replay/reinicio | 20 | G0; pares de actores y control transaccional de QA. |
| G3 Dominios y combinaciones | RSK-01/07/10 | TC-002,003,007,013,052,058,059,061,062,063,064,065,066,067,071,076,079 | P1/P2 según B.1 | API/BD; BVA, EP, matriz de campos y Pairwise | 18 | G0; generación reproducible de payloads/normalización, casos aislados. |
| G4 Estados, consultas y precedencia | RSK-02/04/05/06/09/11/12/14 | TC-001,015,018,023,029,037,040,049,054,073,074,077 | P1/P2 según B.1 | API/BD; transiciones y tablas de decisión | 8 | G0; reloj, estado efectivo/materializado y fixture P estático. |
| G5 Roles, transporte y evidencia segura | RSK-07/09/13 | TC-005,036,046,047,048,050,072,075 | P1 | API/UI si existe/BD; auth, contrato, texto y trazas | 6 | G0; sesiones válidas/vencidas por rol, sin publicar tokens. |
| G6 Rendimiento de referencia | RSK-12 | TC-051 | P2 | API/entorno; carga y percentiles, integridad al finalizar | 4 | Estabilidad funcional previa; perfil DT-10 separado de inyección de fallos. |
| G7 Exploración | RSK-01..10/12/13 | CH-01..CH-08 de 09, referencias a TC sin reejecutarlos mecánicamente | P1/P2 | SBTM/SFDPOT; ocho sesiones de 60 min | 8 | G1/G2 permiten identificar cadenas a investigar; tiempo de sesión incluye su preparación breve y debrief. |
| G8 Investigación, retest y cierre | Según defectos reales | Solo fallos encontrados, sin inventar número | Por severidad/riesgo | Reproducción, evidencia, regresión selectiva, informe | 6 | Tras ejecución real; no duplicar minutos de investigación ya dentro de un charter. |
| G9 Contingencia | Todos | Interrupciones, nuevos hallazgos, deuda no prevista | Según impacto | Reserva controlada | 6 | Consumir con registro del motivo; no es ejecución ficticia. |
| **Total futuro propuesto** | | | | | **112** | 80 TC con un único dueño G1–G6; G0/G7–G9 son actividades adicionales explícitas. |

**Secuencia:** G0 → smoke de flujos P1 con dinero/roles → G1/G2 y subconjuntos críticos G3/G4/G5 → restantes P2 → G6 → charters G7 y retorno a regresión si aparecen hallazgos → G8/cierre. Los grupos se pueden intercalar para reutilizar preparación, pero cada evidencia se liga a variante y build. No se aprueba un flujo si su rama negativa crítica está omitida.

Para TC-004/010/016/024/038 y cada variante TC-031, planificar **50 rondas aisladas de carrera** con barrera real: el ganador es no determinista, los invariantes no lo son. Estas rondas no son 50 casos nuevos ni una probabilidad estadística de ausencia de fallos. En fallo, detener la campaña afectada, guardar secuencia y no encubrirlo mediante nuevas rondas exitosas. TC-044/045/078 incluyen al menos los puntos de fallo descritos, no todos los posibles puntos internos de una implementación inexistente.

Si hay menos de 112 h, reducir alcance **explícitamente**, no convertir NOT_RUN en PASS. Ejecutar primero P1 y coordinar qué P2/P3 se difieren, manteniendo un bloque de exploración de los flujos financieros y capacidad de investigar fallos. No prometer Go con una fracción fija de horas: si no se cumplen los criterios E, el dictamen permanece pendiente o No-Go según evidencia. P1 omitido/BLOCKED no se compensa con muchos casos de datos fáciles. La contingencia puede reasignarse; no oculta desarrollo o retrasos de entorno.

## D. Riesgo residual previsto

No hay mitigación demostrada. **La evaluación actual sigue siendo B.** La columna siguiente es un objetivo cualitativo condicionado, no una nueva puntuación observada ni un descuento automático por tener casos redactados. Mantener impacto y valorar P de nuevo con evidencia y juicio humano al terminar.

| Risk_ID | Riesgo actual | Control requerido | Residual previsto y condición | Evidencia pendiente | Responsable |
|---|---|---|---|---|---|
| RSK-01 | I5/P4/R20, P1 | Decimal y fórmulas correctas, esquemas y precios revalidados | Objetivo P=1 de probabilidad → R5, solo si límites y flujos pasan; impacto 5 permanece. | Casos monetarios y charters CH-01/03/05 | QE + responsable técnico |
| RSK-02 | I5/P4/R20, P1 | Exclusión atómica y unicidad de dominio | Objetivo P=1 → R5 con rondas y persistencia verificadas, sin afirmar imposibilidad de carreras. | E-RACE y CH-02/05 | Responsable técnico + QE |
| RSK-03 | I5/P4/R20, P1 | Clave persistente/propietario y replay terminal | Objetivo P=1 → R5 solo con timeout/reinicio y contenido distinto verificados. | E-REC, CH-04 | Responsable técnico + QE |
| RSK-04 | I5/P4/R20, P1 | Reloj autoritativo, cortes y bloqueo previo a tarifa | Objetivo P=1 → R5 con igualdad y detector atrasado demostrados. | E-TIME, CH-03 | QE + PO para revisión de plazos |
| RSK-05 | I5/P4/R20, P1 | Importe real, titular, admin, referencia y cierre único | Objetivo P=1 → R5 con races/replay viejo y ningún desbloqueo anticipado. | E-DATA/REC, CH-05 | QE + administrador de prueba |
| RSK-06 | I5/P3/R15, P1 escalado | Versión consistente, precio esperado e históricos | Objetivo P=1 → R5 condicionado a candidato no ganador y cambio de día/versiones. | Snapshots, CH-01/02 | Responsable técnico + QE |
| RSK-07 | I5/P3/R15, P1 escalado | Autorización por servidor y propiedad de operación | Objetivo P=1 → R5 con rol/sesión/actor y ausencia de efectos verificados. | E-API/DATA, CH-06 | QE + responsable técnico |
| RSK-08 | I5/P3/R15, P1 escalado | Unidad atómica, reconciliación sin reejecutar incierto | Objetivo P=1 → R5 con rollback probado y confirmación recuperada. | E-REC, CH-04/05 | Responsable técnico + QE |
| RSK-09 | I4/P3/R12, P2 | Historial fiel, enlaces y sumas sin duplicar | Objetivo P=1 → R4 si conciliación por movimiento/cliente/pieza es reproducible. | Historial y CH-07 | QE |
| RSK-10 | I3/P4/R12, P2 | EP/BVA y normalización verificadas | Objetivo P=2 de probabilidad → R6 si no hay fallos de dominio; riesgo de combinaciones no exhaustivas permanece. | Matrices, CH-07 | QE + PO para semántica de muestra |
| RSK-11 | I3/P3/R9, P3 | Paginación estática/filtros y límite L-01 explicado | R6 previsto (P=2) si consultas pasan; no mitiga la ausencia deliberada de snapshot entre páginas. | TC-073 y notas de alcance | QE + PO |
| RSK-12 | I4/P3/R12, P2 | Medición DT-10 y detector/recovery reales | Objetivo P=2 → R8 solo bajo el entorno y carga medidos; sin extrapolar a producción. | E-PERF/TIME, CH-08 | QE rendimiento + responsable técnico |
| RSK-13 | I5/P2/R10, P1 escalado | Texto literal y saneamiento de trazas/evidencias | Objetivo P=1 → R5 con evidencia; no equivale a auditoría de seguridad completa. | E-UI/observación API, CH-06/07 | QE + responsable técnico |
| RSK-14 | I2/P3/R6, P3 | Resolver BR-01 y añadir solo su variante | Sin reducción hasta tener oráculo; luego revalorar, no asumir cierre automático. | Decisión de contrato pendiente | PO/Tech Lead según alcance de error |

En esta tabla «P=1/P=2 de probabilidad» significa **valor numérico 1/2 de P**, no prioridad RBT. Para evitar confusión, la prioridad actual siempre consta junto a I/P/R; la prioridad residual solo se fijará tras evidencia. Una probabilidad estimada menor nunca autoriza pasar un defecto financiero conocido.

## E. Quality Gates y decisión

### Entrada a la ejecución futura

1. Quality Gate 2 autorizado expresamente; entorno/build identificados e implementación disponible. La conformidad documental del usuario no es un PASS de ejecución.
2. Fixtures sintéticos, sesión por rol, aislamiento, lectura de persistencia, reloj/barreras/inyección y recuperación disponibles; no exponerlos como endpoints de negocio.
3. 07 congelado para esa campaña, prioridades B.1 y manifest variante/build; confirmar presupuesto y responsabilidades.
4. Resolver BR-01 si se incorpora su caso compuesto, o registrar que está fuera del alcance determinado de 458. No hay impedimento de oráculo para los 458 ya diseñados; sí hay dependencia de entorno.

### Salida y criterio Go/No-Go

- **GO** únicamente después de ejecución: 100 % de variantes P1 del alcance ejecutadas y PASS, 100 % P2 ejecutadas con evidencia suficiente y sin defecto crítico/alto abierto; cualquier excepción no financiera exige aceptación de riesgo explícita del usuario/PO, identificada por caso/build/impacto. No se considera una excepción implícita por tiempo.
- Todas las rondas de carrera planificadas deben cumplir los invariantes; la evidencia debe demostrar cero doble compromiso, cobro o devolución, cero efecto parcial y ningún saldo/precio incorrecto. Un solo fallo crítico basta para No-Go, aunque luego no se reproduzca.
- RNF y DT-10/11 evaluados dentro del entorno definido: p95 GET ≤500 ms, p95 POST ≤1000 ms, p99 ≤2000 ms, 5xx ≤1 % en la carga contratada; detector ≤60 s y reconciliación ≤10 s desde restablecimiento. Pruebas de carga y fallos se reportan separadas. No modificar los SLA para obtener Go.
- Historial/snapshots/referencias y roles con evidencia saneada; ningún bug crítico/alto abierto o inexplicado. Inmutabilidad y titularidad verificadas, no solo HTTP 2xx.
- P3/P4 no ejecutados, BR-01 y límites L-01..03 deben quedar declarados; aceptación de riesgo explícita si se solicita Go con un diferimiento permitido. Esta campaña no autoriza producción ni pagos reales.
- **NO-GO obligatorio** ante precio/saldo/devolución incorrectos, duplicidad, doble adjudicación, liberación anticipada, aceptación de liquidación vencida, autorización indebida, cambios parciales o evidencia de integridad insuficiente. No hay exención tácita por ser prototipo.
- **NOT_RUN/BLOCKED/SKIPPED no son PASS**. Reportar cobertura ejecutada = variantes con resultado terminal / variantes del alcance congelado; conformidad = PASS / ejecutadas con resultado de prueba. Mostrar denominadores y cada estado por separado. Un fallo no se excluye del denominador porque luego se haya corregido: conservar intentos/builds y resultado de retest.

**Estado presente:** PENDIENTE DE EJECUCIÓN. No procede emitir Go ni No-Go por resultados inexistentes. El Gate 2 pausa antes de Fase 5; la falta de build es dependencia declarada, no un fallo funcional observado.

## F. Resumen ejecutivo

Prioridad máxima a integridad monetaria, exclusividad, idempotencia, reloj/vencimientos, devolución y autorización. Hay **9 riesgos P1**, incluyendo cuatro escalados por impacto 5 sin evidencia, y **3 P2**. Se propone una campaña futura de **112 h**, de las que **8 h** corresponden a charters SBTM de 09, ya incluidas en el total. La ampliación de R2-07 transforma la deuda de diseño en casos concretos; el cumplimiento funcional sigue sin demostrar.

El plan mantiene separados riesgo actual, residual previsto y resultados futuros. Se difieren únicamente la ambigüedad acotada BR-01 y capacidades fuera de alcance (exportación consistente, producción y pagos reales). El presupuesto se revisará con disponibilidad de entorno y capacidad real del equipo; no se afirma haber ejecutado ni aprobado ningún caso.
