# Aurum — Auditoría inicial de historias de usuario

**Fecha:** 22/12/2026, America/Lima.  
**Versión:** 1.0 — propuesta para revisión del usuario.  
**Alcance:** HU-01 a HU-05 de `02_historias_usuario_base_aurum.md`, contrastadas con `01_requerimientos_aurum.md`, ambos versión 1.0 del 21/12/2026.  
**Protocolo aplicado:** `[material del curso consultado localmente, no redistribuido]`, skill `auditar-hu`. Se encontró fuera de este directorio; no se sustituyó por la variante CODEX local.  
**Estado:** auditoría documental terminada; refinamiento y decisiones pendientes. No se ha desarrollado el aplicativo ni ejecutado pruebas sobre un sistema.

## 1. Dictamen y marco RISEN

Las cinco historias aportan valor y cubren nominalmente RF-01 a RF-12, pero ninguna está lista para un compromiso de Sprint sin refinamiento. Las omisiones más graves afectan el precio tras la protección, la frontera del vencimiento definitivo, la exclusividad de la pieza y la devolución única del importe realmente recibido. Una mención de un RF en la trazabilidad no equivale a criterios suficientes para comprobarlo.

Los hallazgos describen defectos de especificación y riesgos potenciales; no demuestran fallos de una implementación. Las narrativas y los escenarios siguientes son propuestas para revisión, no una nueva línea base aprobada.

| Elemento RISEN | Aplicación en esta auditoría |
|---|---|
| R — Rol | Principal QE con perspectiva de integridad financiera y Shift-Left; cuestionar vacíos antes de desarrollar. |
| I — Instrucciones | Auditar todas las HU contra RN, RF, alcance y propuestas RNF; evaluar INVEST, ambigüedad, dependencias, finanzas, concurrencia, idempotencia y bordes. |
| S — Secuencia | Por cada HU: 1) scorecard INVEST; 2) matriz de hallazgos; 3) cuatro preguntas Three Amigos, dos PO y dos Tech Lead; 4) narrativa, restricciones y Gherkin propuestos. Después, consolidar cobertura y decisiones. |
| E — Objetivo esperado | Un informe trazable con riesgos priorizados, preguntas accionables y oráculos de negocio observables que permita revisar y refinar el backlog. |
| N — Límites | Conservar fuentes; no desarrollar; no inventar reglas, SLA, endpoints, códigos HTTP, roles técnicos, mecanismos de bloqueo o contratos de idempotencia confirmados; detenerse para revisión. |

### 1.1 Jerarquía de evidencia y adaptación del protocolo

- **Base:** RN-01 a RN-11 son reglas aprobadas. RF-01 a RF-12 especifican comportamientos funcionales de referencia; si aparece una tensión con una RN, se eleva para decisión, sin resolverla unilateralmente.
- **Propuesto:** RNF-01 a RNF-06 y las convenciones de la sección 5 del requerimiento necesitan aceptación. PEN también está explícito en RF-04; America/Lima como reloj operativo sigue propuesto.
- **Vacío:** ausencia de definición en las fuentes. Las soluciones posibles se presentan como preguntas o recomendaciones, nunca como compromisos existentes.
- La skill pide una HU lista para Sprint, SLA, `idempotency_key` y código exacto de error. La instrucción del usuario impide inventarlos: se conserva la reescritura como borrador, se explicitan los bloqueos y se usan oráculos deterministas de importes, registros y disponibilidad. Quedan pendientes el código, mensaje y transporte de cada error, el SLA y el contrato de identificación/reintento de solicitudes.
- Los ejemplos de la skill sobre biometría, QR, OTP y servicios externos no son requisitos de Aurum. Se cubren entradas, autorización, sesiones y fallos de comunicación aplicables al prototipo; no se agregan pasarelas reales ni otras funciones excluidas.
- No se fija un máximo ni un «umbral de seguridad» monetario inexistente. BVA usa fronteras documentadas y señala los límites pendientes. Un valor de ejemplo de 0.01 g o PEN 0.01 no constituye el mínimo de precisión admitida.

### 1.2 Lectura de etiquetas y prioridades

En Gherkin, `@base` propone criterios derivados de RN/RF; `@propuesta` depende de aceptar RNF o una recomendación; `@convencion_pendiente` depende de la sección 5; `@decision_pendiente` necesita resolver una pregunta adicional. Ninguna etiqueta significa prueba ejecutada. Los escenarios pendientes no deben usarse como contratos confirmados ni automatizarse como aceptación definitiva.

**P0:** resolver antes de implementar el flujo financiero afectado por posibilidad de doble compromiso, cobro, pérdida o devolución indebida. **P1:** resolver antes de aceptar la historia por afectar verificabilidad, datos o trazabilidad. **P2:** mejora de organización o precisión. Son prioridades cualitativas de auditoría, sin probabilidades ni pérdidas cuantificadas inventadas.

`CA-n` identifica el criterio numerado original de cada HU. En los ejemplos todos los clientes, piezas y operaciones son ficticios. Rechazar una operación significa que esa operación no crea pagos, reservas, ventas o devoluciones ni cambia los importes o disponibilidad previos; sí puede existir un registro de intento si se acepta RNF-05.

## 2. Decisiones transversales que bloquean el refinamiento

| ID | Evidencia / problema | Decisión necesaria y responsable | Historias |
|---|---|---|---|
| D-01 | RNF-01 propone decimal y dos decimales de salida; sección 5 propone redondear precio y elevar el mínimo al céntimo. Falta modo de redondeo del precio, precisión de peso/tarifa y orden de operaciones. | PO y Tech Lead: aprobar política monetaria completa, incluyendo cuándo se redondea antes de comparar precios y calcular el 35 %. | HU-01 a HU-05 |
| D-02 | RN-05 excluye domingos y empieza al día siguiente. RF-08 dice «antes» y «después», sin cubrir inequívocamente la igualdad al corte. | PO: aprobar inclusión de todo el sexto día, reloj America/Lima y comportamiento durante el día del adelanto. No excluir feriados adicionales sin modificar la base. | HU-03, HU-04 |
| D-03 | RN-08 dice «después de un mes»; RF-10 dice «al alcanzar»; sección 5 propone misma hora, ajuste al último día y bloqueo dominical. | PO: fijar instante de vencimiento e igualdad, meses cortos/bisiestos y domingo. Tech Lead: fijar reloj y momento autoritativo de validación ante solicitudes en vuelo. | HU-03 a HU-05 |
| D-04 | RN-04 fija mínimo 35 %, sin máximo. Sección 5 propone adelanto menor que total, un pago final y sin abonos intermedios/cancelaciones voluntarias. | PO: aprobar límites y exclusiones propuestos; definir respuesta ante adelanto igual o superior al total y sobrepago de venta/liquidación. | HU-03 a HU-05 |
| D-05 | RNF-02/03 proponen atomicidad y no duplicidad; no hay contrato de solicitud. | Tech Lead: definir identidad y alcance de operación, reintentos, vigencia, reutilización con contenido distinto, solicitudes en curso y recuperación de resultado incierto. `idempotency_key` es una opción a decidir, no un campo confirmado. | Todas; prioridad financiera HU-03 a HU-05 |
| D-06 | RF-03 exige histórico de tarifas; no define corrección de una tarifa del mismo metal/fecha ni selección si hay varias versiones. | PO: aprobar política de corrección y fecha efectiva. Tech Lead: definir selección consistente y vínculo de cada operación con la versión efectivamente usada, sin reescribir históricos. | HU-02 a HU-04 |
| D-07 | Sección 5 propone bloquear recotización si falta tarifa; RF-08 conserva el precio protegido. | PO: ratificar política de ausencia de tarifa y diferenciar venta nueva, reserva nueva, liquidación protegida y no protegida. | HU-02 a HU-04 |
| D-08 | RF-01/02/05 no fijan tamaños, formatos ni dominios completos; RNF-04 propone autorización. | PO: definir talla, valor cero/negativo de piedra, certificados y datos del cliente. Tech Lead: definir validación, permisos y tratamiento seguro de entradas, sin asumir DNI, biometría ni API. | HU-01, HU-03 y consultas HU-02/HU-04/HU-05 |
| D-09 | RNF-05/06 proponen trazas y errores; no hay SLA, carga objetivo ni catálogo de errores. | PO y Tech Lead: acordar mensajes/códigos según interfaz, campos de auditoría, acceso/retención y objetivos de latencia con carga y percentil. No se asignan milisegundos, HTTP ni tiempo de reintento en este informe. | Todas |
| D-10 | RN-06 fija la piedra; no se regula editar peso/materiales/documentación de una pieza comprometida. | PO: decidir si se permiten correcciones y cómo preservar el precio pactado. Tech Lead: conservar los componentes utilizados exigidos por RF-04, sin recalcular operaciones históricas desde datos mutables. | HU-01 a HU-04 |
| D-11 | RF-10 exige identificar el vencimiento, sin periodicidad; RF-11 exige confirmar devolución, sin prueba de confirmación definida. | PO: definir quién confirma y con qué evidencia ficticia. Tech Lead: definir detección y recuperación; no asumir un proceso programado, proveedor de pago ni confirmación por un simple clic. | HU-05 |

## 3. HU-01 — Registrar y consultar anillos de compromiso

### Paso 1. Scorecard INVEST de la historia original

| Criterio | Nota / 5 | Evaluación |
|---|---|---|
| I — Independiente | 4 | Es la base del inventario; puede entregar valor sin pagos, aunque registro, certificados y consulta comparten datos. |
| N — Negociable | 4 | Describe propósito sin tecnología; los materiales sí son una restricción aprobada. |
| V — Valiosa | 5 | Identifica la pieza única que sustenta disponibilidad y precio. |
| E — Estimable | 3 | «Información inválida» no determina formatos, límites, documentación mínima ni permisos; no permite acotar validación y almacenamiento. |
| S — Pequeña | 3 | Mezcla alta, asociación documental y consulta; conviene evaluar cortes verticales de alta con consulta básica y documentación. |
| T — Testable | 2 | Faltan unicidad explícita, peso > 0, resultados ante errores y comparación de altas simultáneas; «certificados correspondientes» es insuficiente como oráculo. |

