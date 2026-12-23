# Aurum — Historias de usuario refinadas

**Versión:** 2.1 — corregida durante la segunda auditoría · **Fecha:** 22/12/2026, America/Lima.  
**Base normativa única:** `04_requerimientos_aurum_v2.md`. **Origen del backlog:** `02_historias_usuario_base_aurum.md`.  
**Estado:** criterios documentados para revisión; ningún escenario está implementado, automatizado o ejecutado.

## 1. Convenciones y trazabilidad del refinamiento

HU-01/02/03/05 conservan identidad. HU-04 se divide en **HU-04A venta directa** y **HU-04B liquidación** para separar dos resultados de negocio; no se duplica la capacidad común de cliente ni el historial. Los contratos, campos, roles, límites y objetivos de servicio se referencian por DT en `04`, sin volver a copiarlos aquí.

Los nombres `A1`, `C1`, `C2`, `TV1`, `K1` y `K2` de los escenarios son alias de fixtures: respectivamente UUID v4 distintos de pieza, clientes, versión y claves; se sustituyen por UUID canónicos válidos al automatizar. Cada escenario/filas de Examples empieza con dataset aislado, salvo que explícitamente describa secuencia/replay. Las referencias `SIM-...` son ficticias y distintas salvo prueba de duplicidad. No son credenciales.

Fixture F: pieza A1 disponible, código A-001, ORO_18K, talla 16, peso `5.000`, piedra natural diamante valor `500.00`, certificado metal MET-001, documento piedra GARANTIA/GAR-001; tarifa TV1 `200.00` del día local; precio `1500.00`. C1: nombre Cliente Uno, documento QA-001, teléfono +51000000001, correo uno@example.test; C2 análogo con QA-002 y dos@example.test. Sesiones autenticadas ADM1 ADMINISTRADOR y VEN1 VENDEDOR, salvo prueba negativa. Cualquier «solicitud válida» usa estos campos, una referencia simulada nueva, `expected_price` y `expected_tariff_version_id` del precio aplicable; no presupone validar un cliente real. Reloj controlable **solo en entorno de pruebas**, no por campos de la API de negocio.

**Oráculo común sin efectos:** un rechazo de un intento no crea pagos/ventas/reservas/devoluciones ni altera disponibilidad o importes por ese intento; un cliente creado previamente no se elimina. Se admite registro de intento y vencimiento independiente conforme DT-04/11. Todos los escenarios financieros verifican este oráculo en respuestas no 2xx.

| Historia v2 | RF | Decisiones | Auditoría inicial corregida | Dependencias |
|---|---|---|---|---|
| HU-01 | RF-01/02; consultas RF-12 | DT-01/05/07/08/09/10 | H01-01 a H01-08 | Ninguna operación de dinero. |
| HU-02 | RF-03/04/12 | DT-01/02/05/06/07/09/10 | H02-01 a H02-08 | Pieza de HU-01 para calcular precio. |
| HU-03 | RF-04/05/06/07/12 | DT-01 a DT-10 aplicables | H03-01 a H03-08 | HU-01/02; entrega también creación/consulta de cliente reutilizable sin reservar. |
| HU-04A | RF-04/05/07/09/12 | DT-02/03/04/05/06/07/09/10 | H04-03/05/06/08 y aspectos de precio | HU-01/02 y capacidad cliente de HU-03; no necesita una reserva previa. |
| HU-04B | RF-04/05/07/08/09/10/12 | DT-02/03/04/05/06/07/09/10/11 | H04-01 a H04-08 | Reserva HU-03; tarifa solo fuera de protección. |
| HU-05 | RF-05/10/11/12 | DT-03/04/05/07/08/09/10/11 | H05-01 a H05-08 | HU-03; exclusión con HU-04B. |

RNF-01 a RNF-06 aplican transversalmente según `04 §4`. Objetivos DT-10 se aplican a cada ruta de las historias, no son una promesa de rendimiento medido. Casos comunes T-01 a T-10 se heredan donde corresponda; no se repiten en cada Feature.

## 2. HU-01 — Inventario documentado

**Como** administrador, **quiero** dar de alta y consultar cada anillo identificable con sus materiales y documentos obligatorios, **para** comercializar solo piezas completas y distinguir su disponibilidad.

**Reglas/contrato:** RN-01/02/03/11; RF-01/02; DT-08/09 y POST/GET `/rings`. Alta atómica, una pieza por código normalizado, sin endpoint de edición. SLA DT-10; replay y errores DT-05/07. Los extremos de talla y peso son límites técnicos, no reglas gemológicas.

