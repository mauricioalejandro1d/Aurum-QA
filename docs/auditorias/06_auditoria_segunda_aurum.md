# Aurum — Segunda auditoría, comparación y riesgos restantes

**Fecha:** 22/12/2026, America/Lima.  
**Objetos auditados:** `04_requerimientos_aurum_v2.md` y `05_historias_usuario_refinadas_aurum.md`, revisión inicial 2.0 y final 2.1.  
**Referencia de comparación:** `03_auditoria_inicial_aurum.md`, sin modificar.  
**Skill:** `[material del curso consultado localmente, no redistribuido]` (`auditar-hu`).  
**Resultado:** D-01 a D-11 cerradas documentalmente; 40 hallazgos iniciales tratados; seis inconsistencias nuevas corregidas en esta pasada; deuda de ampliación de cobertura y limitaciones explícitas en §10. No se ha implementado ni probado el aplicativo.

## 1. Método RISEN e independencia de la revisión

| RISEN | Aplicación en la segunda pasada |
|---|---|
| R — Rol | QE auditor de especificaciones, verificando evidencia en vez de asumir que reescribir una HU corrige sus riesgos. |
| I — Instrucciones | Evaluar v2 contra aprobaciones del usuario, RN/RF/RNF, contratos REST y escenarios; rastrear cada hallazgo anterior y buscar contradicciones nuevas. |
| S — Secuencia | Redactar y congelar revisión 2.0; contrastar contratos y Gherkin en una pasada separada; puntuar INVEST, registrar controles/hallazgos y preguntas; corregir inconsistencias con registro; verificar revisión 2.1 y comparar. |
| E — Resultado | Conclusión sustentada sobre mejora documental y deuda restante, sin confundir controles definidos con resultados medidos. |
| N — Límites | No desarrollar, no crear reglas comerciales adicionales ocultas, no repetir los contratos íntegros en tres documentos ni modificar 01/02/03. Las decisiones técnicas nuevas se identifican como DT y están autorizadas por el usuario. |

La independencia es **metodológica de pasada, realizada por el mismo agente**, no independencia de autoría, certificación ni revisión humana externa. Se leyó primero la base y luego se confrontaron campos, rutas, oráculos, fronteras e invariantes; no se infirió corrección a partir de una puntuación anterior. Se registran las correcciones posteriores para que la revisión no se presente como si nunca hubiera encontrado defectos.

La skill pide seis defectos por HU. En esta segunda pasada no se fabrican defectos para alcanzar una cuota: se presentan **seis controles de auditoría por historia**, que distinguen hallazgos anteriores cerrados, verificaciones y deuda residual; los defectos nuevos reales se enumeran en §2. Se conservan los cuatro pasos por cada historia, incluidas cuatro preguntas (dos PO/dos Tech Lead). El paso 4 remite a la narrativa/contrato/Gherkin único en `05` y aporta solo un escenario adicional donde hay valor, para evitar reescribir las historias nuevamente.

**Cierre documental (CD)** significa que existe regla, contrato y oráculo razonablemente verificable. No significa prueba aprobada, riesgo eliminado ni implementación conforme. **P0:** integridad financiera/exclusividad sin resolver; **P1:** contradicción contractual que impide aceptación determinista; **P2:** cobertura, tamaño o limitación del prototipo que exige seguimiento, sin cambiar el resultado financiero definido.

## 2. Defectos nuevos encontrados durante la segunda pasada

| ID | Categoría | Evidencia en revisión 2.0 | Riesgo | Corrección incorporada en 2.1 / verificación documental |
|---|---|---|---|---|
| R2-01 | Ambigüedad de contrato | `05 U03-S8/U04B-S8` exigían importe/versión actuales ante PRICE_CHANGED, pero `04 DT-07` solo definía `code/message/fields`. | **P1:** distintos cuerpos de error e incompatibilidad de pruebas/cliente. | DT-07 define `error.current_price` y `error.current_tariff_version_id`; los Then usan exactamente esos campos. Se diferencia request_id de operation_id. |
| R2-02 | Excepción / trazabilidad financiera | `05 U04B-S2` pedía recalculated_price, ausente de la fila GET settlement-quote; `pricing_snapshot` podía significar candidato o precio final cuando el original ganaba. | **P1:** oráculo y evidencia ambiguos aunque el total fuera correcto. | `04 §6` declara original_pricing_snapshot, recalculation_snapshot, pricing_snapshot final y recalculated_price en consulta, liquidación e histórico. En empate se conserva snapshot original. Caso adicional A04B-S1. |
| R2-03 | Datos de prueba / estado | `05 U02-S1` usaba F DISPONIBLE y a la vez una reserva de A1. | **P1:** Given contradictorio, imposible validar conservación histórica con ese fixture. | Given explícito: datos de F pero pieza RESERVADA por la reserva previa; la consulta de precio no cambia ese compromiso. |
| R2-04 | Concurrencia temporal | `05 U04B-S6` pedía contar obligación pendiente inmediatamente sin distinguir estado efectivo de materialización por detector. | **P1:** falso fallo durante el margen de 60 s aunque liquidación estuviera bloqueada. | Then exige obligación **efectiva**; DT-11 separa consulta/validación autoritativa de persistencia por detector. `U05-S7` comprueba el plazo de materialización. |
| R2-05 | Flujo negativo / contrato REST | `05 T-08` esperaba 405 de «PATCH del precio histórico» sin ruta. | **P1:** una ruta inexistente devolvería 404 y no probaría inmutabilidad. | Se fija PATCH `/sales/{sale_id_de_C2}`, ruta existente con GET y `Allow: GET`; escritura no admitida, original conservado. |
| R2-06 | Ambigüedad de oráculo / resiliencia | `05 T-03` admitía «503 o corte de conexión» sin asociarlo a una inyección de fallo. | **P1:** un mismo caso aceptaba dos resultados sin condición determinista. | Scenario Outline separa timeout de respuesta 503/OUTCOME_UNKNOWN y corte sin HTTP final; ambos convergen en recuperación del único resultado persistido. |