### Paso 2. Matriz de vacíos y ambigüedades

| ID Hallazgo | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido |
|---|---|---|---|---|
| H01-01 | Ambigüedad / regla inexacta | CA-1, CA-4: «peso», «información inválida» | **P1:** omite peso neto > 0 y unicidad; bases inválidas contaminan valoración y disponibilidad. | RF-01; RN-03 |
| H01-02 | Ambigüedad / regla inexacta | CA-2: «certificados correspondientes» | **P1:** puede exigir un certificado de piedra cuando se admite garantía, o no guardar referencias. | RF-02; RN-03 |
| H01-03 | Excepciones omitidas | CA-1, CA-4 | **P1:** no define rechazo de código ya existente ni metal fuera de alcance; podría aceptar otra aleación. | RF-01; RN-01 |
| H01-04 | Excepciones omitidas | CA-1, CA-2 | **P1:** fallo al asociar documentación puede dejar una pieza incompleta; no se decide si el alta exige ambas referencias. | RF-01/02; RNF-06 propuesto; D-08 |
| H01-05 | Concurrencia e idempotencia | CA-1 | **P1:** dos sesiones dan de alta el mismo código; un reintento tras perder respuesta puede duplicar piezas. Unicidad debe mantenerse aunque el contrato de replay no exista. | RN-03; RF-01; RNF-02 como extensión propuesta al alta |
| H01-06 | Concurrencia / datos mutables | CA-3 | **P0:** consulta desactualizada o cambios de peso usados luego para vender pueden desalinear precio y pieza; la consulta no debe autorizar por sí sola una venta. Edición no está en alcance confirmado. | RF-04/06/09; D-10 |
| H01-07 | Fronteras de datos | CA-1, CA-4 | **P1:** no hay dominio de talla, precisión/máximos de peso, longitud/normalización del código ni validez del valor de piedra (cero/negativo). No se pueden inventar límites. | RF-01; RNF-01/06 propuestos; D-01/08 |
| H01-08 | Seguridad | CA-1 a CA-3 | **P1:** no se concreta autorización ni tratamiento de descripciones/referencias manipuladas; exposición o alteración de inventario. | RNF-04 propuesto; D-08/09 |

### Paso 3. Preguntas Three Amigos

1. **PO — Q01-PO1:** ¿Qué valores y precisión admite la talla y el peso, qué longitudes/normalización tiene el código y puede la piedra tener valor cero? Definir mínimos, máximos y obligatoriedad sin cambiar RF-01.
2. **PO — Q01-PO2:** ¿El alta debe exigir desde el inicio la referencia del certificado del metal y una certificación o garantía de piedra? ¿Se permiten correcciones posteriores con piezas reservadas o vendidas y qué datos quedan preservados (D-10)?
3. **Tech Lead — Q01-TL1:** ¿Cómo se garantizará un solo anillo por código ante altas simultáneas y reintentos, y qué resultado recuperará quien pierda la respuesta tras un alta confirmada?
4. **Tech Lead — Q01-TL2:** ¿Qué permisos y validaciones se aplicarán a alta, consulta y referencias documentales, y qué códigos/mensajes observables y objetivo de respuesta se acordarán (D-08/09)?

### Paso 4. Reescritura propuesta

**Como** responsable de inventario, **quiero** registrar y consultar una pieza única de oro 18K o plata 950 con peso neto, talla, piedra y referencias documentales, **para** disponer de una base identificable y verificable para su comercialización.

**Base:** código único, metal permitido, peso neto > 0 y campos de RF-01; certificado del metal y certificación **o** garantía de la piedra; mostrar estuche con iluminación y bolsa elegante, incluidos sin cargos separados (RN-01/02/03; RF-01/02). **Pendiente:** D-01/08/09/10; permisos RNF-04 y comportamiento sin alta parcial RNF-06 requieren aprobación. RNF-03 enumera pagos, no altas: extender replay al alta es recomendación. SLA y contrato de error/idempotencia no definidos. La narrativa permanece pendiente de refinamiento.

```gherkin
Feature: HU-01 Inventario identificable y documentado

  @base @RF_01 @RF_02
  Scenario: H01-S1 Registrar y consultar una pieza completa
    Given no existe un anillo con código "A-001"
    When registro "A-001" de oro 18K con talla 16 y peso neto 5.00 gramos
      And registro piedra natural "diamante" con valor PEN 500.00
      And asocio la referencia "MET-001" del certificado del metal
      And asocio la referencia "GAR-001" de la garantía de la piedra
    Then existe exactamente un anillo con código "A-001"
      And su consulta conserva los valores y ambas referencias registradas
      And muestra estuche con iluminación y bolsa elegante incluidos

  @base @RF_01
  Scenario Outline: H01-S2 Frontera del peso neto
    Given un código nuevo y los demás datos completos de una pieza de plata 950
    When intento registrarla con peso neto <peso> gramos
    Then el número de anillos creados es <altas>
    Examples:
      | peso  | altas |
      | -0.01 | 0     |
      | 0.00  | 0     |
      | 0.01  | 1     |

  @base @RF_01
  Scenario Outline: H01-S3 Rechazar duplicidad o metal excluido
    Given existe un anillo "A-001" y no existe "A-002"
    When intento un alta con código <codigo> y metal <metal>
      And los demás datos satisfacen RF-01 y RF-02
    Then se crean 0 anillos adicionales
      And el registro previo de "A-001" conserva todos sus valores
    Examples:
      | codigo | metal    |
      | A-001  | oro 18K  |
      | A-002  | oro 14K  |
      | A-002  | platino  |

  @base @propuesta @RF_01
  Scenario: H01-S4 Alta simultánea y repetición tras respuesta perdida
    Given no existe "A-003"
    When dos sesiones intentan registrar simultáneamente "A-003"
      And una pierde su respuesta y repite el alta con los mismos datos
    Then existe exactamente un anillo "A-003"
      And existe como máximo un alta confirmada de esa pieza

  @propuesta @RNF_04 @RNF_06
  Scenario: H01-S5 Intento de alta sin autorización
    Given un usuario sin permiso de alta según la matriz pendiente de aprobación
    When intenta registrar una pieza nueva
    Then se crean 0 piezas y 0 asociaciones documentales
```

**BVA pendiente:** talla, longitud de código, máximos/precisión de peso y valor de piedra. Para cada límite aprobado se añadirá mínimo − unidad admitida, mínimo, máximo y máximo + unidad admitida. No se presume 0.01 g como resolución. El resultado de H01-S4 sobre unicidad deriva de RF-01; el replay y su respuesta requieren Q01-TL1. La matriz de permisos de H01-S5 aún no existe.

## 4. HU-02 — Actualizar la cotización y calcular el precio

### Paso 1. Scorecard INVEST de la historia original

| Criterio | Nota / 5 | Evaluación |
|---|---|---|
| I — Independiente | 3 | El cálculo depende de características de HU-01; el histórico se comparte con operaciones posteriores. |
| N — Negociable | 4 | Permite negociar la interfaz y el mantenimiento manual sin alterar la fórmula aprobada. |
| V — Valiosa | 5 | Evita precios erróneos y cobro duplicado de costos incluidos. |
| E — Estimable | 2 | Sin política de versión diaria, precisión ni tratamiento de tarifa ausente no se dimensionan reglas ni conservación histórica. |
| S — Pequeña | 2 | Une administración de tarifas, valoración y consulta histórica; evaluar separar mantenimiento de tarifas de valoración con evidencia de componentes. |
| T — Testable | 2 | No exige fecha, positividad, PEN, desglose ni preservación exacta tras cambiar tarifas; faltan ejemplos de cálculo. |

### Paso 2. Matriz de vacíos y ambigüedades

| ID Hallazgo | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido |
|---|---|---|---|---|
| H02-01 | Ambigüedad / regla inexacta | CA-1: «correspondiente a cada metal» | **P1:** falta fecha, positividad y separación oro 18K/plata 950; usar tarifa de otro metal altera el precio. | RF-03; RN-02 |
| H02-02 | Ambigüedad / regla inexacta | CA-2, CA-3 | **P0:** no concreta peso neto × tarifa + piedra, PEN ni desglose; podría cobrar mano de obra o empaques dos veces. | RN-02; RF-04 |
| H02-03 | Excepciones omitidas | CA-1, CA-2 | **P0:** tarifa inexistente puede interpretarse como cero o usar un día anterior sin autorización; falta decidir el bloqueo propuesto. | RF-03/04; sección 5; D-07 |
| H02-04 | Excepciones omitidas | CA-4 | **P0:** «historial» no impide recalcular reservas/ventas anteriores al cambiar tarifa o piedra; se pierde el pacto económico. | RN-11; RF-03/04/12; D-10 |
| H02-05 | Concurrencia | CA-1, CA-2 | **P0:** actualización simultánea con cálculo/reserva puede mezclar tarifa mostrada y aplicada; falta selección coherente y evidencia de versión usada. | RF-04; RNF-02/05 propuestos; D-06 |
| H02-06 | Concurrencia e idempotencia | CA-1, CA-4 | **P1:** doble guardado, correcciones concurrentes y respuesta perdida pueden crear tarifas competidoras; no se define la tarifa vigente por fecha. | RF-03; D-05/06; replay de tarifas como extensión propuesta |
| H02-07 | Fronteras de datos | CA-1, CA-2 | **P0:** cero/negativo, decimales extensos, fechas inválidas o límites numéricos indefinidos; divergencias de céntimos alteran mínimo y saldo. | RF-03; RNF-01/06 propuestos; D-01 |
| H02-08 | Seguridad | CA-1, CA-4 | **P1:** no concreta quién corrige tarifas ni cómo se audita el cambio y protege el histórico. | RN-11; RF-12; RNF-04/05 propuestos; D-09 |