```gherkin
Feature: HU-01 Inventario documentado y único

  @RF_01 @RF_02
  Scenario: U01-S1 Alta completa y consulta
    Given ADM1 y los datos completos de F salvo que A1 aún no existe
    When POST /rings con clave K1 y los datos de A1
    Then HTTP 201 y Location apunta al detalle del nuevo anillo
      And existe exactamente una pieza A1 con estado DISPONIBLE
      And GET /rings/A1 devuelve HTTP 200 con peso "5.000" y ambas referencias documentales
      And la presentación incluye estuche iluminado y bolsa sin recargos

  @RF_01 @DT_08
  Scenario Outline: U01-S2 Fronteras de peso y escala
    Given ADM1 y una nueva pieza con todos sus otros campos válidos
    When POST /rings con net_weight_g "<peso>"
    Then HTTP <http> con resultado <resultado>
      And se crean <piezas> piezas
    Examples:
      | peso     | http | resultado        | piezas |
      | -0.001   | 422  | VALIDATION_ERROR | 0      |
      | 0.000    | 422  | VALIDATION_ERROR | 0      |
      | 0.001    | 201  | DISPONIBLE       | 1      |
      | 999.999  | 201  | DISPONIBLE       | 1      |
      | 1000.000 | 422  | VALIDATION_ERROR | 0      |
      | 1.0001   | 422  | VALIDATION_ERROR | 0      |

  @RF_01 @RF_02
  Scenario Outline: U01-S3 Rechazar dominio y documentación incompleta
    Given ADM1 y una nueva pieza con los demás campos válidos
    When POST /rings con la alteración <entrada>
    Then HTTP 422 con error.code VALIDATION_ERROR y fields contiene <campo>
      And se crean 0 piezas y 0 asociaciones documentales
    Examples:
      | entrada                         | campo                 |
      | metal ORO_14K                   | metal                 |
      | size 0                          | size                  |
      | size 41                         | size                  |
      | omitir certificado del metal    | metal_certificate_ref |
      | referencia de piedra vacía      | stone_document_ref    |
      | stone_value -0.01               | stone_value           |

  @RF_01 @RNF_02 @RNF_03
  Scenario: U01-S4 Altas concurrentes del mismo código normalizado
    Given dos administradores y ningún anillo con código A-001
    When registran simultáneamente códigos "a-001" y " A-001 " con claves distintas
    Then una solicitud devuelve HTTP 201 y la otra HTTP 409 con DUPLICATE_RING_CODE
      And existe exactamente una pieza con código A-001
      And repetir la clave ganadora con su cuerpo devuelve HTTP 201 e Idempotency-Replayed true
      And el número de piezas continúa en 1

  @RNF_04
  Scenario: U01-S5 Vendedor intenta dar de alta
    Given VEN1 y todos los datos válidos de una pieza nueva
    When POST /rings con una clave válida
    Then HTTP 403 con error.code FORBIDDEN
      And se crean 0 piezas
```

## 3. HU-02 — Tarifas versionadas y precio reproducible

**Como** administrador comercial, **quiero** registrar versiones de tarifas por metal/fecha y consultar su valoración desglosada, **para** actualizar precios sin alterar compromisos ni históricos previos.

**Reglas/contrato:** RN-02/06/11; RF-03/04/12; DT-01/02/06/07. POST/GET `/tariff-versions` y GET `/rings/{id}/price`; tarifas por administrador, consultas por ambos roles. Snapshot y versión se conservan por operación. SLA DT-10; replay DT-05.

```gherkin
Feature: HU-02 Tarifas versionadas y cotización

  @RF_03 @RF_04 @RF_12
  Scenario: U02-S1 Corregir tarifa sin reescribir una reserva
    Given A1 con los datos de F pero RESERVADA por una reserva anterior de precio "1500.00" usando TV1
    When ADM1 crea una versión TV2 de oro del mismo día con tarifa "250.00" y motivo válido
    Then HTTP 201 con version 2
      And el precio consultado de A1 es metal "1250.00" más piedra "500.00" igual a "1750.00"
      And la reserva anterior conserva precio "1500.00", metal "1000.00", piedra "500.00" y TV1
      And la tarifa de PLATA_950 no cambia

  @RF_03 @DT_08
  Scenario Outline: U02-S2 Fronteras de tarifa
    Given ADM1 y una fecha válida sin tarifa del metal evaluado
    When POST /tariff-versions con price_per_gram "<tarifa>" y los otros campos válidos
    Then HTTP <http> con resultado <resultado> y <versiones> versiones creadas
    Examples:
      | tarifa    | http | resultado        | versiones |
      | 0.00      | 422  | VALIDATION_ERROR | 0         |
      | 0.01      | 201  | version 1        | 1         |
      | 99999.99  | 201  | version 1        | 1         |
      | 100000.00 | 422  | VALIDATION_ERROR | 0         |

  @RF_04 @DT_02
  Scenario Outline: U02-S3 HALF_UP del componente metal
    Given una pieza con net_weight_g "<peso>" y stone_value "0.00"
      And tarifa vigente "1.00"
    When GET del precio de la pieza
    Then HTTP 200 y metal_value y price son "<precio>"
    Examples:
      | peso  | precio |
      | 1.004 | 1.00   |
      | 1.005 | 1.01   |
      | 1.006 | 1.01   |

  @RF_03 @RF_04
  Scenario: U02-S4 Falta tarifa del día
    Given una pieza válida sin tarifa de su metal para el día del servidor
    When GET de su precio
    Then HTTP 409 con error.code RATE_MISSING
      And no se devuelve precio comercial sustituto ni se crean movimientos

  @RNF_02 @RF_03
  Scenario: U02-S5 Correcciones simultáneas ordenadas
    Given TV1 y dos administradores con claves distintas
    When crean simultáneamente tarifas "210.00" y "220.00" para su mismo metal y fecha
    Then ambas solicitudes devuelven HTTP 201 con números de versión distintos 2 y 3
      And existen 3 versiones históricas para ese metal y fecha
      And la versión 3 según el orden serializado determina la siguiente cotización
      And cada precio y snapshot usan íntegramente una sola versión

  @RNF_03
  Scenario: U02-S6 Respuesta perdida al crear versión
    Given una versión creada con K1 pero cuya respuesta no llegó
    When ADM1 repite K1 y el mismo cuerpo
    Then HTTP 201 con Idempotency-Replayed true y el mismo UUID y version originales
      And se registra 0 versiones adicionales
```