Se corrigieron las seis inconsistencias y se volvió a contrastar la coherencia de campos/rutas/estados. Los SHA de la revisión congelada 2.0 se conservan en §11 para distinguirla de los entregables finales. No se declaran estas correcciones como seis pruebas ejecutadas.

## 3. HU-01 — Segunda evaluación

### Paso 1. INVEST

| Criterio | Antes | Después | Juicio de auditoría |
|---|---|---|---|
| I | 4 | 4 | Entrega inventario sin depender de pagos; documentación integra el alta. |
| N | 4 | 4 | Valor y reglas separados de DT de validación; tecnología de almacenamiento aún negociable. |
| V | 5 | 5 | Identifica la pieza vendible y documentada. |
| E | 3 | 4 | Campos, roles, métodos y errores delimitan el trabajo; falta estimación del equipo y elección de persistencia, no una regla comercial. |
| S | 3 | 4 | Alta indivisible más consulta; sin edición ni carga de archivos, alcance más acotado. |
| T | 2 | 4 | Hay HTTP, código, normalización, conteos y BVA; matriz exhaustiva de longitudes/campos aún debe completarse (R2-07). |

### Paso 2. Matriz de seis controles y hallazgos

| ID Hallazgo / control | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido / evidencia de cierre |
|---|---|---|---|---|
| H01-01/03 — CD | Ambigüedad y excepción | v1 CA-1/4 | Pieza inválida o duplicada. | RF-01, DT-08; U01-S2/S3/S4. Peso > 0, solo metales permitidos y código único. |
| H01-02/04 — CD | Ambigüedad y excepción | v1 CA-2 | Alta sin documentación o garantía incorrectamente excluida. | RF-02; DT-08; U01-S1/S3. Ambas referencias obligatorias; piedra admite garantía. |
| H01-05 — CD | Concurrencia/idempotencia | v1 CA-1 | Altas dobles por sesiones/reintento. | DT-05; U01-S4; claves distintas no eluden unicidad. |
| H01-06 — CD | Concurrencia / inmutabilidad | v1 CA-3 | Consulta vieja o peso cambiado contamina una venta. | DT-06/08; ninguna edición, disponibilidad revalidada en POST financiero. U03-S8, U04A-S3. |
| H01-07 — CD con R2-07 | Fronteras de datos | v1 CA-1/4 | Desacuerdo de precisión, talla o máximo. | DT-01/08 fijan dominios; U01-S2/S3 y A01-S1. Resta ampliar combinaciones de longitudes. |
| H01-08 — CD | Seguridad | v1 CA-1/2/3 | Alta no autorizada o texto interpretado como instrucciones. | DT-08/09; U01-S5 y T-05/T-06/T-09; renderizado textual especificado, no probado. |

### Paso 3. Preguntas Three Amigos de validación

No reabren D-01 a D-11. Las respuestas definirán evidencia/alcance de una futura ejecución, no permisos para continuar esta entrega.

1. **PO:** ¿Qué muestras de códigos de 32 caracteres y tallas 1/40 incluiremos en la revisión del flujo para comprobar que los límites técnicos se entienden?
2. **PO:** ¿Qué ejemplo ficticio de certificación y de garantía debe mostrarse primero para revisar que ambas alternativas son reconocibles?
3. **Tech Lead:** ¿Qué comprobación de unicidad persistente y qué prueba con dos sesiones demostrarán U01-S4 sin depender de deshabilitar un botón?
4. **Tech Lead:** ¿Cómo verificaremos longitudes en puntos de código y renderizado literal sin registrar entradas completas en las evidencias?

### Paso 4. Historia mejorada y Gherkin adicional

Narrativa autoritativa: `05 §2`; RF-01/02, restricciones DT-01/05/07/08/09 y SLA DT-10. Aceptación principal, negativa y de concurrencia: U01-S1 a U01-S5. Añadir esta frontera de normalización a la futura suite, sin duplicar el resto:

```gherkin
Feature: Auditoría adicional HU-01
  @RF_01 @DT_08
  Scenario Outline: A01-S1 Límites de longitud del código
    Given ADM1 y una pieza nueva con los demás campos completos y válidos
    When se intenta POST /rings con código compuesto por <longitud> letras A
    Then HTTP <http> con resultado <resultado> y <altas> piezas nuevas
    Examples:
      | longitud | http | resultado        | altas |
      | 0        | 422  | VALIDATION_ERROR | 0     |
      | 1        | 201  | DISPONIBLE       | 1     |
      | 32       | 201  | DISPONIBLE       | 1     |
      | 33       | 422  | VALIDATION_ERROR | 0     |
```