### Paso 3. Preguntas Three Amigos

1. **PO — Q02-PO1:** ¿Se puede corregir una tarifa del mismo metal y fecha o registrar fechas futuras/anteriores? ¿Qué tarifa rige una operación nueva cuando hubo corrección, conservando lo ya pactado?
2. **PO — Q02-PO2:** ¿Se aprueban D-01 y D-07? Precisar redondeo del precio, precisión de gramos/tarifa y bloqueo ante tarifa ausente, diferenciando nuevas ventas de liquidaciones protegidas.
3. **Tech Lead — Q02-TL1:** ¿Cómo se seleccionará una única versión coherente de tarifa y componentes si se actualizan mientras se confirma una reserva/venta, y cómo se enlazará esa evidencia al histórico?
4. **Tech Lead — Q02-TL2:** ¿Qué semántica tendrán reintentos y correcciones concurrentes de tarifas, con qué permisos, errores y objetivo medible de respuesta (D-05/06/09)?

### Paso 4. Reescritura propuesta

**Como** administrador comercial, **quiero** mantener tarifas positivas por fecha y metal y consultar el precio desglosado en PEN de cada pieza, **para** ofrecer importes reproducibles y conservar los componentes usados en operaciones previas.

**Base:** `P = peso_neto × tarifa_del_metal + valor_piedra`; mano de obra incluida en tarifa; certificados, estuche y bolsa sin recargos; tarifa y componentes usados preservados en reserva/venta e histórico (RN-02/11; RF-03/04/12). La tarifa de oro no modifica la de plata. **Pendiente:** D-01/06/07/09/10; RNF-01/02/04/05/06; extensión de replay al mantenimiento de tarifas. No hay SLA, modo de versionado ni catálogo de error confirmados.

```gherkin
Feature: HU-02 Tarifas y valoración reproducible

  @base @RF_03 @RF_04
  Scenario: H02-S1 Calcular y desglosar sin recargos
    Given una pieza de oro 18K de peso neto 5.00 gramos y piedra de PEN 500.00
      And la tarifa de oro 18K de la fecha consultada es PEN 200.00 por gramo
    When consulto el precio de esa pieza para esa fecha
    Then el componente del metal es PEN 1000.00
      And el componente de la piedra es PEN 500.00
      And el precio total es PEN 1500.00
      And el cargo adicional por mano de obra, certificados y empaque es PEN 0.00

  @base @RF_03
  Scenario Outline: H02-S2 Frontera de tarifa positiva
    Given no hay tarifa de plata 950 para la fecha elegida
    When intento registrar la tarifa <tarifa> PEN por gramo para plata 950
    Then se registran <altas> tarifas para ese metal y fecha
      And las tarifas de oro 18K no cambian
    Examples:
      | tarifa | altas |
      | -0.01  | 0     |
      | 0.00   | 0     |
      | 0.01   | 1     |

  @propuesta @convencion_pendiente @RF_04
  Scenario: H02-S3 Cotización nueva sin tarifa del día
    Given una pieza de oro 18K sin tarifa de ese metal para la fecha consultada
    When solicito una nueva cotización para esa fecha
    Then no se emite un precio comercial para esa fecha
      And no se sustituye la tarifa faltante por cero ni por una fecha anterior
      And se crean 0 reservas, 0 pagos y 0 ventas

  @base @RF_03 @RF_04 @RF_12
  Scenario: H02-S4 Preservar una operación previa ante otra tarifa
    Given una reserva con tarifa usada PEN 200.00 y precio original PEN 1500.00
      And componentes conservados de metal PEN 1000.00 y piedra PEN 500.00
    When se registra una tarifa de oro de PEN 250.00 para una fecha posterior
    Then el histórico de esa reserva conserva tarifa PEN 200.00 y precio original PEN 1500.00
      And conserva metal PEN 1000.00 y piedra PEN 500.00

  @propuesta @decision_pendiente @RF_03 @RF_04 @RNF_02
  Scenario: H02-S5 Coherencia al cambiar una tarifa durante una operación
    Given una pieza de oro 18K de 5.00 gramos con piedra de PEN 500.00
      And dos versiones candidatas de tarifa del mismo día de PEN 200.00 y PEN 250.00
    When una operación confirma precio mientras se corrige la tarifa
    Then la tarifa registrada y el precio pertenecen a una sola de estas parejas
      | tarifa | metal   | piedra | total   |
      | 200.00 | 1000.00 | 500.00 | 1500.00 |
      | 250.00 | 1250.00 | 500.00 | 1750.00 |
      And la pareja seleccionada se conserva en el histórico

  @propuesta @decision_pendiente
  Scenario: H02-S6 Repetir un guardado de tarifa después de perder la respuesta
    Given un guardado de tarifa confirmado y una respuesta perdida
    When se reintenta esa misma operación según el contrato que se acuerde
    Then el número de cambios efectivos atribuibles a esa operación es 1
      And las operaciones históricas anteriores mantienen sus importes
```

**BVA pendiente:** máximo y precisión de tarifa/peso, fechas admitidas y casos de redondeo a medio céntimo. H02-S5 define coherencia, no cuál versión debe ganar: D-06 debe resolver ese oráculo antes de cerrar la aceptación. H02-S6 no presume que dos solicitudes de contenido igual sean necesariamente la misma intención.

## 5. HU-03 — Reservar un anillo mediante adelanto

### Paso 1. Scorecard INVEST de la historia original

| Criterio | Nota / 5 | Evaluación |
|---|---|---|
| I — Independiente | 2 | Requiere inventario, tarifa/precio y datos del cliente; debe entregar reserva y adelanto coherentes, no tareas técnicas aisladas. |
| N — Negociable | 4 | El valor está claro y deja abierta la solución; 35 % y exclusividad son reglas fijas de negocio. |
| V — Valiosa | 5 | Protege el compromiso comercial y evita adjudicar la misma pieza a varios clientes. |
| E — Estimable | 2 | Sin redondeo, instante de vencimiento, contrato de repetición ni relación cliente-operación precisa no se dimensionan excepciones y consistencia. |
| S — Pequeña | 2 | Combina cliente, dinero, disponibilidad y dos calendarios; precisar primero el flujo mínimo completo y sus bordes, sin separar la integridad financiera. |
| T — Testable | 2 | «Un mes», «seis días» y «hasta que se libere» no bastan para probar cortes; faltan mínimo exacto, rechazo sin efecto y carreras. |

### Paso 2. Matriz de vacíos y ambigüedades

| ID Hallazgo | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido |
|---|---|---|---|---|
| H03-01 | Ambigüedad / regla inexacta | CA-2: «al menos el 35 %» | **P0:** no concreta base y redondeo; un céntimo por debajo puede aceptarse. Tampoco hay máximo aprobado; pago igual al total requiere D-04. | RN-04; RF-06; RNF-01 y sección 5 propuestos |
| H03-02 | Ambigüedad / regla inexacta | CA-4 | **P0:** no excluye expresamente domingos ni empieza al día siguiente; «un mes» puede convertirse en 30 días o liberar al terminar la protección. | RN-05/07/08; RF-07; D-02/03 |
| H03-03 | Excepciones omitidas | CA-1, CA-3 | **P1:** no enumera nombre, documento, teléfono y correo ni vínculo del adelanto con cliente/reserva; datos incompletos dificultan devolución. | RN-10/11; RF-05/12 |
| H03-04 | Excepciones omitidas | CA-1 a CA-3 | **P0:** fallo después de registrar adelanto o disponibilidad deja dinero sin reserva o pieza ocupada sin operación completa; falta recuperación de resultado incierto. | RF-06; RNF-02/06 propuestos |
| H03-05 | Concurrencia | CA-1, CA-5 | **P0:** dos reservas o reserva/venta simultáneas pueden confirmar dos compromisos si solo se consulta disponibilidad antes de actuar. | RN-09; RF-06/07/09; RNF-02 propuesto |
| H03-06 | Concurrencia e idempotencia | CA-2, CA-3 | **P0:** doble clic/reintento tras timeout puede registrar dos adelantos o dos reservas; faltan identidad, resultado recuperable y política de contenido distinto. | RNF-03 propuesto; RF-06/12; D-05 |
| H03-07 | Fronteras de datos y seguridad | CA-1 a CA-3 | **P0:** adelanto negativo, saldo negativo, precisión excesiva o importe/precio manipulado; no hay validación ni permisos concretos para registrar el pago ficticio. | RF-04/05/06; RNF-01/04/06 propuestos; D-01/04/08 |
| H03-08 | Ambigüedad / alcance | CA-5: «no se puede ofrecer» | **P1:** puede interpretarse como ocultar el inventario, algo no exigido; la base prohíbe otra reserva/venta. Falta explicitar fechas mostradas y datos económicos históricos. | RN-07/09/11; RF-04/07/12 |

### Paso 3. Preguntas Three Amigos

1. **PO — Q03-PO1:** ¿Se aprueba que el mínimo sea el 35 % del precio ya redondeado, elevado al céntimo, y que el adelanto sea menor al total? Para PEN 1000.01, ¿se confirma mínimo PEN 350.01? Decidir pago total, exceso y abonos intermedios (D-01/04).
2. **PO — Q03-PO2:** ¿Se aprueban las convenciones de D-02/03 y la reserva durante devolución pendiente? Confirmar fechas/hora, igualdad al corte, meses cortos y domingo; precisar que «no ofrecer» significa impedir otra reserva/venta, sin imponer ocultamiento.
3. **Tech Lead — Q03-TL1:** ¿Qué unidad atómica garantiza cliente vinculado, reserva, adelanto, componentes del precio y disponibilidad ante fallo y carreras reserva/reserva o reserva/venta, y cómo se revalida tarifa/precio al confirmar?
4. **Tech Lead — Q03-TL2:** ¿Qué identifica un mismo intento de reserva/adelanto, cuánto dura, cómo se recupera tras timeout y qué ocurre al reutilizar su identidad con otro cliente/importe? Definir también permisos, errores y objetivo de respuesta (D-05/08/09).