## 4. HU-03 — Cliente y reserva con adelanto

**Como** vendedor, **quiero** identificar al cliente y reservar una pieza disponible registrando su adelanto, precio y plazos, **para** asegurar exclusividad y un saldo verificable.

**Reglas/contrato:** RN-04/05/07/08/10/11; RF-04/05/06/07/12; DT-01/02/03/04/06/08. Crear cliente con POST `/customers` es reutilizable e independiente de reservar; POST `/reservations` exige cliente existente. No elimina el cliente si falla la reserva. Reserva/adelanto/estado/snapshot/resultado se confirman juntos. SLA DT-10; UUID, errores y roles DT-05/07/09.

```gherkin
Feature: HU-03 Reserva exclusiva y cliente identificado

  @RF_05 @RF_06 @RF_07
  Scenario: U03-S1 Reservar con adelanto mínimo
    Given F y C1 creado con sus cuatro campos validados
      And reloj del servidor "2026-12-21T10:00:00.000-05:00"
    When VEN1 crea reserva para A1 y C1 con amount "525.00", expected_price "1500.00" y TV1
    Then HTTP 201 con reserva ACTIVA y pieza RESERVADA
      And existe un adelanto "525.00" y balance "975.00"
      And el snapshot conserva peso "5.000", tarifa "200.00", metal "1000.00", piedra "500.00" y TV1
      And protection_until es "2026-12-29T00:00:00.000-05:00"
      And expires_at es "2027-01-21T10:00:00.000-05:00"

  @RF_05 @DT_08
  Scenario Outline: U03-S2 Datos de cliente inválidos
    Given una solicitud de cliente con los demás campos iguales a C1 y documento aún inexistente
    When POST /customers con <alteracion>
    Then HTTP 422 con error.code VALIDATION_ERROR y fields contiene <campo>
      And se crean 0 clientes
    Examples:
      | alteracion                 | campo    |
      | name vacío                 | name     |
      | document QA                | document |
      | phone 12345                | phone    |
      | email uno@correo-real.com  | email    |
      | omitir document            | document |

  @RF_06 @DT_02
  Scenario Outline: U03-S3 Mínimo elevado al céntimo y máximo inferior al total
    Given una pieza disponible con precio "1000.01" y tarifa/versión esperada vigente
    When creo reserva con adelanto "<adelanto>" y cliente válido
    Then HTTP <http> con resultado <resultado>
      And existen <reservas> reservas y <pagos> adelantos del intento
      And la pieza queda <estado>
    Examples:
      | adelanto | http | resultado            | reservas | pagos | estado     |
      | 350.00   | 422  | ADVANCE_OUT_OF_RANGE | 0        | 0     | DISPONIBLE |
      | 350.01   | 201  | balance 650.00       | 1        | 1     | RESERVADA  |
      | 1000.00  | 201  | balance 0.01         | 1        | 1     | RESERVADA  |
      | 1000.01  | 422  | ADVANCE_OUT_OF_RANGE | 0        | 0     | DISPONIBLE |
      | 1000.02  | 422  | ADVANCE_OUT_OF_RANGE | 0        | 0     | DISPONIBLE |

  @RF_07
  Scenario: U03-S4 Rechazar segunda reserva y conservar la existente
    Given A1 reservada para C1 con adelanto "525.00"
    When intento reservar A1 para C2 con clave nueva
    Then HTTP 409 con error.code PIECE_UNAVAILABLE
      And existe una sola reserva de A1 y un solo adelanto de "525.00"
      And A1 sigue RESERVADA para C1

  @RNF_02 @RF_06 @RF_09
  Scenario: U03-S5 Reserva compite con venta directa
    Given F y dos solicitudes válidas con claves y referencias distintas
    When una reserva con "525.00" y una venta directa con "1500.00" compiten por A1
    Then una devuelve HTTP 201 y la otra HTTP 409 con PIECE_UNAVAILABLE
      And si gana la reserva hay una reserva y un adelanto "525.00", sin venta
      And si gana la venta hay una venta y un pago "1500.00", sin reserva
      And nunca existen ambos compromisos ni pagos del intento rechazado

  @RNF_03 @RF_06
  Scenario: U03-S6 Doble clic y respuesta de reserva perdida
    Given una reserva confirmada con K1 por adelanto "525.00" cuya respuesta se perdió
    When VEN1 repite K1 y su cuerpo original
    Then HTTP 201 con Idempotency-Replayed true y la misma reserva
      And existe un solo adelanto "525.00" y saldo inicial "975.00"

  @RF_07 @DT_03
  Scenario Outline: U03-S7 Vencimiento por mes calendario
    Given un adelanto confirmado en "<origen>"
    When consulto la reserva
    Then HTTP 200 y expires_at es "<destino>"
    Examples:
      | origen                        | destino                       |
      | 2026-12-21T10:00:00.000-05:00   | 2027-01-21T10:00:00.000-05:00  |
      | 2027-01-31T10:00:00.000-05:00   | 2027-02-28T10:00:00.000-05:00  |
      | 2028-01-31T10:00:00.000-05:00   | 2028-02-29T10:00:00.000-05:00  |

  @RF_04 @DT_06
  Scenario: U03-S8 Tarifa cambia entre consulta y confirmación
    Given F y una consulta previa con precio "1500.00" y TV1
      And una corrección TV2 ya confirmada con tarifa "250.00"
    When intento reservar usando el precio y TV1 de la consulta previa
    Then HTTP 409 con error.code PRICE_CHANGED, error.current_price "1750.00" y error.current_tariff_version_id TV2
      And se crean 0 reservas y 0 adelantos y A1 sigue DISPONIBLE

  @RF_06 @DT_02
  Scenario: U03-S9 Precio que no permite adelanto inferior al total
    Given una pieza disponible con precio positivo "0.01" y cliente válido
    When intento reservar con "0.01" y versión/precio esperados correctos
    Then HTTP 422 con error.code RESERVATION_NOT_FEASIBLE
      And existen 0 reservas y 0 pagos y la pieza sigue DISPONIBLE
```