## 4. HU-02 — Segunda evaluación

### Paso 1. INVEST

| Criterio | Antes | Después | Juicio de auditoría |
|---|---|---|---|
| I | 3 | 3 | Valoración requiere pieza; mantenimiento de tarifas puede entregarse separado. |
| N | 4 | 4 | No fuerza mecanismo de almacenamiento; política de versión sí es contrato autorizado. |
| V | 5 | 5 | Evita cobrar incluidos y reescribir pactos. |
| E | 2 | 4 | Versiones, selección, redondeo y tarifa ausente definidos; dimensionar historial/carga corresponde al equipo. |
| S | 2 | 3 | Sigue reuniendo administración de tarifas y valoración; recomendable estimar esos dos cortes. |
| T | 2 | 4 | Fórmula, empate serializado y replay observables; añadir precio redondeado cero y completar BVA de fechas/motivo. |

### Paso 2. Matriz de seis controles y hallazgos

| ID Hallazgo / control | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido / evidencia de cierre |
|---|---|---|---|---|
| H02-01/02 — CD | Ambigüedad | v1 CA-1/2/3 | Tarifa de otro metal, moneda/componente incorrectos o recargo. | RF-03/04; RN-02; DT-02/06; U02-S1/S3. |
| H02-03 — CD | Excepción | v1 CA-1/2 | Sustitución de tarifa ausente por cero o por ayer. | DT-07 RATE_MISSING; U02-S4; A04A-S1. |
| H02-04 — CD | Excepción / histórico | v1 CA-4 | Operaciones antiguas cambian al corregir tarifa. | DT-06; U02-S1; T-08; R2-03 corregido. |
| H02-05 — CD | Concurrencia | v1 CA-1/2 | Tarifa y componentes de versiones distintas. | DT-03/06; U02-S5 y U03-S8; R2-01 corregido. |
| H02-06 — CD | Concurrencia/idempotencia | v1 CA-1/4 | Doble versión por replay o correcciones perdidas. | DT-05/06; U02-S5/S6. Dos UUID distintos sí pueden crear dos versiones; mismo UUID no. |
| H02-07/08 — CD con R2-07 | Fronteras y seguridad | v1 CA-1/2/4 | Céntimos erróneos, tarifa negativa o corrección sin permiso. | DT-01/02/08/09; U02-S2/S3, T-05; A02-S1 cubre cero derivado. |

### Paso 3. Preguntas Three Amigos de validación

1. **PO:** ¿Qué caso ficticio de corrección del mismo día revisaremos para comprobar que el vendedor comprende el precio nuevo y el pacto anterior?
2. **PO:** ¿Qué muestra de ausencia de tarifa priorizamos en la revisión de mensajes: cotización nueva o liquidación fuera de protección?
3. **Tech Lead:** ¿Cómo se demostrará que las versiones 2/3 observadas bajo carrera corresponden al orden serializado y no a pérdida de actualizaciones?
4. **Tech Lead:** ¿Qué evidencia conservará cada operación para reconstruir una recotización sin consultar el catálogo mutable, incluyendo el caso en que no gana?

### Paso 4. Historia mejorada y Gherkin adicional

Narrativa autoritativa `05 §3`; RF-03/04/12, DT-01/02/05/06/07 y SLA DT-10. U02-S1 a U02-S6 cubren los cuatro tipos de escenario de la skill. A02-S1 aclara que peso/tarifa positivos no garantizan precio positivo después de redondear:

```gherkin
Feature: Auditoría adicional HU-02
  @RF_04 @DT_02
  Scenario Outline: A02-S1 Frontera de precio positivo después de HALF_UP
    Given una pieza con peso "<peso>", piedra "0.00" y tarifa del día "1.00"
    When GET de su precio
    Then HTTP <http> con resultado <resultado>
      And se crean 0 pagos, 0 reservas y 0 ventas
    Examples:
      | peso  | http | resultado           |
      | 0.004 | 422  | PRICE_NOT_POSITIVE  |
      | 0.005 | 200  | price 0.01          |
      | 0.006 | 200  | price 0.01          |
```

## 5. HU-03 — Segunda evaluación

### Paso 1. INVEST

| Criterio | Antes | Después | Juicio de auditoría |
|---|---|---|---|
| I | 2 | 2 | Reserva depende legítimamente de pieza, tarifa y cliente; esa dependencia no desaparece al precisar contratos. |
| N | 4 | 4 | Reglas cerradas por PO y decisiones de API separadas de la narrativa. |
| V | 5 | 5 | Exclusividad y anticipo mantienen el propósito original. |
| E | 2 | 4 | Rango exacto, plazos, estado, reloj, precio esperado y replay definidos; queda dimensionar transacción/recuperación con equipo. |
| S | 2 | 3 | Capacidad cliente reutilizable está identificada pero forma parte de la entrega; separar su estimación de la reserva sin fragmentar el efecto financiero. |
| T | 2 | 4 | Conteos, saldos, fechas y errores deterministas; falta completar combinaciones de validación y precedencia (R2-07). |