### Paso 4. Reescritura propuesta

**Como** vendedor, **quiero** reservar una pieza disponible para un cliente identificado registrando el adelanto y los componentes del precio original, **para** asegurar exclusividad y conocer saldo y plazos sin compromisos incompatibles.

**Base:** datos de cliente RN-10; adelanto `A ≥ 0.35 × P0`; saldo inicial `P0 − A`; preservar tarifa, peso/componente del metal y piedra utilizados; cambiar disponibilidad solo si finaliza correctamente; contar seis días desde el día siguiente excluyendo domingos; el fin de protección no libera la pieza; mostrar ambos vencimientos (RN-04/05/07/08/09/10/11; RF-04/05/06/07/12). La ecuación del saldo no autoriza sobrepagos: el máximo sigue pendiente.

**Propuesta condicionada:** con D-01/04 aceptadas, `Amin = ceil(100 × 0.35 × P0) / 100`, `Amin ≤ A < P0` y `saldo ≥ 0`. America/Lima, fin del sexto día, ajuste de mes y estados de sección 5 pendientes. RNF-02/03 proponen atomicidad y una sola operación ante repetición; RNF-04/05/06 proponen permisos, trazas y rechazo sin efectos parciales. D-05 debe definir el mecanismo, sin imponer `idempotency_key`. SLA y errores pendientes.

```gherkin
Feature: HU-03 Reserva exclusiva mediante adelanto

  @base @RF_04 @RF_05 @RF_06 @RF_07 @RF_12
  Scenario: H03-S1 Reservar con precio y saldo conservados
    Given una pieza disponible de oro 18K de 5.00 gramos
      And tarifa usada PEN 200.00 por gramo y piedra PEN 500.00
      And el cliente ficticio "C-001" tiene nombre, documento, teléfono y correo registrados
    When registro para "C-001" una reserva con adelanto PEN 525.00
    Then existe una reserva de esa pieza vinculada a "C-001"
      And existe un adelanto PEN 525.00 vinculado a esa reserva
      And el precio original es PEN 1500.00 y el saldo inicial es PEN 975.00
      And se conservan tarifa PEN 200.00, metal PEN 1000.00 y piedra PEN 500.00
      And la pieza queda reservada exclusivamente para "C-001"
      And se muestran las fechas de fin de protección y vencimiento definitivo

  @propuesta @convencion_pendiente @RF_06
  Scenario Outline: H03-S2 Adelanto en el mínimo redondeado y en el máximo propuesto
    Given una pieza disponible con precio original PEN 1000.01
      And D-01 y D-04 han sido aceptadas con mínimo PEN 350.01 y adelanto menor al total
    When intento reservar con adelanto PEN <adelanto>
    Then se crean <reservas> reservas y <pagos> adelantos
      And el saldo de la reserva creada es <saldo>
    Examples:
      | adelanto | reservas | pagos | saldo          |
      | 350.00   | 0        | 0     | no hay reserva |
      | 350.01   | 1        | 1     | PEN 650.00     |
      | 1000.00  | 1        | 1     | PEN 0.01       |
      | 1000.01  | 0        | 0     | no hay reserva |
      | 1000.02  | 0        | 0     | no hay reserva |

  @base @RF_07
  Scenario: H03-S3 No reservar una pieza ya reservada
    Given una pieza reservada para "C-001" con adelanto PEN 525.00
    When intento crear otra reserva de esa pieza para "C-002"
    Then se crean 0 reservas y 0 adelantos adicionales
      And la pieza sigue reservada para "C-001"
      And su adelanto permanece en PEN 525.00

  @propuesta @RNF_02 @RF_06 @RF_07 @RF_09
  Scenario Outline: H03-S4 Dos intenciones incompatibles sobre una pieza
    Given una pieza disponible
    When llegan simultáneamente una reserva y <otra_operacion> de esa pieza
    Then exactamente una de las dos intenciones queda confirmada
      And se registra dinero solo para la intención confirmada
      And la pieza tiene un único compromiso comercial resultante
    Examples:
      | otra_operacion |
      | otra reserva   |
      | venta directa  |

  @propuesta @RNF_03
  Scenario: H03-S5 Doble clic y reintento de la misma reserva tras timeout
    Given una intención de reserva identificada según el contrato pendiente D-05
    When se envía dos veces y se pierde la respuesta de confirmación
      And se reintenta la misma intención
    Then existe exactamente una reserva atribuible a esa intención
      And existe exactamente un adelanto por su importe original
      And el saldo no descuenta el adelanto más de una vez

  @propuesta @RNF_02 @RNF_06
  Scenario: H03-S6 Fallo antes de la confirmación completa
    Given una pieza disponible y ninguna reserva ni adelanto de la intención evaluada
    When falla el registro antes de confirmar de forma completa la reserva y el adelanto
    Then existen 0 reservas confirmadas y 0 adelantos confirmados de esa intención
      And la pieza sigue disponible

  @base @convencion_pendiente @RF_07
  Scenario: H03-S7 Mostrar seis días excluyendo el domingo
    Given un adelanto registrado el 21 de diciembre de 2026 a las 10:00 en America/Lima
      And se ha aceptado la inclusión de todo el sexto día de atención
    When consulto los plazos de la reserva
    Then los seis días contados son 22, 23, 24, 25, 26 y 28 de diciembre de 2026
      And la protección incluye hasta el fin del 28 de diciembre de 2026
      And el 27 de diciembre no se cuenta por ser domingo
      And el vencimiento definitivo propuesto es el 21 de enero de 2027 a las 10:00 en America/Lima

  @base @RF_07
  Scenario: H03-S8 El fin de protección no libera la pieza
    Given una reserva que ya terminó su protección de precio pero no ha vencido definitivamente
    When consulto disponibilidad e intento otra reserva de la misma pieza
    Then la pieza sigue reservada para su titular
      And se crean 0 reservas y 0 adelantos para el nuevo intento
```

**BVA pendiente:** adelanto negativo/cero y precisión excesiva, límites máximos de importes, obligatoriedad/formato del cliente y cambio de tarifa entre consulta y confirmación. Para precio positivo, adelanto cero/negativo no satisface RN-04. H03-S2 no usa un umbral adicional de seguridad porque no existe en la base. El rechazo propuesto de pago total no crea automáticamente una venta directa: ese comportamiento requiere decisión del PO.

## 6. HU-04 — Registrar una venta o liquidar una reserva

### Paso 1. Scorecard INVEST de la historia original

| Criterio | Nota / 5 | Evaluación |
|---|---|---|
| I — Independiente | 2 | Depende de inventario, precio, cliente y reserva; el camino de venta directa puede separarse de liquidación. |
| N — Negociable | 4 | Conserva flexibilidad de solución, pero «si corresponde» no puede sustituir RN-06. |
| V — Valiosa | 5 | Completa ingresos e inventario con el precio correcto. |
| E — Estimable | 1 | Faltan fórmula de máximo, tarifa ausente, igualdad temporal, titularidad, sobrepagos y resolución de carreras de pago/vencimiento. |
| S — Pequeña | 1 | Abarca venta nueva y liquidación con dos regímenes de precio, pagos y registro histórico; proponer HU-04A venta directa y HU-04B liquidación con invariantes compartidos. |
| T — Testable | 2 | «Saldo correspondiente» y «actualiza si corresponde» no dan oráculo de importe; faltan subida, igualdad, bajada y vencimiento definitivo. |

### Paso 2. Matriz de vacíos y ambigüedades

| ID Hallazgo | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido |
|---|---|---|---|---|
| H04-01 | Ambigüedad / regla inexacta | CA-2, CA-3 | **P0:** no expresa mayor entre precio original y recalculado, piedra fija y descuento del adelanto; puede disminuir indebidamente el precio o cobrar el total dos veces. | RN-06; RF-08 |
| H04-02 | Ambigüedad / regla inexacta | CA-2: «reserva vigente» | **P0:** no distingue protección de precio de vigencia de reserva ni igualdad al corte; posible liquidación vencida o recotización anticipada. | RN-05/07/08; RF-07/08/10; D-02/03 |
| H04-03 | Excepciones omitidas | CA-1, CA-2 | **P0:** faltan titular distinto, pieza reservada/vendida, importe insuficiente y política de exceso; una venta puede terminar sin pago total válido. | RN-09; RF-09; D-04 |
| H04-04 | Excepciones omitidas | CA-3 | **P0:** sin tarifa vigente no hay recotización definida; un precio protegido no debe depender sin decisión de una tarifa nueva. | RF-08; sección 5 propuesta; D-07 |
| H04-05 | Concurrencia | CA-1, CA-4 | **P0:** carreras venta/venta, venta/reserva o liquidación/vencimiento pueden comprometer dos veces la pieza o admitir pago fuera de vigencia. | RF-07/09/10; RNF-02 propuesto; D-03 |
| H04-06 | Concurrencia e idempotencia | CA-1, CA-2, CA-5 | **P0:** doble clic o reintento tras confirmación puede duplicar venta/pago; un fallo puede dejar pago sin pieza vendida o viceversa. | RNF-02/03/06 propuestos; RF-09/12 |
| H04-07 | Fronteras de datos | CA-2, CA-3 | **P0:** no cubre céntimos, precio igual/inferior/superior, decimales ni saldo negativo; faltan precisión y conservación de peso/componente pactado. | RF-04/08; RNF-01 propuesto; D-01/10 |
| H04-08 | Seguridad y trazabilidad | CA-2, CA-5 | **P1:** falta comprobar titular, permisos del vendedor y detalle económico inmutable por cliente/pieza; consulta histórica insuficiente. | RN-10/11; RF-05/09/12; RNF-04/05 propuestos |