## 5. HU-04A — Venta directa

**Como** vendedor, **quiero** registrar el pago completo exacto de una pieza disponible para un cliente, **para** completar una sola venta con precio y evidencia reproducibles.

**Reglas/contrato:** RN-02/09/10/11; RF-04/05/07/09/12; POST `/sales`, DT-02/03/04/06. Cliente existente, tarifa del día obligatoria, snapshot y precio esperado revalidados en `t*`. Pago/venta/pieza/resultado atómicos; SLA DT-10, replay/errores DT-05/07. Hereda T-01 a T-10 aplicables.

```gherkin
Feature: HU-04A Venta directa exacta

  @RF_09 @RF_12
  Scenario: U04A-S1 Venta de pieza disponible
    Given F y C1 identificado
    When VEN1 POST /sales por A1 y C1 con amount "1500.00", expected_price "1500.00" y TV1
    Then HTTP 201 con una venta y un pago "1500.00"
      And A1 queda VENDIDA y el snapshot conserva TV1 y sus componentes

  @RF_09
  Scenario Outline: U04A-S2 Frontera de pago completo
    Given F y una venta nueva con precio/versión esperados correctos
    When intento pagar "<importe>"
    Then HTTP <http> con resultado <resultado> y <ventas> ventas y <pagos> pagos
      And A1 queda <estado>
    Examples:
      | importe | http | resultado               | ventas | pagos | estado     |
      | 1499.99 | 422  | PAYMENT_AMOUNT_MISMATCH | 0      | 0     | DISPONIBLE |
      | 1500.00 | 201  | venta confirmada        | 1      | 1     | VENDIDA    |
      | 1500.01 | 422  | PAYMENT_AMOUNT_MISMATCH | 0      | 0     | DISPONIBLE |

  @RF_07 @RF_09
  Scenario Outline: U04A-S3 Pieza no disponible
    Given A1 con estado <estado>
    When intento venta directa válida en sus demás campos con clave nueva
    Then HTTP 409 con error.code PIECE_UNAVAILABLE
      And se crean 0 ventas y 0 pagos de ese intento y A1 conserva <estado>
    Examples:
      | estado    |
      | RESERVADA |
      | VENDIDA   |

  @RNF_02
  Scenario: U04A-S4 Dos ventas simultáneas
    Given F y dos clientes distintos con solicitudes de pago completo y claves distintas
    When ambas ventas intentan confirmarse simultáneamente
    Then una devuelve HTTP 201 y la otra HTTP 409 con PIECE_UNAVAILABLE
      And existe una venta y un pago "1500.00" y A1 queda VENDIDA

  @RNF_03
  Scenario: U04A-S5 Reintento después de cambiar el día y perder respuesta
    Given una venta confirmada ayer con K1 por "1500.00" y respuesta perdida
      And la tarifa de hoy produciría precio "1750.00"
    When el actor original repite K1 y el cuerpo original
    Then HTTP 201 con Idempotency-Replayed true y la misma venta por "1500.00"
      And existe un solo pago "1500.00" de esa compra
```