### Paso 2. Matriz de seis controles y hallazgos

| ID Hallazgo / control | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido / evidencia de cierre |
|---|---|---|---|---|
| H03-01 — CD | Ambigüedad / frontera | v1 CA-2 | Adelanto por debajo del mínimo o igual/superior al total. | RN-04; DT-02; U03-S3/S9. Precio 0.01 explícitamente no reservable. |
| H03-02/08 — CD | Ambigüedad temporal / alcance | v1 CA-4/5 | Confundir fin de protección, mes y liberación/ocultamiento. | RN-05/07/08; DT-03/04; U03-S1/S7, U04B-S5/S6, U05-S7. |
| H03-03 — CD | Excepción de datos | v1 CA-1/3 | Cliente incompleto o imposible identificar devolución. | RF-05; DT-08; U03-S2 y A03-S1; cliente creado antes del dinero. |
| H03-04 — CD | Excepción / atomicidad | v1 CA-1/2/3 | Adelanto sin reserva o pieza comprometida sin dinero registrado. | RF-06; DT-04/05; T-03/T-04. No implica que un cliente previo deba borrarse. |
| H03-05/06 — CD | Concurrencia/idempotencia | v1 CA-1/2/3/5 | Doble compromiso o adelanto. | U03-S5/S6, T-01/T-02; UUID y unicidad de pieza son controles distintos. |
| H03-07 — CD con R2-07 | Fronteras y seguridad | v1 CA-1/2/3 | Precio/rol manipulados o saldo negativo. | DT-02/06/08/09; U03-S3/S8 y T-05/T-06; actor/rol no vienen del cuerpo. |

### Paso 3. Preguntas Three Amigos de validación

1. **PO:** ¿Qué ejemplo de adelanto superior al mínimo pero inferior al total priorizamos para revisar que la devolución posterior usa lo recibido y no el 35 %?
2. **PO:** ¿Qué conjunto de clientes ficticios de prueba permitirá revisar duplicidad de documento sin introducir datos reales ni inferir reglas de DNI?
3. **Tech Lead:** ¿Qué punto de sincronización de la prueba hará competir de verdad reserva/venta, en vez de ejecutar dos acciones consecutivas?
4. **Tech Lead:** ¿Cómo se inspeccionarán los efectos antes/después de rollback y las claves persistentes tras reinicio sin exponer el contenido de cliente?

### Paso 4. Historia mejorada y Gherkin adicional

Narrativa `05 §4`; RF-04/05/06/07/12 y DT-01 a DT-10 aplicables. U03-S1 a U03-S9 son la reescritura única. Las fechas usan reloj de prueba, no parámetros retroactivos de producción. Añadir duplicidad del cliente normalizado:

```gherkin
Feature: Auditoría adicional HU-03
  @RF_05 @DT_08
  Scenario: A03-S1 Documento de cliente duplicado tras normalización
    Given existe C1 con document "QA-001"
    When VEN1 POST /customers con document " qa-001 " y los demás campos válidos
    Then HTTP 409 con error.code DUPLICATE_CUSTOMER_DOCUMENT
      And sigue existiendo un solo cliente con documento QA-001
      And se crean 0 reservas y 0 pagos
```

## 6. HU-04A — Segunda evaluación de venta directa

### Paso 1. INVEST

| Criterio | Antes HU-04 | Después HU-04A | Juicio de auditoría |
|---|---|---|---|
| I | 2 | 3 | No necesita reserva, aunque sí inventario, tarifa y cliente. |
| N | 4 | 4 | Un resultado comercial claro, sin exigir motor técnico. |
| V | 5 | 5 | Completa ingreso e inventario. |
| E | 1 | 4 | Campos, pago exacto, precio esperado y errores ya permiten dimensionar el flujo de venta. |
| S | 1 | 4 | Se separó liquidación y sus calendarios; queda una venta directa vertical. |
| T | 2 | 4 | Pagar ±0.01, pieza no disponible, carrera y replay son comprobables; completar casos cruzados de cambio de día/versión. |

La columna «antes» pertenece al padre HU-04, no a una HU-04A histórica inexistente. No se suman ni promedian puntos de ambos hijos para aparentar mejora.

### Paso 2. Matriz de seis controles y hallazgos

| ID Hallazgo / control | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido / evidencia de cierre |
|---|---|---|---|---|
| H04-03, pago — CD | Ambigüedad / frontera | v1 CA-1 | Venta incompleta o sobrepago. | RN-09; DT-02; U04A-S2 con −0.01, igualdad y +0.01. |
| H04-03, disponibilidad — CD | Excepción | v1 CA-1/4 | Vender pieza reservada o ya vendida. | RF-07/09; U04A-S3. |
| Control tarifa — CD | Excepción | v2 U04A-S1 | Tarifa de ayer o precio no consentido por cliente/vendedor. | DT-06/07; U03-S8 como patrón común de PRICE_CHANGED; A04A-S1. |
| H04-05 — CD | Concurrencia | v1 CA-1/4 | Dos ventas o reserva/venta. | U04A-S4, U03-S5; un solo ganador y su pago. |
| H04-06 — CD | Idempotencia / fallo | v1 CA-1/5 | Duplicar venta/pago al reintentar. | U04A-S5; T-01/T-03/T-04; replay precede revalidar disponibilidad. |
| H04-08 — CD con R2-07 | Seguridad / histórico | v1 CA-5 | Venta sin cliente o evidencia/permiso incorrectos. | RF-05/12; DT-08/09; T-05/T-08/T-09; falta ampliar tabla de precedencia cruzada. |