### Paso 3. Preguntas Three Amigos

1. **PO — Q04-PO1:** ¿Se aprueban los cortes de D-02/03 y la política D-07? Confirmar el instante exacto en que se recotiza y cuándo se bloquea toda liquidación, incluso si falta tarifa o el vencimiento cae domingo.
2. **PO — Q04-PO2:** ¿Se confirma exigir el saldo exacto en una sola liquidación y rechazar exceso/abonos parciales sin cambio? ¿Cómo se verifica al titular y se conservan peso/piedra pactados frente a correcciones de inventario (D-04/08/10)?
3. **Tech Lead — Q04-TL1:** ¿En qué instante autoritativo se validarán vigencia, tarifa y disponibilidad y cómo se serializarán liquidación/vencimiento y venta/reserva para confirmar conjuntamente pago, venta, reserva e inventario?
4. **Tech Lead — Q04-TL2:** ¿Qué identidad tendrá venta/liquidación para doble clic y timeout, cómo se consultará un resultado incierto y cómo se rechaza reutilización con importe distinto? Definir errores, trazas y SLA sin duplicar el adelanto en el historial (D-05/09).

### Paso 4. Reescritura propuesta

**Como** vendedor, **quiero** registrar el pago completo de una venta directa o el saldo calculado de una reserva vigente de su titular, **para** completar una sola compra por pieza con precio y detalle económico verificables.

**Base:** venta directa solo de pieza disponible; reserva liquidada solo por su titular y antes del vencimiento definitivo. Durante protección `Pfinal = P0`. Después de protección y antes del vencimiento `Precalculado = peso_neto × tarifa_día + piedra_fija`, `Pfinal = max(P0, Precalculado)`, `saldo = Pfinal − adelanto_original`. Registrar pago total correspondiente y detalle, conservar componentes usados y pasar a vendido solo al completar la venta (RN-02/05/06/07/09; RF-04/05/08/09/10/12). No confundir «antes del vencimiento definitivo» con su instante de igualdad, que requiere D-03.

**Pendiente:** redondeo antes de comparar, peso a conservar ante correcciones, extremos temporales, tarifa ausente, monto superior al exigido, estados y único pago final (D-01/02/03/04/07/10). RNF-02/03 proponen una sola confirmación conjunta ante carreras/reintentos. Permisos y trazas RNF-04/05 pendientes. SLA, código de error y mecanismo de idempotencia abiertos. Los siguientes importes usan operaciones exactas que no dependen del modo de redondeo.

```gherkin
Feature: HU-04 Venta y liquidación por el importe correspondiente

  @base @RF_04 @RF_09 @RF_12
  Scenario: H04-S1 Venta directa con pago completo
    Given una pieza disponible con precio calculado PEN 1500.00
      And un cliente ficticio identificado
    When registro su pago total de PEN 1500.00 por venta directa
    Then existe exactamente una venta y un pago de PEN 1500.00 vinculados a la pieza y al cliente
      And la pieza queda vendida
      And el histórico conserva el precio y componentes usados

  @base @RF_08 @RF_09
  Scenario: H04-S2 Liquidar durante protección
    Given una reserva de "C-001" con precio original PEN 1500.00 y adelanto PEN 525.00
      And la protección sigue vigente y la reserva no ha vencido
      And la tarifa del día produciría un precio de PEN 1750.00
    When el titular registra el pago del saldo PEN 975.00
    Then el precio final es PEN 1500.00 y el saldo pendiente es PEN 0.00
      And los pagos de la compra suman PEN 1500.00
      And la pieza queda vendida y la reserva queda liquidada

  @base @RF_08
  Scenario Outline: H04-S3 Mayor precio tras protección con piedra fija
    Given una reserva no vencida con precio original PEN 1500.00 y adelanto PEN 525.00
      And el peso pactado es 5.00 gramos y la piedra pactada es PEN 500.00
      And ha terminado la protección del precio
    When se calcula el saldo con tarifa del metal PEN <tarifa> por gramo
    Then el precio recalculado es PEN <recalculado>
      And el precio final exigido es PEN <final>
      And el saldo a cobrar es PEN <saldo>
      And la piedra utilizada sigue siendo PEN 500.00
    Examples:
      | tarifa | recalculado | final   | saldo   |
      | 180.00 | 1400.00     | 1500.00 | 975.00  |
      | 199.99 | 1499.95     | 1500.00 | 975.00  |
      | 200.00 | 1500.00     | 1500.00 | 975.00  |
      | 200.01 | 1500.05     | 1500.05 | 975.05  |
      | 250.00 | 1750.00     | 1750.00 | 1225.00 |

  @base @propuesta @convencion_pendiente @RF_09
  Scenario Outline: H04-S4 BVA del pago exacto de liquidación
    Given una reserva liquidable por su titular con saldo exigible PEN 975.00
      And se ha aprobado rechazar sobrepagos y no admitir abonos intermedios
    When el titular intenta registrar pago PEN <pago>
    Then existen <ventas> ventas y <pagos> pagos de liquidación de este intento
      And la pieza queda <estado>
    Examples:
      | pago   | ventas | pagos | estado    |
      | 974.99 | 0      | 0     | reservada |
      | 975.00 | 1      | 1     | vendida   |
      | 975.01 | 0      | 0     | reservada |

  @base @RF_07 @RF_09 @RF_10
  Scenario Outline: H04-S5 Rechazo de operación incompatible
    Given una pieza <condicion>
    When intento <operacion>
    Then se crean 0 ventas y 0 pagos de ese intento
      And la disponibilidad previa de la pieza no cambia por ese intento
    Examples:
      | condicion                          | operacion                         |
      | reservada para C-001                | venta directa a C-002             |
      | reservada para C-001                | liquidación como titular C-002    |
      | vendida                            | nueva venta directa               |
      | ligada a reserva ya vencida         | liquidación por su antiguo titular |

  @propuesta @RNF_03 @RF_09
  Scenario: H04-S6 Repetición de liquidación confirmada con respuesta perdida
    Given una liquidación identificada por el contrato pendiente D-05
      And la compra tenía adelanto PEN 525.00 y saldo PEN 975.00
    When se confirma la liquidación pero se pierde su respuesta
      And se repite por doble clic o reintento la misma intención
    Then existe una sola venta y un solo pago de liquidación de PEN 975.00
      And el adelanto original sigue registrado una sola vez por PEN 525.00
      And los pagos de la compra suman PEN 1500.00 y el saldo es PEN 0.00
      And la pieza queda vendida

  @propuesta @RNF_02 @RF_09
  Scenario: H04-S7 Ventas simultáneas de la misma pieza
    Given una pieza disponible y dos clientes distintos
    When dos sesiones intentan registrar simultáneamente la venta directa de esa pieza
    Then existe exactamente una venta confirmada de la pieza
      And existe exactamente un pago confirmado por el total de la venta
      And la pieza queda vendida a un solo cliente

  @propuesta @RNF_02 @RNF_06
  Scenario: H04-S8 Fallo anterior a confirmar pago y venta
    Given una reserva liquidable con adelanto PEN 525.00 y saldo PEN 975.00
    When falla la operación antes de confirmar conjuntamente pago, venta y disponibilidad
    Then se crean 0 pagos de liquidación y 0 ventas de ese intento
      And el adelanto sigue en PEN 525.00 y el saldo en PEN 975.00
      And la pieza sigue reservada

  @convencion_pendiente @RF_08
  Scenario Outline: H04-S9 Corte al terminar el sexto día
    Given una reserva creada el 21 de diciembre de 2026 a las 10:00 en America/Lima
      And precio original PEN 1500.00 y adelanto PEN 525.00
      And la tarifa vigente en el instante de evaluación produciría PEN 1750.00
      And se ha aprobado proteger hasta el fin del sexto día de atención
    When se calcula el saldo el <instante> en America/Lima
    Then el precio exigido es PEN <precio> y el saldo es PEN <saldo>
    Examples:
      | instante            | precio  | saldo   |
      | 2026-12-28 23:59:59  | 1500.00 | 975.00  |
      | 2026-12-29 00:00:00  | 1750.00 | 1225.00 |

  @convencion_pendiente @RF_08 @RF_10
  Scenario Outline: H04-S10 Corte definitivo de la reserva
    Given una reserva creada el 21 de diciembre de 2026 a las 10:00 en America/Lima
      And se ha aprobado que venza el 21 de enero de 2027 a las 10:00 con igualdad incluida
      And el titular presenta el saldo completo y existe la tarifa necesaria
    When se evalúa la liquidación en el instante autoritativo <instante> en America/Lima
    Then se confirman <liquidaciones> liquidaciones y <pagos> pagos de este intento
    Examples:
      | instante            | liquidaciones | pagos |
      | 2027-01-21 09:59:59  | 1             | 1     |
      | 2027-01-21 10:00:00  | 0             | 0     |
      | 2027-01-21 10:00:01  | 0             | 0     |

  @convencion_pendiente @RF_08
  Scenario Outline: H04-S11 Liquidación con tarifa del día ausente
    Given una reserva no vencida con precio original PEN 1500.00 y adelanto PEN 525.00
      And no hay tarifa del día para su metal
      And se ha aceptado D-07
      And la protección de precio está <proteccion>
    When el titular intenta liquidar abonando PEN 975.00
    Then se confirman <ventas> ventas y <pagos> pagos de liquidación
      And la pieza queda <estado>
    Examples:
      | proteccion | ventas | pagos | estado    |
      | vigente    | 1      | 1     | vendida   |
      | terminada  | 0      | 0     | reservada |
```