## 6. HU-04B — Liquidación de reserva

**Como** vendedor, **quiero** cobrar al titular de una reserva vigente su saldo exacto según protección y tarifa aplicable, **para** completar la compra sin rebajar indebidamente el precio ni duplicar el adelanto.

**Reglas/contrato:** RN-05/06/07/08/09/10/11; RF-04/05/07/08/09/10/12; GET `/reservations/{id}/settlement-quote`, POST `/reservations/{id}/settlements`. Fórmulas DT-02; cortes y punto temporal DT-03; snapshot original y final DT-06 y `04 §6`. Liquidación válida únicamente con `t* < expires_at`. SLA DT-10; replay y errores DT-05/07.

```gherkin
Feature: HU-04B Liquidación por saldo exacto

  @RF_08 @RF_09
  Scenario: U04B-S1 Precio protegido aunque falte tarifa del día
    Given una reserva ACTIVA de C1 con precio original "1500.00", TV1 y adelanto "525.00"
      And t* está dentro de protección y no hay tarifa para hoy
    When liquido con C1, amount "975.00", expected_price "1500.00" y TV1
    Then HTTP 201 y final_price "1500.00", advance_amount "525.00" y balance "0.00"
      And existe un pago de liquidación "975.00", una venta y el adelanto original una sola vez
      And la reserva queda LIQUIDADA y la pieza VENDIDA

  @RF_08 @DT_02
  Scenario Outline: U04B-S2 Subida, igualdad y bajada después de protección
    Given una reserva ACTIVA fuera de protección con peso pactado "5.000", piedra "500.00"
      And precio original "1500.00" y adelanto "525.00"
      And tarifa del día "<tarifa>"
    When GET de su settlement-quote
    Then HTTP 200 con recalculated_price "<recalculado>"
      And final_price "<final>" y balance "<saldo>"
      And stone_value sigue en "500.00" y original_price en "1500.00"
    Examples:
      | tarifa | recalculado | final   | saldo   |
      | 180.00 | 1400.00     | 1500.00 | 975.00  |
      | 199.99 | 1499.95     | 1500.00 | 975.00  |
      | 200.00 | 1500.00     | 1500.00 | 975.00  |
      | 200.01 | 1500.05     | 1500.05 | 975.05  |
      | 250.00 | 1750.00     | 1750.00 | 1225.00 |

  @RF_08 @RF_09
  Scenario Outline: U04B-S3 Pago exacto de liquidación
    Given una reserva liquidable por C1 con saldo "975.00" y precio/versión esperados correctos
    When C1 intenta liquidar con amount "<pago>"
    Then HTTP <http> con resultado <resultado>
      And existen <pagos> pagos de liquidación y la pieza queda <estado>
    Examples:
      | pago   | http | resultado               | pagos | estado    |
      | 974.99 | 422  | PAYMENT_AMOUNT_MISMATCH | 0     | RESERVADA |
      | 975.00 | 201  | balance 0.00            | 1     | VENDIDA   |
      | 975.01 | 422  | PAYMENT_AMOUNT_MISMATCH | 0     | RESERVADA |

  @RF_09 @RF_10
  Scenario Outline: U04B-S4 Titular, vencimiento y ausencia de tarifa
    Given una reserva de C1 y el resto de campos de liquidación válidos
      And la condición <condicion>
    When intento liquidarla con cliente <cliente>
    Then HTTP 409 con error.code <codigo>
      And se crean 0 ventas y 0 pagos de liquidación
    Examples:
      | condicion                                      | cliente | codigo                |
      | vigente y protegida                            | C2      | CUSTOMER_MISMATCH     |
      | vigente sin protección y sin tarifa de hoy      | C1      | RATE_MISSING          |
      | vencida sin tarifa de hoy                      | C1      | RESERVATION_EXPIRED   |
      | ya liquidada                                   | C1      | RESERVATION_NOT_ACTIVE |

  @RF_08 @DT_03
  Scenario Outline: U04B-S5 Igualdad en corte de protección
    Given una reserva con protection_until "2026-12-29T00:00:00.000-05:00"
      And precio original "1500.00", adelanto "525.00" y recotización del instante "1750.00"
    When consulto el saldo con instante de evaluación "<instante>"
    Then HTTP 200 con final_price "<precio>" y balance "<saldo>"
    Examples:
      | instante                       | precio  | saldo   |
      | 2026-12-28T23:59:59.999-05:00    | 1500.00 | 975.00  |
      | 2026-12-29T00:00:00.000-05:00    | 1750.00 | 1225.00 |

  @RF_09 @RF_10 @RNF_02
  Scenario Outline: U04B-S6 Liquidación en vuelo y detector de vencimiento
    Given una reserva con expires_at "2027-01-21T10:00:00.000-05:00"
      And adelanto "525.00", titular y saldo/precio esperado correctos
      And la solicitud llegó antes del corte pero aún no ha decidido sus efectos
    When compite con el detector y alcanza t* "<instante>"
    Then HTTP <http> con resultado <resultado>
      And existen <pagos> pagos de liquidación y <deudas> obligaciones efectivas pendientes de devolución
      And la pieza queda <pieza>
    Examples:
      | instante                       | http | resultado           | pagos | deudas | pieza     |
      | 2027-01-21T09:59:59.999-05:00    | 201  | LIQUIDADA           | 1     | 0      | VENDIDA   |
      | 2027-01-21T10:00:00.000-05:00    | 409  | RESERVATION_EXPIRED | 0     | 1      | RESERVADA |
      | 2027-01-21T10:00:00.001-05:00    | 409  | RESERVATION_EXPIRED | 0     | 1      | RESERVADA |

  @RNF_03
  Scenario: U04B-S7 Replay de liquidación después del vencimiento
    Given una liquidación confirmada antes de vencer con K1, saldo "975.00" y respuesta perdida
      And ahora el reloj supera expires_at
    When el actor original repite K1 y el mismo cuerpo
    Then HTTP 201 con Idempotency-Replayed true y la misma liquidación
      And existe un solo pago de liquidación "975.00" y 0 devoluciones de esa reserva

  @DT_06 @RF_04
  Scenario: U04B-S8 Cambia versión aunque el máximo conserve precio
    Given una reserva fuera de protección con original_price "1500.00" y adelanto "525.00"
      And la consulta previa usó TV2 para recalcular "1400.00" y exigir "1500.00"
      And se confirmó TV3 que recalcula "1450.00" y sigue exigiendo "1500.00"
    When intento liquidar esperando "1500.00" pero con TV2
    Then HTTP 409 con error.code PRICE_CHANGED, error.current_price "1500.00" y error.current_tariff_version_id TV3
      And se crean 0 pagos de liquidación y la pieza sigue RESERVADA
```