### Paso 3. Preguntas Three Amigos de validación

1. **PO:** ¿Qué ejemplos de venta de oro y plata conviene usar en la revisión del desglose para comprobar que los incluidos nunca aparecen como cargos adicionales?
2. **PO:** ¿Qué presentación de RATE_MISSING frente a PRICE_CHANGED revisaremos primero para que no se interprete un rechazo como un cobro realizado?
3. **Tech Lead:** ¿Qué evidencia relacionará un solo payment_id con un solo sale_id bajo carrera y reintento desde dos sesiones?
4. **Tech Lead:** ¿Cómo se fijará el reloj y la versión aplicable en pruebas de cambio de fecha sin permitir que el cliente de negocio fuerce fechas de pago?

### Paso 4. Historia mejorada y Gherkin adicional

Narrativa `05 §5`; RF-04/05/07/09/12, DT-02/03/04/05/06/07/09 y SLA DT-10. U04A-S1 a U04A-S5 definen aceptación; el siguiente caso distingue nueva intención de replay del día anterior:

```gherkin
Feature: Auditoría adicional HU-04A
  @RF_04 @RF_09 @DT_06
  Scenario: A04A-S1 Nueva venta después de medianoche sin tarifa nueva
    Given una consulta de ayer de A1 disponible por "1500.00" con versión TV1
      And hoy no existe tarifa para su metal
    When VEN1 intenta una nueva venta con clave nueva y los datos de la consulta de ayer
    Then HTTP 409 con error.code RATE_MISSING
      And existen 0 ventas y 0 pagos y A1 sigue DISPONIBLE
```

## 7. HU-04B — Segunda evaluación de liquidación

### Paso 1. INVEST

| Criterio | Antes HU-04 | Después HU-04B | Juicio de auditoría |
|---|---|---|---|
| I | 2 | 2 | Necesita reserva y calendario; no se debe ocultar esta dependencia. |
| N | 4 | 4 | Precio máximo y cortes fijados; solución de serialización negociable si cumple contrato. |
| V | 5 | 5 | Cobro final correcto sin duplicar el adelanto. |
| E | 1 | 4 | Las fórmulas, snapshots y momento de decisión ya tienen definición; implementación de transacciones requiere estimación. |
| S | 1 | 3 | Más acotada que padre, pero dos regímenes de precio, expiración y recuperación siguen siendo trabajo significativo. |
| T | 2 | 4 | Importes, equality temporal y errores tienen oráculo; R2-02/04/06 corregidos; ampliar combinaciones de tarifa/corte/timeout. |

### Paso 2. Matriz de seis controles y hallazgos

| ID Hallazgo / control | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido / evidencia de cierre |
|---|---|---|---|---|
| H04-01/07 — CD | Ambigüedad / fronteras | v1 CA-2/3 | Rebajar precio o mover piedra/adelanto indebidamente. | RN-06; DT-02; U04B-S2/S3; R2-02 y A04B-S1 para evidencia del máximo. |
| H04-02 — CD | Ambigüedad temporal | v1 CA-2 | Liquidación en fecha prohibida o recotización adelantada. | DT-03; U04B-S5/S6 con milisegundo anterior, igualdad y posterior. |
| H04-03/08 — CD | Excepción y seguridad | v1 CA-2/5 | Titular distinto o pago incompleto sin evidencia. | DT-07/09; U04B-S1/S3/S4; T-08/T-09. |
| H04-04 — CD | Excepción | v1 CA-3 | Inventar tarifa al liquidar, o bloquear indebidamente precio protegido. | U04B-S1/S4; RATE_MISSING solo si hay que recotizar. |
| H04-05 — CD | Concurrencia | v1 CA-2/4 | Liquidación y vencimiento cierran dos caminos. | DT-03/04/11; U04B-S6; R2-04 corregido. |
| H04-06 — CD con R2-07 | Concurrencia/idempotencia | v1 CA-2/5 | Segundo cobro después de confirmar o rollback parcial. | U04B-S7, T-02/T-03/T-04; R2-06 elimina OR no condicionado. |

### Paso 3. Preguntas Three Amigos de validación

1. **PO:** ¿Qué muestra de tarifa a la baja usaremos para revisar que el precio final conserva el original y que la piedra no se recotiza?
2. **PO:** ¿Qué ejemplo de cruce de protección y domingo debe incluir la demostración de plazos para distinguir protección de vigencia definitiva?
3. **Tech Lead:** ¿Qué barrera de prueba permitirá situar `t*` antes, en y después del corte, independientemente de la hora de llegada y del final de respuesta?
4. **Tech Lead:** ¿Cómo demostraremos persistencia conjunta del snapshot original, candidato no ganador y snapshot final, incluida la reproducción de una liquidación ya vencida en el reloj actual?