**BVA pendiente:** la precisión temporal mínima no está definida; ±1 segundo es ejemplo de frontera, no resolución técnica exigida. H04-S3 cruza la igualdad de tarifas sin inventar un máximo. Faltan los extremos numéricos aprobados y el caso de contenido distinto bajo la misma identidad de operación, cuyo resultado técnico debe fijar D-05. Para carreras liquidación/vencimiento ver sección 8: no se elige unilateralmente entre hora de llegada y confirmación.

## 7. HU-05 — Devolver el adelanto de una reserva vencida

### Paso 1. Scorecard INVEST de la historia original

| Criterio | Nota / 5 | Evaluación |
|---|---|---|
| I — Independiente | 2 | Depende de reserva, cliente, adelanto e historial; coordina exclusión con liquidación de HU-04. |
| N — Negociable | 4 | Permite negociar cómo identificar y gestionar; devolución íntegra y liberación posterior están fijadas por RN-08. |
| V — Valiosa | 5 | Protege dinero del cliente y recupera inventario sin duplicidades. |
| E — Estimable | 2 | Sin instante de vencimiento, evidencia de confirmación, mecanismo de detección y recuperación tras fallo no se acota el trabajo. |
| S — Pequeña | 2 | Une detección de vencimientos, consulta, devolución y cierre; se pueden refinar detección/bloqueo y devolución/liberación como entregas, preservando sus invariantes. |
| T — Testable | 2 | «Superan un mes» no cubre igualdad; falta devolución única, bloqueo de liquidación y estado de pieza durante confirmación fallida o incierta. |

### Paso 2. Matriz de vacíos y ambigüedades

| ID Hallazgo | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido |
|---|---|---|---|---|
| H05-01 | Ambigüedad / regla inexacta | CA-1: «superan un mes» | **P0:** difiere de «al alcanzar» de RF-10; 30 días, fin de mes, hora y domingo pueden producir devoluciones prematuras o liquidaciones tardías. | RN-08; RF-10; D-03 |
| H05-02 | Ambigüedad / regla inexacta | CA-3: «íntegra del adelanto» | **P0:** no exige importe efectivamente recibido ni unicidad; devolver 35 % del precio actualizado puede exceder o reducir lo abonado. | RN-08; RF-11 |
| H05-03 | Excepciones omitidas | CA-1, CA-4 | **P0:** falta impedir liquidación al vencer y conservar exclusividad mientras devolución no esté confirmada; liberar al marcar vencimiento permite revender antes de devolver. | RF-10/11; RN-07/08; estados de sección 5 propuestos |
| H05-04 | Excepciones omitidas | CA-3, CA-4 | **P0:** devolución fallida o confirmación incierta puede liberar pieza sin devolución o inducir segundo desembolso ficticio; «confirmada» carece de evidencia definida. | RN-08; RF-11; RNF-02/06 propuestos; D-11 |
| H05-05 | Concurrencia | CA-1, CA-3 | **P0:** liquidación y vencimiento/devolución pueden competir y terminar con venta y devolución de una misma reserva. | RF-09/10/11; RNF-02 propuesto; D-03 |
| H05-06 | Concurrencia e idempotencia | CA-3, CA-5 | **P0:** dos responsables o reintento tras timeout pueden registrar dos devoluciones, aun con identificadores de solicitud distintos. | RF-11; RNF-03 propuesto; D-05 |
| H05-07 | Fronteras de datos | CA-2, CA-3 | **P0:** importe un céntimo menor/mayor, reserva activa/liquidada/inexistente o cliente ajeno no tienen resultado expreso; devolución equivocada o incompleta. | RF-05/10/11; RN-10; RNF-06 propuesto |
| H05-08 | Seguridad y trazabilidad | CA-2, CA-5 | **P1:** no concreta permisos de consulta/confirmación ni vínculos al pago real, cliente y pieza; riesgo de exposición de datos y cierre sin evidencia recuperable. | RN-10/11; RF-05/11/12; RNF-04/05 propuestos |

### Paso 3. Preguntas Three Amigos

1. **PO — Q05-PO1:** ¿Se aprueba vencer exactamente al alcanzar la misma fecha/hora del mes siguiente, ajustada a fin de mes cuando no exista el día, y bloquear liquidación desde ese instante incluso en domingo? Precisar atención de la devolución dominical (D-03).
2. **PO — Q05-PO2:** ¿Qué evidencia sintética y qué responsable permiten considerar confirmada una devolución en el prototipo? Confirmar devolución del importe real recibido, sin deducciones, y mantener la pieza reservada hasta esa confirmación (D-11).
3. **Tech Lead — Q05-TL1:** ¿Cómo se detectará el vencimiento y se validará de nuevo frente a una liquidación simultánea, garantizando exclusión y cierre/devolución/liberación coherentes sin asumir un proceso programado concreto?
4. **Tech Lead — Q05-TL2:** ¿Cómo se garantizará una única devolución por reserva ante dos sesiones con identidades distintas o reintento tras respuesta perdida, y cómo se recuperará resultado, evidencia y trazas con permisos, errores y SLA acordados (D-05/09/11)?

### Paso 4. Reescritura propuesta

**Como** responsable comercial, **quiero** identificar reservas vencidas, consultar su titular e importe efectivamente recibido y confirmar una única devolución íntegra, **para** cerrar el compromiso y liberar la pieza después de devolver el dinero registrado en el prototipo.

**Base:** al alcanzar el vencimiento según RF-10, impedir liquidación y dejar importe pendiente de devolución; devolver una sola vez lo efectivamente abonado al cliente asociado; liberar únicamente después de confirmar; conservar historial por pieza y cliente (RN-08/10/11; RF-05/10/11/12). El mecanismo para detectar el vencimiento y la evidencia de devolución no están definidos.

**Pendiente:** corte de mes y domingo, estados de sección 5, evidencia de confirmación, atomicidad/idempotencia, permisos y trazas (D-03/05/09/11; RNF-02/03/04/05/06). La convención sin abonos intermedios necesita aprobar D-04; la obligación de devolver el total efectivamente recibido ya existe, no depende de volver a calcular el 35 %. SLA y códigos de error abiertos.

```gherkin
Feature: HU-05 Devolución íntegra y liberación posterior

  @base @RF_05 @RF_10 @RF_11 @RF_12
  Scenario: H05-S1 Devolver el importe real y cerrar la reserva
    Given una reserva vencida de "C-001" con precio original PEN 1500.00
      And su importe efectivamente abonado es PEN 600.00
      And no tiene liquidación ni devolución confirmadas
    When el responsable registra y confirma la devolución de PEN 600.00 a "C-001"
    Then existe exactamente una devolución confirmada de PEN 600.00 vinculada a la reserva y "C-001"
      And la reserva queda cerrada por devolución y la pieza queda disponible
      And el histórico conserva el adelanto PEN 600.00 y la devolución PEN 600.00
      And el cambio de cotización no altera esos importes

  @base @RF_11
  Scenario Outline: H05-S2 Frontera del importe íntegro de devolución
    Given una reserva vencida sin devolución y con importe efectivamente abonado PEN 600.00
    When intento confirmar devolución por PEN <importe>
    Then se confirman <devoluciones> devoluciones de ese intento
      And la pieza queda <disponibilidad>
    Examples:
      | importe | devoluciones | disponibilidad                        |
      | 599.99  | 0            | no disponible para nueva operación    |
      | 600.00  | 1            | disponible                            |
      | 600.01  | 0            | no disponible para nueva operación    |

  @base @RF_11
  Scenario Outline: H05-S3 No crear una devolución incompatible
    Given <condicion>
    When intento confirmar una devolución por vencimiento para esa reserva
    Then se crean 0 devoluciones adicionales
      And la disponibilidad previa de la pieza no cambia por ese intento
    Examples:
      | condicion                                                     |
      | la reserva sigue activa y no ha vencido                        |
      | la reserva fue liquidada y la pieza está vendida               |
      | la reserva ya tiene una devolución íntegra confirmada          |
      | la reserva indicada no existe                                 |

  @base @RF_05 @RF_11
  Scenario: H05-S4 Rechazar la asociación a otro cliente
    Given una reserva vencida de "C-001" con importe abonado PEN 600.00
    When intento confirmar su devolución asociándola a "C-002"
    Then se crean 0 devoluciones de ese intento
      And la pieza no se libera por ese intento
      And la obligación de devolver PEN 600.00 sigue vinculada a "C-001"

  @base @propuesta @RNF_02 @RF_11
  Scenario: H05-S5 Confirmaciones concurrentes de devolución
    Given una reserva vencida con importe abonado PEN 600.00 sin devolución confirmada
    When dos responsables intentan confirmar simultáneamente su devolución íntegra
      And sus solicitudes tienen identidades distintas
    Then existe exactamente una devolución confirmada por PEN 600.00 de esa reserva
      And el total devuelto de esa reserva es PEN 600.00
      And existe un solo cierre por devolución y la pieza queda disponible

  @base @propuesta @RNF_03 @RF_11
  Scenario: H05-S6 Respuesta perdida tras devolver y reintento
    Given una devolución de PEN 600.00 confirmada cuya respuesta no llegó al responsable
    When el responsable repite por doble clic o reintento la misma intención de devolución
    Then existe una sola devolución confirmada por PEN 600.00 de la reserva
      And el total devuelto sigue siendo PEN 600.00
      And el cierre previo no produce una segunda liberación de la pieza

  @base @propuesta @RNF_02 @RNF_06 @RF_11
  Scenario: H05-S7 Fallo antes de confirmar devolución y cierre
    Given una reserva vencida con importe PEN 600.00 pendiente de devolución
    When falla el registro antes de confirmar conjuntamente devolución y cierre
    Then se confirman 0 devoluciones y 0 cierres de ese intento
      And la obligación pendiente sigue en PEN 600.00
      And la pieza no queda disponible para otra reserva o venta

  @base @convencion_pendiente @RF_10 @RF_11
  Scenario: H05-S8 Vencimiento sin devolución confirmada
    Given una reserva que ha alcanzado su vencimiento definitivo aceptado
      And no hay liquidación ni devolución confirmadas
    When se identifica el vencimiento y el titular intenta liquidar
    Then se confirman 0 liquidaciones y 0 pagos de ese intento
      And la reserva queda "VENCIDA_PENDIENTE_DEVOLUCION"
      And la pieza sigue "RESERVADA"

  @convencion_pendiente @RF_07 @RF_10
  Scenario Outline: H05-S9 Ajuste al último día del mes destino
    Given un adelanto registrado el <origen> a las 10:00 en America/Lima
      And se ha aprobado la convención de un mes calendario con ajuste al último día
    When calculo el vencimiento definitivo
    Then el vencimiento es el <destino> a las 10:00 en America/Lima
    Examples:
      | origen     | destino    |
      | 2026-12-21 | 2027-01-21 |
      | 2027-01-31 | 2027-02-28 |
      | 2028-01-31 | 2028-02-29 |

  @convencion_pendiente @RF_10 @RF_11
  Scenario: H05-S10 El domingo no prolonga la reserva vencida
    Given un adelanto registrado el 22 de enero de 2026 a las 10:00 en America/Lima
      And se ha aprobado vencimiento el domingo 22 de febrero de 2026 a las 10:00
    When se evalúa la reserva en ese instante sin liquidación previa
    Then la liquidación queda impedida desde ese instante
      And el importe efectivamente recibido queda pendiente de devolución
      And la pieza permanece reservada hasta confirmar la devolución
      And atender la devolución el lunes no extiende el derecho a liquidar
```