## 7. HU-05 — Vencimiento y devolución confirmada

**Como** administrador, **quiero** identificar reservas vencidas y confirmar una sola devolución íntegra con referencia simulada, **para** cerrar la obligación y liberar la pieza únicamente tras esa confirmación.

**Reglas/contrato:** RN-07/08/10/11; RF-05/10/11/12; GET `/reservations?status=VENCIDA_PENDIENTE_DEVOLUCION`, POST `/reservations/{id}/refunds`. Detector interno DT-11, estado efectivo DT-03/04, confirmación exclusiva de administrador DT-09. Referencia nueva e importe real, no 35 % recalculado. SLA DT-10; UUID y recuperación DT-05/07.

```gherkin
Feature: HU-05 Devolución única por reserva vencida

  @RF_10 @RF_11 @RF_12
  Scenario: U05-S1 Confirmar devolución íntegra
    Given una reserva vencida de C1 con importe recibido "600.00" sin liquidación ni devolución
    When ADM1 confirma su devolución con amount "600.00" y referencia "SIM-REF-001"
    Then HTTP 201 con devolución "600.00", confirmed_by ADM1 y la referencia registrada
      And reserva DEVUELTA, pieza DISPONIBLE y pending_refund_amount "0.00"
      And el historial conserva ingreso "600.00" y devolución "600.00" como movimientos distintos

  @RF_11
  Scenario Outline: U05-S2 Frontera de devolución íntegra
    Given una reserva vencida sin devolución con ingreso real "600.00"
    When ADM1 intenta confirmar devolución por "<importe>" con referencia nueva
    Then HTTP <http> con resultado <resultado> y <devoluciones> devoluciones
      And la pieza queda <estado>
    Examples:
      | importe | http | resultado              | devoluciones | estado    |
      | 599.99  | 422  | REFUND_AMOUNT_MISMATCH | 0            | RESERVADA |
      | 600.00  | 201  | DEVUELTA               | 1            | DISPONIBLE |
      | 600.01  | 422  | REFUND_AMOUNT_MISMATCH | 0            | RESERVADA |

  @RF_11 @RNF_04
  Scenario: U05-S3 Vendedor no confirma devoluciones
    Given VEN1 y una devolución íntegra con los demás datos válidos
    When POST de la devolución
    Then HTTP 403 con error.code FORBIDDEN
      And se crean 0 devoluciones y la pieza sigue RESERVADA

  @RF_11
  Scenario Outline: U05-S4 Rechazo por ciclo de vida
    Given una reserva en condición <condicion>
    When ADM1 intenta devolver su importe con clave y referencia nuevas
    Then HTTP 409 con error.code <codigo> y 0 devoluciones adicionales
      And la disponibilidad previa no cambia por ese intento
    Examples:
      | condicion             | codigo                   |
      | ACTIVA aún no vencida | REFUND_NOT_DUE           |
      | LIQUIDADA             | REFUND_NOT_DUE           |
      | DEVUELTA              | REFUND_ALREADY_CONFIRMED |

  @RF_11 @RNF_02
  Scenario: U05-S5 Dos administradores con claves distintas
    Given una reserva vencida con ingreso real "600.00" sin devolución
    When dos administradores confirman simultáneamente "600.00" con claves y referencias distintas
    Then una solicitud devuelve HTTP 201 y la otra HTTP 409 con REFUND_ALREADY_CONFIRMED
      And existe una sola devolución por "600.00" y un cierre de la reserva
      And la pieza queda DISPONIBLE

  @RF_07 @RF_11 @RNF_03
  Scenario: U05-S6 Replay antiguo después de volver a reservar la pieza
    Given una devolución confirmada con K1 para la reserva R1 y respuesta perdida
      And después se creó reserva R2 de la misma pieza para C2 con clave distinta
    When el actor original repite K1 y el cuerpo de la devolución R1
    Then HTTP 201 con Idempotency-Replayed true y el refund_id original de R1
      And existe una sola devolución de R1
      And R2 permanece ACTIVA y la pieza RESERVADA para C2

  @RF_10 @DT_11
  Scenario: U05-S7 Domingo y detector repetido
    Given una reserva de "2026-01-22T10:00:00.000-05:00" sin liquidación
      And reloj "2026-02-22T10:00:00.000-05:00" que es domingo
    When se consulta y el detector procesa repetidamente la misma reserva
    Then GET devuelve HTTP 200 y estado efectivo VENCIDA_PENDIENTE_DEVOLUCION desde el corte
      And dentro de 60 segundos se materializa una transición de vencimiento y una obligación
      And no se crean devoluciones ni se libera la pieza por detectar el vencimiento
      And el lunes no se restablece el derecho a liquidar

  @RF_11 @DT_08
  Scenario: U05-S8 Referencia simulada ya utilizada
    Given una reserva vencida sin devolución y una referencia SIM-PREV-001 usada en otro movimiento confirmado
    When ADM1 intenta devolver con clave nueva y payment_reference SIM-PREV-001
    Then HTTP 409 con error.code DUPLICATE_PAYMENT_REFERENCE
      And se crean 0 devoluciones y la pieza sigue RESERVADA
```