### Paso 4. Historia mejorada y Gherkin adicional

Narrativa `05 §6`; RF-04/05/07/08/09/10/12 y DT-02/03/04/05/06/07/11. SLA DT-10. U04B-S1 a U04B-S8 definen flujos; el siguiente esquema prueba específicamente la corrección R2-02 sin alterar RN-06:

```gherkin
Feature: Auditoría adicional HU-04B
  @RF_08 @RF_12
  Scenario Outline: A04B-S1 Snapshot candidato y snapshot final no se confunden
    Given una reserva fuera de protección con original_price "1500.00", TV1 y adelanto "525.00"
      And TV2 recalcula el precio "<candidato>"
    When consulto settlement-quote y liquido su saldo exacto con expected_tariff_version_id TV2
    Then HTTP 201 y final_price es "<final>"
      And original_pricing_snapshot.tariff_version_id es TV1
      And recalculation_snapshot.tariff_version_id es TV2 y recalculated_price es "<candidato>"
      And pricing_snapshot.tariff_version_id es <elegida>
      And tariff_version_id de primer nivel es TV2
    Examples:
      | candidato | final   | elegida |
      | 1400.00   | 1500.00 | TV1     |
      | 1500.00   | 1500.00 | TV1     |
      | 1750.00   | 1750.00 | TV2     |
```

## 8. HU-05 — Segunda evaluación

### Paso 1. INVEST

| Criterio | Antes | Después | Juicio de auditoría |
|---|---|---|---|
| I | 2 | 2 | Requiere reserva/pago y exclusión con liquidación. |
| N | 4 | 4 | Confirmación simulada y rol explícitos; infraestructura del detector sigue negociable. |
| V | 5 | 5 | Protege importe recibido y libera inventario correctamente. |
| E | 2 | 4 | Corte, evidencia simulada, unicidad y recuperación definidos; estimar implementación y pruebas de reinicio. |
| S | 2 | 3 | Detección más devolución siguen siendo dos capacidades; dimensionarlas por separado sin liberar antes de confirmar. |
| T | 2 | 4 | Hay errores/estados/conteos, carrera entre administradores y replay antiguo; falta ampliar validación del titular en ese endpoint y de referencias extremas. |

### Paso 2. Matriz de seis controles y hallazgos

| ID Hallazgo / control | Categoría de Defecto | Criterio Original Afectado | Riesgo en Producción / Impacto | Regla o RF Omitido / evidencia de cierre |
|---|---|---|---|---|
| H05-01 — CD | Ambigüedad temporal | v1 CA-1 | Mes interpretado como 30 días o igualdad admitiendo liquidar. | DT-03/11; U03-S7, U04B-S6, U05-S7; domingo no prolonga. |
| H05-02/07 — CD con R2-07 | Ambigüedad / frontera | v1 CA-2/3 | Devolver mínimo/cotización en vez de importe real, o a otro cliente. | RF-11; U05-S1/S2/S4, A05-S1; importe real 600.00 aunque mínimo 525.00. |
| H05-03 — CD | Excepción | v1 CA-1/4 | Vender antes de devolver o liquidar ya vencida. | DT-04/11; U04B-S4/S6, U05-S7. Pieza RESERVADA durante deuda. |
| H05-04 — CD | Excepción / fallo | v1 CA-3/4 | Liberar sin confirmación o segundo movimiento tras timeout. | DT-05/11; T-03/T-04; rollback probado frente a resultado incierto. |
| H05-05/06 — CD | Concurrencia/idempotencia | v1 CA-1/3/5 | Venta/devolución simultánea o devoluciones duplicadas, incluso con claves distintas. | U04B-S6, U05-S5/S6; unicidad por reserva además del UUID. |
| H05-08 — CD | Seguridad / trazabilidad | v1 CA-2/5 | Confirmación sin rol o sin evidencia rastreable. | DT-09/11; U05-S1/S3/S8 y T-09; referencia simulada no se presenta como comprobación bancaria. |

### Paso 3. Preguntas Three Amigos de validación

1. **PO:** ¿Qué caso con adelanto mayor al mínimo se usará para revisar el importe devuelto sin porcentaje ni deducciones?
2. **PO:** ¿Qué referencia sintética se mostrará en la revisión para hacer explícito que la confirmación es del administrador y no de un banco?
3. **Tech Lead:** ¿Cómo verificaremos la primera pasada del detector después de reinicio y la lectura efectiva vencida antes de que materialice el estado?
4. **Tech Lead:** ¿Qué evidencia probará que un replay antiguo no libera una nueva reserva y que dos administradores no generan dos devoluciones con claves distintas?

### Paso 4. Historia mejorada y Gherkin adicional

Narrativa `05 §7`; RF-05/10/11/12 y DT-03/04/05/07/08/09/11; SLA DT-10. U05-S1 a U05-S8 son la reescritura. Añadir titular explícito en este endpoint:

```gherkin
Feature: Auditoría adicional HU-05
  @RF_05 @RF_11
  Scenario: A05-S1 Devolución asociada a cliente distinto del titular
    Given una reserva vencida de C1 con importe recibido "600.00", sin devolución
      And C2 existe y la referencia simulada del intento no está usada
    When ADM1 intenta confirmar devolución "600.00" asociada a C2
    Then HTTP 409 con error.code CUSTOMER_MISMATCH
      And existen 0 devoluciones de ese intento
      And la pieza sigue RESERVADA y la obligación efectiva "600.00" sigue vinculada a C1
```

## 9. Comparación y trazabilidad consolidada

### 9.1 Antes y después, sin porcentajes artificiales

| Dimensión | Auditoría inicial | Después del refinamiento y segunda pasada |
|---|---|---|
| Base | RN/RF y propuestas RNF/convenciones sin aceptación. | RNF/convenciones aceptados por usuario; DT diferenciadas de negocio. |
| D-01 a D-11 | Once decisiones pendientes. | Once definiciones documentadas; mapa de cierre en `04 §7`. |
| Hallazgos iniciales | 40 defectos de especificación. | Los 40 cuentan con tratamiento trazable en tablas de §3 a §8; cierre documental, sin pruebas de implementación. |
| INVEST | E entre 1–3 y T=2 en las cinco historias; HU-04 excesivamente amplia. | E=4 y T=4, con deuda de estimación/cobertura explícita; HU-04 dividida en venta y liquidación; I no aumenta donde la dependencia es real. |
| Finanzas | Fórmula general, mínimo y saldos incompletamente verificables. | HALF_UP, ceil mínimo, máximo P0−0.01, exactitud y candidato/final con snapshots definidos. |
| Tiempo | Cortes, igualdad y meses cortos pendientes. | Corte de protección exclusivo, vencimiento al alcanzar, mes ajustado, reloj servidor y punto `t*`. |
| Carreras | Sin contratos; riesgo doble reserva/venta/devolución. | Un solo ganador por pieza/reserva, UUID global con replay/recuperación y unicidad de dominio adicional. |
| REST y validación | No contratados. | Rutas, roles, campos, errores, precedencia y objetivos de servicio definidos como decisiones técnicas. |
| Gherkin | 40 escenarios propuestos y muchos condicionados. | 51 escenarios en `05` y 6 adicionales de auditoría; contratos definidos, sin condicionales de aprobación. No son 57 pruebas ejecutadas. |
| Segunda pasada | No existía. | Seis defectos nuevos corregidos; deuda R2-07 y limitaciones L-01 a L-03 visibles. |

Los valores INVEST son juicios ordinales, no métricas de calidad porcentual ni certificación. El tamaño del equipo, capacidad y estimación de Sprint no fueron proporcionados: no se inventan puntos ni se declara DoR/Sprint aprobado.

### 9.2 RF, RNF y decisiones cubiertos

| Cobertura | Evidencia final representativa |
|---|---|
| RF-01/02 | `04 DT-08`, `05 U01-S1` a `U01-S5`, A01-S1. |
| RF-03/04 | `04 DT-01/02/06`, U02-S1 a U02-S6, U03-S8, U04B-S8, A02-S1. |
| RF-05 | `04 DT-08/09`, U03-S2, A03-S1, U04B-S4, A05-S1. |
| RF-06/07 | U03-S1/S3/S4/S5/S6/S7/S9; U04A-S3 y U05-S6. |
| RF-08/09 | U04A-S1/S2/S4/S5; U04B-S1/S2/S3/S4/S5/S6/S7/S8 y A04B-S1. |
| RF-10/11 | U04B-S6, U05-S1 a U05-S8 y A05-S1. |
| RF-12 | U02-S1, U03-S1, U04A-S1, U04B-S2/S7, U05-S1/S6 y T-08; snapshots corregidos por R2-02. |
| RNF-01 | U02-S3, U03-S3, U04B-S2 y A02-S1; decimal/escala en DT-01/02. |
| RNF-02 | U01-S4, U02-S5, U03-S5, U04A-S4, U04B-S6, U05-S5 y T-04. |
| RNF-03 | U02-S6, U03-S6, U04A-S5, U04B-S7, U05-S6 y T-01/T-02/T-03/T-07. |
| RNF-04/05/06 | U01-S5, U03-S2, U05-S3 y T-05 a T-10; estados/códigos en cada rechazo. |
| D-01 a D-11 | `04 §7` enlaza cada cierre a RN/RF/DT y distingue origen usuario de detalle delegado. |

No se añadieron RN fuera de alcance ni pagos reales, OTP, biometría, QR, automatización de tarifas o documentos legales. Los límites de talla, peso, precios y referencias son decisiones de validación técnica; podrán revisarse por cambio controlado sin reescribir históricos.

## 10. Hallazgos y riesgos que permanecen