**BVA pendiente:** límites de importe y fechas soportadas; fallo después de confirmación se cubre como resultado incierto y consulta/reintento, no como reversión automática de dinero. H05-S5 exige unicidad por reserva incluso si una futura clave de idempotencia fuera diferente: la deduplicación de transporte no sustituye RF-11. H05-S1 requiere definir la evidencia de «confirmada» antes de implementar.

## 8. Revisión transversal de integridad, concurrencia y dependencias

### 8.1 Invariantes y comprobaciones financieras

| Invariante de negocio o control propuesto | Fundamento | Verificación documental propuesta |
|---|---|---|
| Cada pieza es única y no admite compromisos incompatibles. | RN-03/09; RF-01/07/09; mecanismo atómico RNF-02 propuesto | H01-S3/S4, H03-S3/S4, H04-S5/S7. Consultar disponibilidad no basta para confirmar una operación posterior. |
| Precio = metal + piedra, sin duplicar incluidos. | RN-02; RF-04 | 5.00 g × PEN 200.00/g = PEN 1000.00; + PEN 500.00 = PEN 1500.00; adicionales PEN 0.00 (H02-S1). |
| Adelanto cumple al menos 35 %; su máximo sigue pendiente. | RN-04; RF-06; D-01/04 | PEN 1500.00 × 35 % = PEN 525.00; saldo PEN 975.00. Con la convención propuesta, PEN 1000.01 × 35 % = PEN 350.0035 → mínimo PEN 350.01 (H03-S2). |
| Fuera de protección, precio final no baja del original y piedra se mantiene. | RN-06; RF-08 | Metal PEN 1250.00 + piedra PEN 500.00 = PEN 1750.00; saldo tras PEN 525.00 = PEN 1225.00. Si recalculado PEN 1400.00, final PEN 1500.00 y saldo PEN 975.00 (H04-S3). |
| Pago completo precede a venta completada. | RN-09; RF-09 | Adelanto PEN 525.00 + liquidación PEN 975.00 = PEN 1500.00; adelanto no se vuelve a registrar como cobro en liquidación (H04-S2/S6). |
| Fin de protección no libera; fin de reserva impide liquidación. | RN-07/08; RF-07/10 | H03-S8, H04-S5/S10 y H05-S8. Son dos fechas distintas. |
| Devolver una sola vez todo lo realmente recibido; liberar después de confirmar. | RN-08; RF-11 | Si se recibieron PEN 600.00, devolver PEN 600.00 aunque el mínimo fuera PEN 525.00 o cambie el precio (H05-S1/S2/S5/S6). |
| Cambio de tarifa no reescribe precio/importe histórico. | RN-11; RF-03/04/12 | H02-S4 y consultas por cliente/pieza de operaciones anteriores. Un precio final de liquidación se conserva además del original, no lo reemplaza. |
| Sin efectos financieros/inventario parciales y sin duplicación al repetir. | RNF-02/03/06 propuestos; cambio correcto exigido por RF-06 | H03-S5/S6, H04-S6/S8, H05-S5/S6/S7; su mecanismo y resultado recuperable dependen de D-05. |

No hay evidencia para cuantificar impacto monetario total o probabilidad. Las cuentas anteriores son fixtures de revisión; no son resultados de pruebas del aplicativo.

### 8.2 Matriz de carreras y fallos

| Situación | Resultado de negocio esperado / pendiente | Decisión vinculada |
|---|---|---|
| Dos altas con igual código | Un solo código/pieza; respuesta al perdedor y replay por definir. | RF-01; Q01-TL1 |
| Corrección de tarifa mientras se reserva o vende | Tarifa, componentes y total de una versión coherente conservada; qué versión gana depende de política aprobada. | D-06/10; H02-S5 |
| Dos reservas o reserva/venta con pieza disponible | Como propuesta de RNF-02, solo una operación confirma con su dinero y disponibilidad; la otra no produce efectos. No se prescribe orden de ganador. | D-05; H03-S4 |
| Dos ventas directas de una pieza | Una sola venta y su pago; ninguna segunda venta sobre la pieza. | RF-09; RNF-02 propuesto; H04-S7 |
| Doble clic / timeout antes o después de confirmar | Antes de confirmar: ningún efecto parcial. Si ya confirmó: recuperar el resultado de la misma operación y no crear otro movimiento. El usuario no puede deducir fracaso solo del timeout. | D-05; H03-S5/S6, H04-S6/S8, H05-S6/S7 |
| Liquidación compite con vencimiento | **Pendiente D-03:** fijar instante autoritativo. Si allí aún está vigente y se confirma completa, hay una venta y ninguna devolución por vencimiento; si allí ya está vencida, hay cero pagos/ventas de liquidación y permanece la obligación de devolver el adelanto. Nunca ambos cierres. | RF-09/10/11; RNF-02 propuesto; Q04-TL1 y Q05-TL1 |
| Liquidación en vuelo llega antes y termina después del corte | No se confirma por intuición ni por reloj del cliente. Hace falta acordar si se valida al confirmar o en otro punto autoritativo y qué ocurre si se cruza el límite. | D-03; H04-S10 queda condicionado |
| Devolución simultánea desde dos sesiones | Una devolución por reserva, incluso con identidades de solicitud distintas; no liberar dos veces ni devolver a otra persona. | RF-11; H05-S4/S5 |
| Reintento de devolución antigua tras nueva reserva de la pieza | **Propuesta derivada de RF-11 y exclusividad:** no crear devolución adicional ni modificar la nueva reserva; vincular efectos a la reserva original, no solo a la pieza. Añadir escenario tras acordar D-05/11. | RF-07/11; D-05 |
| Detección de vencimiento se ejecuta varias veces o estuvo inactiva | Repetir detección no crea pagos/devoluciones ni libera la pieza. Validar vigencia en la operación evita aceptar liquidación vencida aunque la vista esté desactualizada; periodicidad por acordar. | RF-10/11; D-03/11 |
| Misma identidad con importe/cliente distintos | Contrato pendiente: no tratar silenciosamente como un nuevo cobro ni como éxito del contenido modificado; acordar rechazo y recuperación del resultado original. No se impone código HTTP. | D-05 |

El control de reintentos distingue **misma intención** de **otra operación parecida**. El contenido idéntico, por sí solo, no define identidad ni plazo de deduplicación. Tampoco se asume un motor de base de datos, bloqueo pesimista/optimista, colas o protocolo de red específico.

### 8.3 Dependencias y cortes de historias sugeridos

| Historia | Dependencias de negocio/datos | Entrega/refinamiento sugerido, sujeto a revisión |
|---|---|---|
| HU-01 | RN-01/03; dominios de inventario y documentos | Alta única con consulta y documentación básica; evaluar consulta ampliada aparte sin admitir piezas comercializables que incumplan RF-02. |
| HU-02 | HU-01 para valorar; tarifa por metal/fecha; D-01/06 | Mantenimiento/consulta de tarifas y valoración con evidencia de componentes pueden ser cortes separados. No son cotizaciones externas automáticas. |
| HU-03 | HU-01/02; RF-05 como capacidad de datos de cliente; D-01 a D-08 | Flujo vertical cliente + reserva + adelanto + plazos coherentes. No separar dinero e inventario en entregas que acepten estados inconsistentes. |
| HU-04 | HU-01/02/03 para liquidación; venta directa no requiere reserva previa; RF-05 | HU-04A venta directa y HU-04B liquidación protegida/no protegida, compartiendo conservación histórica y unicidad. |
| HU-05 | HU-03/04; importe recibido, titular, reloj y evidencia de devolución | Evaluar corte detección/bloqueo y corte devolución/cierre, manteniendo reservada la pieza durante devolución pendiente. |