## 8. Criterios transversales heredados

Estos escenarios complementan las historias sin repetir sus narrativas. Se evalúan por cada POST aplicable y por cada rol/ruta según DT-09. No autorizan nuevos endpoints.

```gherkin
Feature: Controles transversales de Aurum v2

  @RNF_03 @DT_05
  Scenario: T-01 UUID reutilizado con otra intención
    Given una operación de negocio confirmada con K1
    When el actor original usa K1 con otro importe o ruta válidos
    Then HTTP 409 con error.code IDEMPOTENCY_CONFLICT
      And no hay efectos adicionales ni se modifica el resultado original de K1

  @RNF_03 @DT_05
  Scenario: T-02 Misma clave aún en proceso
    Given K1 registrada como PENDING y sin resultado final
    When llega un duplicado del mismo actor y cuerpo y no termina dentro de 1 segundo
    Then HTTP 409 con error.code OPERATION_IN_PROGRESS y Retry-After 1
      And no se habilita un segundo ejecutor efectivo de K1
      And GET /operations/K1 permite seguir el resultado al actor autorizado

  @RNF_02 @RNF_03
  Scenario Outline: T-03 Timeout con resultado incierto y confirmación persistida
    Given un POST de dinero con K1 y confirmación persistida cuya respuesta se interrumpe
    When se inyecta <fallo> al intentar devolver resultado
    Then el cliente observa <respuesta>
      And el cliente consulta o reintenta K1 sin cambiar clave ni cuerpo
      And dentro de 10 segundos de restablecido el servicio la operación se recupera como SUCCEEDED
      And el replay devuelve HTTP 201 con el recurso original y un solo movimiento de dinero
    Examples:
      | fallo                                                   | respuesta                     |
      | límite de 5 segundos sin recuperar respuesta terminal   | HTTP 503 con OUTCOME_UNKNOWN   |
      | corte de conexión tras confirmación sin enviar respuesta | conexión cerrada sin HTTP final |

  @RNF_02 @RNF_03 @RNF_06
  Scenario: T-04 Rollback verificado antes de confirmar
    Given una operación con K1 sobre una pieza disponible o reservada según su flujo
    When un fallo impide confirmar conjuntamente movimiento, estado, evento y resultado
    Then existen 0 movimientos y 0 cambios comerciales de ese intento
      And solo tras verificar rollback K1 puede quedar RETRYABLE
      And reintentar K1 crea como máximo una confirmación efectiva de su intención

  @RNF_04 @DT_09
  Scenario Outline: T-05 Sesión inválida o rol insuficiente
    Given la condición de acceso <condicion>
    When se solicita <ruta> con el resto de datos válidos
    Then HTTP <http> con error.code <codigo> y 0 efectos comerciales
    Examples:
      | condicion          | ruta                         | http | codigo          |
      | token ausente      | POST /reservations           | 401  | UNAUTHENTICATED |
      | token vencido      | GET /history con filtro      | 401  | UNAUTHENTICATED |
      | rol VENDEDOR       | POST /tariff-versions        | 403  | FORBIDDEN       |

  @RNF_06 @DT_07 @DT_08
  Scenario Outline: T-06 Fronteras de transporte y esquema
    Given sesión autorizada y la condición <entrada>
    When se invoca la ruta de negocio correspondiente
    Then HTTP <http> con error.code <codigo> y 0 efectos comerciales
    Examples:
      | entrada                                | http | codigo                   |
      | cuerpo de 65537 bytes                  | 413  | PAYLOAD_TOO_LARGE        |
      | Content-Type text/plain                | 415  | UNSUPPORTED_MEDIA_TYPE   |
      | JSON con propiedades duplicadas        | 400  | INVALID_JSON             |
      | POST sin Idempotency-Key               | 400  | INVALID_IDEMPOTENCY_KEY   |
      | amount como número JSON 525.00          | 422  | VALIDATION_ERROR         |
      | campo no admitido confirmed_by en POST | 422  | VALIDATION_ERROR         |

  @RNF_03 @RNF_04
  Scenario: T-07 Otro actor intenta reproducir una operación
    Given K1 de ADM1 con resultado confirmado
    When VEN1 intenta el mismo POST con K1
    Then HTTP 403 con error.code OPERATION_OWNER_MISMATCH
      And no se crean movimientos ni se expone el cuerpo de resultado de ADM1

  @RF_12 @RNF_05
  Scenario: T-08 Historial reproducible por pieza y cliente
    Given una reserva de A1 para C1 con adelanto "600.00" y devolución íntegra "600.00"
      And una venta directa posterior de A1 a C2 por "1500.00" con otra tarifa
    When consulto GET /history por A1 y después por A1 y C1
    Then ambas consultas devuelven HTTP 200
      And la primera conserva los snapshots de cada operación y movimientos separados de ingreso y devolución
      And sus ingresos suman "2100.00", devoluciones "600.00" y neto "1500.00" al sumar movimientos
      And la consulta intersección A1 y C1 excluye la venta de C2
      And PATCH /sales/{sale_id_de_C2} intentando cambiar final_price devuelve HTTP 405 con METHOD_NOT_ALLOWED y Allow GET

  @RNF_05 @RNF_04
  Scenario: T-09 Trazas sin datos personales ni credenciales
    Given una operación crítica confirmada y otra rechazada
    When se inspeccionan sus trazas de QA
    Then contienen operation_id, actor, fecha, resultado y referencias UUID aplicables
      And contienen importe y moneda cuando el intento es financiero
      And no contienen tokens, nombre, documento, teléfono, correo ni cuerpos de cliente

  @RNF_06 @DT_10
  Scenario: T-10 Objetivo de respuesta bajo carga de referencia
    Given el entorno y dataset de DT-10 con calentamiento de 60 segundos
    When se mide la ventana de 10 minutos a 5 solicitudes por segundo con mezcla 70 GET y 30 POST por ciento
    Then p95 GET es como máximo 500 ms y p95 POST como máximo 1000 ms
      And p99 global es como máximo 2000 ms y la proporción de respuestas 5xx es como máximo 1 por ciento
      And se conservan cantidades, latencias y percentiles por ruta sin atribuir éxito a pruebas aún no ejecutadas
```

## 9. Entrega para la segunda auditoría

Las historias están refinadas contra la v2 y contienen oráculos HTTP, códigos propios, importes, conteos y estados. No se declara cobertura exhaustiva por tener Gherkin. La segunda revisión en `06` evalúa esta versión de manera separada y conserva cualquier deuda restante sin reescribir silenciosamente sus resultados.