| ID | Estado / prioridad | Observación y alcance práctico | Acción/evidencia futura y responsable |
|---|---|---|---|
| R2-07 | Abierto, **P2 de cobertura documental** | Gherkin contiene fronteras y seis ampliaciones, pero no una matriz exhaustiva de todos los campos y precedencias. Quedan longitudes de documentos/referencias, máximos de piedra e importe, motivos/fechas de tarifa, paginación y combinaciones de defectos. Los dominios están definidos, no hay decisión D abierta. | QE: matriz de BVA por DT-08 y tabla de precedencia DT-07 antes de cerrar diseño de pruebas/automatización. Oráculos ya definidos; no inventar nuevos límites. |
| L-01 | Limitación explícita, **P2** | Listas con offset son vistas por consulta. Con escrituras entre páginas puede variar la composición; no se promete extracción histórica consistente para conciliación o exportación. La API de detalle/snapshots conserva cada operación. | PO/QE: mantener alcance de consulta interna. Si se requiere exportación consistente, refinar snapshot/cursor como cambio de alcance. No declarar una conciliación completa a partir de páginas mezcladas. |
| L-02 | Evidencia pendiente, **riesgo financiero alto si falla al implementar** | Atomicidad, UUID persistente, exclusión de carreras y recuperación ≤10 s están especificadas, pero sin aplicación no existe evidencia de que se cumplan. Esto no es un nuevo defecto documental P0 ni un cierre de riesgo en ejecución. | Desarrollo/QE en etapa posterior: transacciones reales, pruebas de carrera/timeout/reinicio y verificación de historial. No habilitar pagos reales por esta documentación. |
| L-03 | Evidencia pendiente, **P2** | Objetivos DT-10 y detector de 60 s no se han medido; autenticación por sesiones de entorno y datos sintéticos solo cubre el prototipo, no operación productiva ni autenticidad de pago/certificados. | QE/Tech Lead: medir entorno de referencia, registrar resultados y revisar alcance si se solicitan identidad o pagos reales. Sin extrapolar el SLA a producción. |

No queda contradicción documental financiera P0 conocida tras las correcciones. Se mantiene una deuda de cobertura identificada y tres límites/evidencias pendientes; «sin P0 conocido» no demuestra ausencia de defectos ni habilita desarrollo sin la revisión solicitada. No se exige otra aprobación para escribir estos documentos: ya se ejecutó lo autorizado.

## 11. Verificación y conservación

Se verificaron cálculos de fixtures y calendarios por aritmética decimal/fechas, estructura de bloques y tablas, identificadores, conteos y conservación de originales. Las verificaciones concretas y sus límites se registran al final de esta sección. No hay aplicación, servidor, suite de integración o prueba de carga ejecutados. El parser Cucumber/Gherkin no está instalado en el workspace; no se instaló ni se presentó el control estructural como parseo oficial.

**Congelado antes de segunda pasada (revisión 2.0, no confundir con final 2.1):**

| Archivo | SHA-256 antes de corregir R2-01 a R2-06 |
|---|---|
| `04_requerimientos_aurum_v2.md` | `B0C9EBFFCE78DBF26186449E0C53387BF5D2CC0CC7E8D30770A34CE93DD2A2FD` |
| `05_historias_usuario_refinadas_aurum.md` | `E2E2D2B8B7015276C086054CD04014B3AC25E65EE885872BC696116E7B92B781` |

**Originales que deben permanecer intactos:**

| Archivo | SHA-256 de referencia |
|---|---|
| `01_requerimientos_aurum.md` | `D3E09F03F46036732A375005BADF84A696D0108FEC5AA12DC1904EEFCEB95749` |
| `02_historias_usuario_base_aurum.md` | `936032E137A3205A33DC5AE428999EC87E063EB17D6E030D349D7F1B1E423BC9` |
| `03_auditoria_inicial_aurum.md` | `2AB3837688ADF19F60DC69C4806839187A8619353F0B7B9B1634BA0FE8C5D472` |

**Resultado de los controles documentales:** las tres huellas originales coincidieron después de las escrituras; también permaneció intacta la skill CODEX local. El control estructural detectó 7 Features, 51 escenarios, 19 esquemas/Examples y 71 filas de ejemplo en `05`; 6 Features, 6 escenarios, 3 esquemas/Examples y 10 filas en este informe. Identificadores de escenario únicos, columnas/filas alineadas, placeholders con columna correspondiente y bloques cerrados; cero errores estructurales detectados. Los seis apartados de HU contienen los cuatro pasos y 24 preguntas (12 PO/12 Tech Lead). Los 40 IDs iniciales tienen enlace de tratamiento. Esto no valida semántica de pasos ni sustituye un parser oficial.

Con aritmética decimal se comprobó HALF_UP(1.005)=1.01, mínimo de 35 % de 1000.01 elevado al céntimo=350.01 y precio máximo derivado de los límites de campos=109999889.99, inferior al techo de importe 999999999.99. Se contrastaron enero→febrero de 2027/2028 (28/29 días), además de los domingos y seis días de atención usados en la primera auditoría. No se midieron los objetivos de latencia ni los plazos de recuperación del aplicativo.

**Huellas de los entregables corregidos 2.1:** `04` = `D15D63FC628B14161E7175FEEF7E32B2ADC77F33037EEA5AC7FDE520AE807613`; `05` = `D86C97BD93246295F5C06D1F76B6D4B5ECD426627087301CFDCECCC86A0AEDF1`. Este informe no se autoidentifica mediante su propia huella para evitar una referencia circular.

**Punto de parada:** entregar 04/05/06 para revisión del usuario; no desarrollar, desplegar ni automatizar el aplicativo. El expediente permite revisar qué se aprobó, qué se definió técnicamente, qué se corrigió y qué evidencia falta.