RF-05 no tiene HU propia y aparece en tres historias: decidir quién entrega la capacidad común de datos del cliente, sin introducir una dependencia circular. RF-12 es transversal; cada operación debe producir su propia evidencia para que la consulta posterior sea reproducible. Los RNF atraviesan los flujos, no deben postergarse como una corrección después de los pagos.

### 8.4 Modelo de estados: únicamente el propuesto en la fuente

La siguiente tabla organiza la sección 5 del requerimiento **para aprobación**. No crea estados técnicos adicionales ni da por aprobados los nombres.

| Evento | Estado de reserva propuesto | Estado de pieza propuesto | Condición de negocio |
|---|---|---|---|
| Alta de pieza para comercialización | No aplica | DISPONIBLE | Datos/documentación según RF-01/02; condiciones exactas de alta pendientes. |
| Reserva completada correctamente | ACTIVA | RESERVADA | Adelanto y precio conservados; operación íntegra. |
| Fin de protección, sin vencimiento definitivo | ACTIVA | RESERVADA | Solo cambia régimen de precio al liquidar; no se libera. |
| Liquidación correcta | LIQUIDADA | VENDIDA | Titular, vigencia y pago completo validados. |
| Venta directa correcta | No aplica | VENDIDA | Pieza disponible y pago completo. |
| Vencimiento definitivo sin liquidación | VENCIDA_PENDIENTE_DEVOLUCION | RESERVADA | Impedir liquidación; importe real pendiente de devolver. |
| Devolución confirmada | DEVUELTA | DISPONIBLE | Una devolución íntegra vinculada a la reserva y cliente. |

No se inventan estados de «procesando pago», «fallido» o «cancelado». Si hicieran falta para representar recuperación, se discutirán técnicamente sin alterar las reglas de disponibilidad y dinero.

## 9. Matriz de cobertura y riesgo consolidada

### 9.1 Cobertura funcional de la auditoría

| RF | RN relevantes | Historias auditadas | Hallazgos / propuestas de aceptación representativas |
|---|---|---|---|
| RF-01 | RN-01/03 | HU-01 | H01-01/03/05/07; H01-S1/S2/S3/S4. |
| RF-02 | RN-02/03 | HU-01 | H01-02/04; H01-S1; obligatoriedad al alta pendiente. |
| RF-03 | RN-02/11 | HU-02 | H02-01/03/04/06; H02-S2/S4/S5/S6. |
| RF-04 | RN-02/06/11 | HU-02/03/04 | H02-02/04/05, H03-08, H04-01; H02-S1/S4/S5, H03-S1, H04-S1/S3. |
| RF-05 | RN-10/11 | HU-03/04/05 | H03-03, H04-08, H05-07/08; H03-S1, H04-S5, H05-S1/S4. Formatos pendientes. |
| RF-06 | RN-04/05/09 | HU-03 | H03-01/04/05/06; H03-S1/S2/S4/S5/S6. |
| RF-07 | RN-05/07/08/09 | HU-03/04 | H03-02/05/08, H04-02; H03-S3/S7/S8, H04-S5/S9/S10. |
| RF-08 | RN-05/06/07 | HU-04 | H04-01/02/04/07; H04-S2/S3/S9/S11. |
| RF-09 | RN-02/06/09 | HU-04; exclusión HU-03 | H04-03/05/06; H04-S1/S2/S4/S5/S6/S7, H03-S4. |
| RF-10 | RN-08 | HU-05; bloqueo HU-04 | H05-01/03/05; H04-S5/S10, H05-S8/S9/S10. |
| RF-11 | RN-08/10/11 | HU-05 | H05-02/04/06/07; H05-S1 a H05-S7. |
| RF-12 | RN-06/10/11 | HU-02/03/04/05 | H02-04, H03-03/08, H04-08, H05-08; H02-S4, H03-S1, H04-S1/S6, H05-S1. Ampliar consulta transversal tras decidir D-09. |

RN-01 a RN-11 tienen referencia en esta matriz. Que un escenario sea representativo no implica cobertura total ni prueba ejecutada; siguen pendientes los contratos y límites indicados.

### 9.2 Controles no funcionales propuestos

| RNF propuesto | Aplicación a historias | Revisión / aceptación pendiente |
|---|---|---|
| RNF-01 Integridad financiera | Todas como datos y cálculos; especialmente HU-02/03/04/05 | D-01; tipos decimales, precisión de entrada y redondeo. No se asume una librería ni almacenamiento. |
| RNF-02 Atomicidad/concurrencia | HU-03/04/05; relación con tarifas HU-02 y unicidad HU-01 | D-05/06; H03-S4/S6, H04-S7/S8, H05-S5/S7. Extensión al alta/tarifas señalada como propuesta. |
| RNF-03 Idempotencia | Adelanto HU-03, venta/liquidación HU-04 y devolución HU-05 | D-05; H03-S5, H04-S6, H05-S6. Replay de alta/tarifa es recomendación adicional, no obligación textual del RNF. |
| RNF-04 Seguridad/privacidad | Alta/tarifas, operaciones y consultas de todas las HU | D-08/09; H01-S5 como patrón; permisos por acordar. Datos ficticios en evidencias, sin credenciales ni datos personales reales. |
| RNF-05 Trazabilidad | Todas las operaciones críticas | D-09; identificador, fecha, importe, resultado y referencias según aplique; evitar sumar dos veces adelanto/total al consultar. Retención/acceso abiertos. |
| RNF-06 Usabilidad/errores | Todas | D-09; mostrar importe/estado/plazo, razones específicas y ningún cambio parcial. Los códigos/mensajes exactos todavía no se han contratado. |

No hay SLA numérico ni volumen/carga definidos para ninguna HU. Las preguntas técnicas de cada historia remiten a D-09 para decidirlos. La ausencia de estos datos no autoriza a presentar objetivos inventados como requisitos.

### 9.3 Prioridades de refinamiento

| Prioridad | Agrupación de riesgo | Hallazgos vinculados | Próxima evidencia necesaria |
|---|---|---|---|
| P0 | Compromiso doble, cobro duplicado o estado parcial | H03-04/05/06, H04-05/06, H05-04/05/06 | Contrato de operación/reintento, límites de confirmación y decisiones D-03/05. |
| P0 | Precio, mínimo o saldo incorrectos y reescritura de históricos | H01-06, H02-02/03/04/05/07, H03-01/07, H04-01/04/07 | D-01/04/06/07/10 y ejemplos económicos revisados. |
| P0 | Frontera temporal y liberación/devolución indebidas | H03-02, H04-02/03, H05-01/02/03/07 | D-02/03/11, unicidad por reserva y casos de mes/día/corte aceptados. |
| P1 | Dominios, documentación, cliente, permisos y evidencia incompletos | Restantes hallazgos H01 a H05 | D-08/09 y criterios de consulta/validación precisos. |
| P2 | Tamaño del backlog y organización de capacidades compartidas | Scorecards S y dependencias | Revisar cortes verticales sin romper integridad ni agregar alcance. |

## 10. Pendientes para revisión y cierre de esta etapa

Se completaron **5 scorecards INVEST**, **40 hallazgos** (8 por historia, con las cuatro categorías exigidas), **20 preguntas Three Amigos** (10 PO y 10 Tech Lead), cinco narrativas refinadas y **40 escenarios Gherkin**, incluidos 14 `Scenario Outline` con sus tablas `Examples`, para flujos principales, fronteras, rechazos, concurrencia, repetición y fallos de comunicación. Las cinco historias permanecen pendientes de refinamiento; no se declaran «listas para Sprint» por una reescritura textual.

Orden de revisión sugerido:

1. PO: decidir D-01 a D-04 (dinero y tiempo), D-06/07 (tarifas), D-08/10/11 (datos, correcciones y confirmación).
2. PO y Tech Lead: ratificar RNF y convenciones de sección 5, sin convertir automáticamente las propuestas en reglas aprobadas.
3. Tech Lead: acordar D-05/09 y aspectos técnicos de D-03/06/08/11; fijar contrato de error, reintento, autorización, trazas y objetivo de respuesta.
4. Tras la revisión del usuario, actualizar criterios pendientes con decisiones documentadas y volver a evaluar E/T y tamaño. Esta auditoría no autoriza actualizar las fuentes ni implementar.

### 10.1 Integridad de las fuentes y límites de la verificación

Se leyeron ambos originales en UTF-8. Huellas SHA-256 tomadas antes de redactar para comprobar que permanezcan idénticos:

| Archivo original | SHA-256 |
|---|---|
| `01_requerimientos_aurum.md` | `D3E09F03F46036732A375005BADF84A696D0108FEC5AA12DC1904EEFCEB95749` |
| `02_historias_usuario_base_aurum.md` | `936032E137A3205A33DC5AE428999EC87E063EB17D6E030D349D7F1B1E423BC9` |

Tras redactar se volvieron a calcular ambas huellas y coincidieron con las anteriores: los dos originales permanecen idénticos byte a byte. Se comprobó también la estructura documental: cinco secciones con los cuatro pasos, 40 identificadores de hallazgo únicos, 10 preguntas PO, 10 Tech Lead, cinco bloques Gherkin cerrados y 14 tablas `Examples` para 14 esquemas. No se ejecutó un parser de Gherkin ni pruebas del aplicativo.

El calendario de los ejemplos se contrastó con aritmética de fechas: el 27/12/2026 es domingo; del adelanto del lunes 21/12/2026 resultan días 22, 23, 24, 25, 26 y 28 al excluir solo domingo; el 22/02/2026 es domingo; enero de 2027 ajusta al 28/02 y enero de 2028 al 29/02 bajo la convención propuesta. No se excluye Navidad: la base solo excluye domingos. Estas comprobaciones validan los fixtures, no prueban código de negocio.

**Punto de parada:** entregar este archivo para revisión. Los originales se conservan, no se desarrolla el aplicativo y no se avanza a implementación, automatización de pruebas o aprobación del backlog en esta etapa.
