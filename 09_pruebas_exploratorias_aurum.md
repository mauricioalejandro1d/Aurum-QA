# Aurum — Fase 4: diseño exploratorio SBTM

**Fecha:** 22/12/2026, America/Lima · **Versión:** 1.0.  
**Skill:** `skills/04_exploratory-testing-sbtm.md`, adaptación autorizada.  
**Estado de sesiones:** NOT_RUN. Hipótesis, rutas y evidencias son planes; no observaciones ni defectos confirmados.

## A. Objetivo, alcance y selección

Entradas aprobadas: 04/05/06; Fase 2 `07_casos_prueba_aurum.md` y Fase 3 `08_estrategia_riesgos_aurum.md`. Se seleccionan cadenas de riesgo P1/P2 que requieren investigar secuencia, cambios simultáneos, interrupciones y coherencia entre capas. No se vuelve a ejecutar mecánicamente la matriz de 458 variantes: cada charter abre rutas alrededor de sus invariantes para descubrir comportamientos que los casos formales podrían no anticipar.

**Presupuesto futuro:** ocho sesiones de **60 min** = **480 min / 8 h**, ya incluidas en G7 de las 112 h de 08. No sumar 8 h otra vez. Preparación común del harness/semillas corresponde a G0; los 5 min de preparación local por sesión sirven para cargar la copia del fixture y comprobar accesos. Investigación y debrief dentro de sesión se incluyen en sus 60 min; G8 solo cubre trabajo posterior adicional identificado, sin registrar dos veces el mismo minuto.

Precondiciones de ejecución: autorización posterior al Quality Gate 2, build/URL y sesiones por rol, copias aisladas sintéticas, lectura de persistencia, reloj y barreras de QA, inyección de corte antes/después de confirmar y reinicio preservando datos. No se presume que existan hoy. UI se inspeccionará solo si está disponible; toda dependencia faltante se anotará, no se reemplazará por un supuesto de éxito. No se exploran proveedores reales ni criptografía.

Oráculos comunes: reglas/DT de 04, resultado de operaciones y snapshots de persistencia, conteos e importes, historial por pieza/cliente y estado efectivo. Invariantes: una pieza con un compromiso, un efecto por intención, una devolución por reserva, saldo y total exactos, ningún efecto parcial, no liquidar vencida, no liberar antes de confirmar. Usar E-API/DATA/TIME/RACE/REC/PERF/UI definidos en 07; en cada evidencia indicar build, sesión, variante o camino, actor y referencias UUID, sin credenciales ni datos personales.

## B. Personas ficticias de prueba

| Persona_ID | Rol/perspectiva | Objetivo | Comportamiento | Riesgos |
|---|---|---|---|---|
| PER-01 Valeria | VENDEDOR, sesión VEN1 | Reservar/vender con rapidez en mostrador | Cambia de pestaña, doble clic y reintenta al no ver respuesta; opera una pieza muy solicitada. | RSK-01/02/03/04 |
| PER-02 Andrés | ADMINISTRADOR, ADM1 | Corregir tarifa sin alterar acuerdos | Crea nuevas versiones durante consultas y ventas; revisa versiones anteriores y precio candidato. | RSK-01/06/09 |
| PER-03 Rosa | ADMINISTRADOR, ADM2 | Cerrar devoluciones pendientes con evidencia simulada | Revisa titular/referencia, atiende tras domingo; puede competir con otra sesión administradora. | RSK-02/05/08 |
| PER-04 Pedro | VENDEDOR, VEN2 | Retomar una operación tras ausencia o corte | Sesión vence a los 30 min; retoma el UUID original, compara resultado e historial en otra pestaña. | RSK-03/07/12/13 |
| PER-05 Cliente Uno | Perspectiva del titular C1; **sin acceso técnico** | Pagar cerca del plazo o recuperar su importe | Regresa al límite de protección/vencimiento; el vendedor/administrador realiza las acciones. No se crea rol CLIENTE. | RSK-01/04/05 |
| PER-06 Elena | ADMINISTRADOR conciliador, ADM1 | Reconstruir una operación y su historia | Filtra por cliente/pieza, revisa importes, referencias y datos Unicode; no edita el histórico. | RSK-09/10/11/13 |

El tester maneja reloj/fallos del harness bajo control de QA; esa capacidad no es un nuevo rol del producto ni un endpoint de negocio.

## C. Test Charters

Los fixtures F/R/R600/Q/Tiny/P, perfiles B1..B7 y UUID concretos están definidos una sola vez en 07 A. Una referencia nueva en exploración usa `SIM-CHnn-Pxxx` y clave UUID del namespace de QA distinta de los casos formales; registrar su valor en el manifest. Para replay no se cambian clave/cuerpo. No restaurar el fixture dentro de una cadena que necesite conservar la historia.

| Charter_ID | Misión (Explorar/Usando/Para descubrir) | Risk_ID/Prioridad | HU/RF/RNF/DT y TC relacionados | Persona | Timebox | Ambiente/datos | Oráculo | Evidencia prevista |
|---|---|---|---|---|---|---|---|---|
| CH-01 | Explorar cotización y saldo encadenados usando versiones, referencia decimal y dos actores para descubrir deriva de céntimos o confusión entre precio candidato y final. | RSK-01/06 P1 | HU-02/03/04B; RF-03/04/06/08/12; RNF-01/02/05; DT-01/02/06; TC-006/008/014/027/033/056/068 | PER-01/02/05 | 60 min | F/R y Q aislados; TV1=200.00, TV2=250.00, nueva tarifa=180.00 | Original 1500.00, piedra 500.00; tras protección final max(1500.00,candidato), saldos 1225.00/975.00. Q mínimo 350.01. | E-API/DATA, tabla de cálculos y snapshots originales/candidatos/finales. |
| CH-02 | Explorar competencia por una pieza usando tres sesiones y barreras móviles para descubrir adjudicaciones dobles o resultados incompatibles durante corrección de tarifa. | RSK-02/06/08 P1 | HU-01/02/03/04A; RF-01/03/04/06/07/09; RNF-02/03; DT-03/04/05/06; TC-004/010/016/024/038 | PER-01/02/04 | 60 min | F; VEN1/VEN2/ADM1; referencias distintas y quotes capturadas; barrera antes de decisión | Si tarifa estable y solicitudes válidas, un ganador. Si quote queda obsoleta, pueden rechazarse todas; nunca más de un compromiso ni mezcla de versiones. | E-RACE/DATA/TIME, orden de t* y efecto por clave. |
| CH-03 | Explorar protección y vencimiento usando reloj de QA, solicitudes en vuelo y detector retrasado para descubrir autorización temporal incorrecta. | RSK-04 P1; RSK-12 P2 | HU-03/04B/05; RF-07/08/10/11; RNF-02/06; DT-03/11; TC-018/029/030/031/040/077 | PER-01/03/05 | 60 min | R; ±1 ms de protection_until/expires_at; reserva del 22/01/2026 que vence domingo 22/02 | Igualdad recotiza en protección y bloquea en expiración; estado efectivo vence antes de detector; domingo no prorroga. | E-TIME/API/DATA, reloj vs llegada/respuesta y evolución del detector. |
| CH-04 | Explorar incertidumbre de una intención usando corte de red, timeout, reinicio y consulta de operación para descubrir doble efecto o pérdida del resultado persistido. | RSK-03/08 P1; RSK-12 P2 | HU-03/04A/04B/05; RF-06/09/11/12; RNF-02/03/05/06; DT-05; TC-017/025/032/042..045/078 | PER-01/04 | 60 min | B4/B5/B6/B7 aislados por cadena; corte tras confirmar y rollback antes; reinicio conserva dataset | Mismo UUID recupera un resultado; RETRYABLE solo con rollback comprobado; ≤10 s desde servicio restablecido. | E-REC/DATA/API, historial de respuestas, reinicio y resultado de GET operations. |
| CH-05 | Explorar devolución y reutilización de pieza usando dos administradores, titular y replay antiguo para descubrir liberación anticipada o reembolso doble. | RSK-02/05/08 P1 | HU-03/05; RF-05/06/07/10/11/12; RNF-02/03/04/05; DT-04/05/11; TC-034..041/057/077/080 | PER-01/03/05 | 60 min | R600; C1/C2; ADM1/ADM2 y VEN1; nueva R2 después de devolver R1 | Un reembolso 600.00 a C1; antes de confirmar sigue RESERVADA; replay R1 no libera R2 ni cambia su titular. | E-RACE/REC/DATA, referencia y cierre por reserva, cadena R1→R2. |
| CH-06 | Explorar límites de autorización usando sesiones válidas/vencidas, roles y propiedad de UUID para descubrir operaciones o exposición indebidas al retomar una intención. | RSK-07/13 P1 | Todas según ruta; RF-01/03/05/06/09/11; RNF-04/05/06; DT-05/07/09; TC-005/036/046..048/050/071/075/079 | PER-02/03/04 | 60 min | Sesiones de entorno ADM1/ADM2/VEN1; 29:59.999 y 30:00.000; B1/B2/B5/B7 | Roles/actor servidor; vendedor no confirma refund; otro actor no reproduce UUID; logs sin token/body. | E-API/DATA y notas saneadas del cambio de sesión; no capturar secretos. |
| CH-07 | Explorar normalización e historial usando texto Unicode, variantes de documentos y filtros para descubrir datos inconsistentes o trazas no reconstruibles. | RSK-09/10 P2; RSK-13 P1; RSK-11 P3 secundario | HU-01/02/03/04B/05; RF-01/02/03/05/12; RNF-04/05/06; DT-08/09; TC-049/050/054/059/061..067/071..073 | PER-02/06 | 60 min | F/C1 y P; e+U+0301, referencias de 100 caracteres, nombre de 100 normalizados, texto literal | NFC/trim/case de contrato; no interpretar etiquetas; histórico mantiene componentes y filtros; L-01 no promete snapshot entre páginas activas. | E-DATA/API/UI si existe; relación entrada-normalizado-consulta-historial sin PII real. |
| CH-08 | Explorar operación bajo presión usando carga diagnóstica, retraso de detector y recuperación para descubrir degradación que afecte disponibilidad lógica o evidencia. | RSK-12/09 P2; RSK-04 P1 | Todas; RF-07/09/10/12; RNF-02/05/06; DT-03/10/11; TC-040/043/044/049/051/077 | PER-01/03/06 | 60 min | Entorno DT-10; diagnóstico 5 req/s por 60 s, después interrupción controlada del detector y reanudación | No relajar invariantes por lentitud; detección ≤60 s de regreso, bloqueo por t*, errores/latencia registrables. No sustituye medición formal TC-051. | E-PERF/TIME/DATA; contexto de carga, cola/estado efectivo y recuperación sin afirmar resultados aún. |

### C.1 Rutas de exploración y finalización por sesión

| Charter | Rutas iniciales y variaciones que diferencian exploración de repetición | Finalización / límites |
|---|---|---|
| CH-01 | Consultar precio → crear versión → consultar desde sesión antigua → intentar reservar con quote vieja → recuperar quote nueva → liquidar fuera de protección tras otra baja. Alternar F y Q para contrastar HALF_UP/ceil y totales. Seguir candidato no ganador en detalle/history, no solo Then de un escenario. | Al agotar 60 min o cubrir dos cadenas con cambio de régimen y sus snapshots. Registrar dónde se interrumpió; nunca rebajar precio pactado para continuar. |
| CH-02 | Mover barrera entre consulta, selección de versión y t*; lanzar dos reservas y una venta con claves diferentes; repetir con una corrección de tarifa intercalada. Cambiar el actor que obtiene la barrera, no asumir un ganador fijo. | Guardar cada cadena/orden; al primer doble compromiso suspender esa pieza y registrar candidato a defecto con evidencia. No borrar estado que explique el fallo. |
| CH-03 | Mantener solicitud llegada antes del corte pero decisión después; ocultar visualmente estado viejo sin cambiar el reloj servidor; detener detector y comparar GET efectivo con persistencia; aplicar calendario de febrero normal/bisiesto y domingo. | Cubrir al menos un cruce de cada corte y una consulta previa a materializar, o declarar faltantes/bloqueo. No aceptar una extensión dominical como comportamiento válido. |
| CH-04 | Perder respuesta después de confirmar → reiniciar → consultar clave; contrastar con fallo antes de confirmar; alternar reordenamiento JSON/normalización y cambio real de amount. Usar 404 temporal de GET operation sin decidir que falló. | Una cadena recuperada o bloqueo documentado por falta de control; no inventar recuperación si queda PENDING. Si no puede demostrarse rollback, no lanzar nueva clave para «destrabar». |
| CH-05 | Retener confirmación refund e intentar venta/reserva desde otra sesión; competir dos referencias nuevas por R1; después confirmar una sola, crear R2 y reproducir intención antigua. Cambiar titular propuesto o reutilizar referencia de otra pieza como desvíos negativos. | Cerrar cadena solo con relación explícita dinero-reserva-pieza. Si aparece disponibilidad antes de confirmación o devolución duplicada, tratar como condición No-Go sin ocultarla con un retest. |
| CH-06 | Mantener intención en curso mientras vence sesión; reautenticar al mismo actor para recuperar su clave y luego probar otro actor autorizado en ruta. Inspeccionar rechazo de body con confirmed_by y referencias de operación. Solo usar sesiones preaprovisionadas, sin atacar protección criptográfica. | Alcanzar límite del timebox o cubrir separación rol/propietario/sesión. No incluir capturas de tokens ni extrapolar estos perfiles a una evaluación de seguridad completa. |
| CH-07 | Crear textos canónicamente equivalentes en distintas rutas → leer por cliente/pieza → cambiar tarifa → volver al histórico; explorar etiquetas como texto, certificados en alternativa, páginas estáticas y después con escrituras conocidas. Correlacionar por UUID, no por parecido de nombre. | Dejar manifest de datos normalizados y límites cubiertos. Cambios entre páginas bajo escritura son observación de L-01, no automáticamente bug de snapshot no contratado. |
| CH-08 | Aplicar diagnóstico breve con operaciones no contendidas; después introducir backlog/reinicio del detector separado de la carga formal, inspeccionando una vencida y otra liquidada. Contrastar pantallas/GET lentos con decisiones de dinero. | Conservar contexto y series temporales; no emitir un PASS de SLA por 60 s de diagnóstico. Si hay inconsistencia financiera, priorizar evidencia y detener presión sobre ese fixture. |

## D. Matriz SFDPOT de hipótesis

Cada fila es una **hipótesis**, no un bug. ID `Hnn-X` donde nn es el charter y X la dimensión. Las seis dimensiones aplican al conjunto y a estas sesiones; no se deja N/A sin justificar. «Evidencia» es la que se capturaría después de autorizar ejecución.

| Charter_ID / hipótesis | Dimensión | Hipótesis concreta | Variación/acción exploratoria | Resultado de referencia | Evidencia prevista |
|---|---|---|---|---|---|
| CH-01 H01-S | Structure | Precio/consulta y transacción podrían usar componentes de versiones distintas. | Intercalar corrección entre lectura y confirmación; consultar snapshots de operación. | Un conjunto coherente; expected obsoleto → PRICE_CHANGED sin cobro. | E-API/DATA con versiones. |
| CH-01 H01-F | Function | La baja del metal podría aplicarse como descuento de la reserva. | Bajar tarifa de 200.00 a 180.00 tras protección. | Final 1500.00; adelanto 525.00; saldo 975.00. | Tabla decimal y snapshot final. |
| CH-01 H01-D | Data | El mínimo podría calcularse antes de HALF_UP o truncarse. | Alternar Q y producto 1.005×1.00 en la cadena. | Q mínimo 350.01; producto redondeado 1.01, mínimo 0.36. | Entradas/salidas, aritmética independiente. |
| CH-01 H01-P | Platform | Dos clientes de API/UI podrían mostrar distinto price vigente. | Consultar mismo recurso desde sesiones y, si existe, UI. | Coincidir para mismo as_of/versión; UI vieja no fuerza precio servidor. | E-API/UI con as_of. |
| CH-01 H01-O | Operations | Operador podría confundir saldo con expected_price total. | Reusar quote y alternar pantalla/solicitud de saldo y total. | expected_price es total; pago es saldo; diferencia se rechaza sin efecto. | Request saneado y mensaje/código. |
| CH-01 H01-T | Time | Versión de ayer podría usarse tras cambio de día. | Mantener quote, cruzar medianoche sin tarifa de hoy. | RATE_MISSING para operación nueva; replay terminal conserva resultado antiguo. | E-TIME y operación. |
| CH-02 H02-S | Structure | Unicidad podría existir por UUID pero no por pieza. | Dos reservas con claves distintas y venta concurrente. | Máximo un compromiso; claves distintas no eluden exclusividad. | E-RACE/DATA por pieza. |
| CH-02 H02-F | Function | Rechazo podría dejar adelanto de la operación perdedora. | Inspeccionar movimientos del perdedor tras carrera. | Cero pagos del intento rechazado. | Referencias y conteos. |
| CH-02 H02-D | Data | Misma referencia o código normalizado podría crear ramas duplicadas. | Reusar código con trim/case y contrastar claves/referencias distintas. | Unicidad normalizada y rechazo específico, sin duplicados. | E-API/DATA. |
| CH-02 H02-P | Platform | Una sesión podría eludir control al operar desde otro cliente. | Tres sesiones/instancias de cliente con el mismo recurso. | Control servidor común, sin depender del botón de una UI. | Sesiones/orden de barrera. |
| CH-02 H02-O | Operations | Corrección de administrador podría invalidar todos los intentos pero mostrarse como venta. | Versionar en medio de las tres intenciones. | Rechazos explicables por PRICE_CHANGED; éxito solo con confirmación real. | Resultado por clave y trazas. |
| CH-02 H02-T | Time | Adquirir bloqueo antes no garantizaría validar con el t* correcto. | Mover barrera alrededor del punto de decisión. | Secuencia compatible con t* y versión, nunca dos ganadores. | E-TIME/RACE. |
| CH-03 H03-S | Structure | Liquidación podría depender de que el detector ya haya escrito estado. | Detener detector y consultar/liquidar una reserva vencida efectiva. | Bloqueo autoritativo aunque persistencia aún ACTIVA. | E-DATA/TIME. |
| CH-03 H03-F | Function | Fin de protección podría liberar el inventario. | Cruzar protection_until sin liquidar/devolver. | Sigue ACTIVA/RESERVADA; recotiza al liquidar. | Estado antes/después. |
| CH-03 H03-D | Data | Enero 31 podría convertirse en 30 días o fecha inválida. | Reloj con enero 2027/2028 y hora/milisegundos fijos. | Febrero 28/29 a misma hora/milisegundos. | Valores expires_at. |
| CH-03 H03-P | Platform | Zona del cliente podría desplazar el límite de negocio. | Cliente con zona distinta, servidor America/Lima fijo. | El corte depende solo del servidor y zona de negocio. | Instantes UTC y representación local. |
| CH-03 H03-O | Operations | Llegada previa al corte podría autorizar pago después de vencer. | Enviar antes, retener hasta t* igual/posterior. | RESERVATION_EXPIRED sin pago. | Línea temporal petición/decisión. |
| CH-03 H03-T | Time | Igualdad o domingo podría extender indebidamente el plazo. | t* en corte ±1 ms; vencimiento domingo 22/02/2026. | Protección exclusiva; vencimiento inclusivo; domingo no prorroga. | E-TIME y decisiones. |
| CH-04 H04-S | Structure | Resultado idempotente podría persistirse separado del efecto. | Cortar después de registrar dinero y antes de responder/reiniciar. | Efecto y resultado recuperables de una sola confirmación. | E-REC/DATA. |
| CH-04 H04-F | Function | UUID repetido podría ejecutar lógica con tarifa/estado nuevos. | Replay tras vencimiento o cambio de día. | Mismo HTTP/cuerpo terminal, sin nuevo cálculo/cobro. | Comparación de respuestas saneadas. |
| CH-04 H04-D | Data | Orden de propiedades podría confundirse con otro cuerpo. | Reordenar JSON/normalizar código; después cambiar importe real. | Equivalente → replay; diferente → IDEMPOTENCY_CONFLICT. | Cuerpos normalizados referenciados. |
| CH-04 H04-P | Platform | Reinicio podría perder claves sin perder dinero. | Reiniciar servicio conservando dataset entre confirmación y replay. | UUID y resultado sobreviven; sin nuevo movimiento. | E-REC y detalle de operación. |
| CH-04 H04-O | Operations | 404 temporal podría inducir nueva clave y segundo efecto. | Consultar antes de visibilidad y conservar K1 al reintentar. | 404 no concluye fracaso; cliente no declara cobro nuevo. | Secuencia GET/POST y notas. |
| CH-04 H04-T | Time | PENDING podría quedar sin reconciliar o reejecutarse antes de rollback. | Mantener activo >1 s; simular indisponibilidad/restablecimiento. | IN_PROGRESS; reconciliar ≤10 s tras regreso; RETRYABLE solo comprobado. | Tiempos, estados y causalidad. |
| CH-05 H05-S | Structure | Liberación y devolución podrían confirmarse en unidades distintas. | Retener/abortar antes de confirmar e intentar nueva reserva. | Pieza no disponible mientras no confirme devolución. | E-RACE/REC/DATA. |
| CH-05 H05-F | Function | Devolución podría usar mínimo 35 % en lugar de ingreso real. | R600 con precio original 1500.00 y tarifa posterior distinta. | Reembolso exacto 600.00, no 525.00 ni porcentaje actualizado. | Detalle de movimiento y snapshot. |
| CH-05 H05-D | Data | Referencia/titular de otra operación podría aceptarse. | C2 como destinatario, referencia usada y luego referencia nueva. | CUSTOMER_MISMATCH o DUPLICATE_PAYMENT_REFERENCE por precedencia. | Requests/rechazos sin efectos. |
| CH-05 H05-P | Platform | Dos sesiones administradoras podrían confirmar dos refunds. | ADM1/ADM2 con distintas claves y referencias. | Uno confirma; otro REFUND_ALREADY_CONFIRMED. | E-RACE con ambos actores. |
| CH-05 H05-O | Operations | Replay de una devolución vieja podría liberar una reserva nueva. | Confirmar R1, crear R2 para C2 y reproducir K1. | Mismo refund R1; R2 ACTIVA y pieza RESERVADA para C2. | Cadena de UUID e historial. |
| CH-05 H05-T | Time | Esperar al lunes podría rehabilitar liquidación vencida el domingo. | Diferir atención de devolución después del corte dominical. | Deuda continúa, pieza reservada, liquidación impedida. | E-TIME y estado efectivo. |
| CH-06 H06-S | Structure | Rutas financieras podrían aplicar controles de rol de forma desigual. | Alternar B1/B2/B5/B7 con actor VEN1/ADM1. | Matriz DT-09 común por servidor. | E-API y ausencia de efectos. |
| CH-06 H06-F | Function | Confirmed_by del cliente podría reemplazar actor autenticado. | Añadir confirmed_by en body autorizado y contrastar sesión incorrecta. | Campo adicional → VALIDATION_ERROR; rol prohibido → FORBIDDEN primero. | Códigos y actor persistido. |
| CH-06 H06-D | Data | GET/POST de una operación ajena podría exponer su resultado. | VEN1 consulta/reproduce K1 de ADM1; ADM2 solo consulta autorizada. | GET vendedor 403, POST otro actor OWNER_MISMATCH; admin consulta según contrato. | Respuestas saneadas. |
| CH-06 H06-P | Platform | Pestaña con sesión vieja podría continuar tras expiración. | Cambiar sesión en una pestaña dejando otra con token vencido. | Servidor rechaza vencida, sin depender del estado visual. | Línea temporal sin capturar token. |
| CH-06 H06-O | Operations | Reautenticar como otro usuario podría reproducir UUID anterior. | Retomar como ADM2 una intención de ADM1 en ruta permitida. | No cambiar propietario; solo mismo actor reproduce. | Estado de operación y rechazo. |
| CH-06 H06-T | Time | Sesión podría durar más de 30 min por reiniciar reloj cliente. | 29:59.999 y 30:00.000 del reloj servidor. | Antes válida, desde expiración 401; reloj cliente no amplía. | E-TIME/API. |
| CH-07 H07-S | Structure | Historial podría leer características/tarifas actuales en vez de snapshots. | Cambiar tarifa y consultar operaciones antiguas por dos índices. | Originales/candidato/final conservados. | E-DATA y enlaces. |
| CH-07 H07-F | Function | Filtros simultáneos podrían comportarse como unión. | history por A1, por C1 y por A1+C1 después de venta a C2. | Dos filtros son intersección; venta C2 no aparece en A1+C1. | Resultados y conteos. |
| CH-07 H07-D | Data | Longitud/duplicidad podría evaluarse antes de NFC/trim/case. | e+U+0301, documentos con espacios/case y referencias de 100. | Validación tras normalización; duplicado normalizado se rechaza. | Entrada descrita y valor consultado. |
| CH-07 H07-P | Platform | Texto recibido como string podría interpretarse como HTML al mostrarlo. | Leer <b>diamante</b> en API y UI futura. | Texto literal, ningún marcado ejecutado/interpretado. | E-UI/contraste API, si existe. |
| CH-07 H07-O | Operations | Conciliador podría sumar precio y pagos como ingresos independientes. | Reconstruir cadena 600.00 recibido/devuelto más venta 1500.00. | Ingresos 2100.00, devoluciones 600.00, neto 1500.00. | Lista de movimientos y cuentas. |
| CH-07 H07-T | Time | Páginas consultadas mientras se escribe podrían usarse como foto consistente. | Comparar P estático con páginas intercaladas con una inserción conocida. | Estático ordenado; registrar variación permitida L-01 sin prometer snapshot. | as_of por página y notas de limitación. |
| CH-08 H08-S | Structure | Backlog del detector podría bloquear o alterar transacciones independientes. | Retener detector con una vencida y una liquidada; ejercer otras piezas. | Estado de negocio autoritativo por pieza, sin devolver la liquidada. | E-DATA/TIME. |
| CH-08 H08-F | Function | Ante presión podría degradarse a aceptar sin verificar reglas. | Consultar/operar pieza reservada o vencida durante diagnóstico. | Misma validación/exclusividad pese a latencia. | Respuestas y movimientos. |
| CH-08 H08-D | Data | Evidencia/contadores podrían perder operaciones lentas o rechazadas. | Correlacionar requests, resultados y movimientos bajo presión. | Cada intento rastreable sin sumar rechazos como pagos. | Correlación de IDs y muestras. |
| CH-08 H08-P | Platform | Carga local o reanudación podría distorsionar diagnóstico de latencia. | Registrar recursos/horarios y separar 60 s diagnóstico de TC-051. | Métricas contextualizadas, sin declarar SLA cumplido por una muestra corta. | E-PERF con entorno. |
| CH-08 H08-O | Operations | Operador podría volver a cobrar al percibir lentitud. | Mantener misma intención mientras consulta estado desde otra pestaña. | UUID recuperable y una confirmación; no éxito aparente por timeout. | Secuencia por clave y notas. |
| CH-08 H08-T | Time | Detector tras regreso podría tardar más que el plazo contratado. | Restablecer servicio y medir primera pasada/materialización. | ≤60 s para detector, bloqueo de vencida ya vigente; recovery de intención ≤10 s. | Tiempos monotónicos/reloj y estados. |

## E. Hoja de sesión SBTM

### E.1 Campos obligatorios y reglas de registro

Crear un registro independiente por hoja de E.2 usando esta plantilla; se mantiene **NOT_RUN** hasta iniciar ejecución real:

- Session_ID/Charter_ID; misión y riesgos (referencia C); fecha real/zona, tester, build/commit, URL/ambiente, personas y recursos disponibles. Valores actuales: **[PENDIENTE]**.
- Plan 60 min: **T=45** diseño+ejecución exploratoria, **B=10** investigación/reporte/debrief, **S=5** preparación local/interrupciones. Son categorías mutuamente excluyentes. Tiempo real T/B/S y total: **[PENDIENTE]**, no cero inventado. Si sesión se prolonga, registrar duración real y autorización/contexto, sin forzar porcentajes a los 60 min previstos. Al registrar, T+B+S debe igualar el total real.
- Datos/fixtures, semillas/UUID/referencias y relojes usados; rutas e ideas realmente exploradas con secuencia y hora. Distinguir camino previsto de cobertura observada, que hoy queda **[PENDIENTE]**.
- Notas con prefijos **HIPÓTESIS**, **OBSERVACIÓN**, **DEFECTO CONFIRMADO**. Una hipótesis de D nunca se copia como defecto. Para defecto real: ID, build, pasos/reproducibilidad, esperado/obtenido, severidad/impacto, Risk_ID, TC relacionado y evidencia saneada. Campos actuales **[PENDIENTE, sin hallazgos observados]**.
- Evidencias (enlaces/IDs), preguntas de contrato, bloqueos técnicos, cambios de alcance y áreas no exploradas. Si se detecta el compuesto BR-01, registrar pregunta de contrato, no inventar un esperado 400/422.
- Debrief: qué se cubrió, qué falta, anomalías, relación con riesgos, cambio de prioridad propuesto y próximos pasos. Estado actual **[PENDIENTE]**. Ninguna reducción de riesgo se registra sin evidencia.

### E.2 Hojas individuales precreadas, sin resultados

| Session_ID | Charter | Personas | Plan T/B/S y total | Fecha/tester/build/URL | Datos | Tiempo real / notas / evidencia / defectos / debrief | Estado |
|---|---|---|---|---|---|---|---|
| SBTM-01 | CH-01 | PER-01/02/05 | 45/10/5 = 60 min | PENDIENTE | F/R/Q según C | PENDIENTE | NOT_RUN |
| SBTM-02 | CH-02 | PER-01/02/04 | 45/10/5 = 60 min | PENDIENTE | F + 3 sesiones | PENDIENTE | NOT_RUN |
| SBTM-03 | CH-03 | PER-01/03/05 | 45/10/5 = 60 min | PENDIENTE | R + reloj/detector | PENDIENTE | NOT_RUN |
| SBTM-04 | CH-04 | PER-01/04 | 45/10/5 = 60 min | PENDIENTE | B4/B5/B6/B7 por cadena | PENDIENTE | NOT_RUN |
| SBTM-05 | CH-05 | PER-01/03/05 | 45/10/5 = 60 min | PENDIENTE | R600/R2/C2 | PENDIENTE | NOT_RUN |
| SBTM-06 | CH-06 | PER-02/03/04 | 45/10/5 = 60 min | PENDIENTE | B1/B2/B5/B7 y sesiones | PENDIENTE | NOT_RUN |
| SBTM-07 | CH-07 | PER-02/06 | 45/10/5 = 60 min | PENDIENTE | F/C1/P + Unicode | PENDIENTE | NOT_RUN |
| SBTM-08 | CH-08 | PER-01/03/06 | 45/10/5 = 60 min | PENDIENTE | Entorno DT-10 y reloj | PENDIENTE | NOT_RUN |

**Totales planificados:** T 360 min, B 80 min, S 40 min = 480 min. El total observado no existe todavía. Si un charter queda sin ejecutar o parcialmente cubierto, su riesgo conserva estado pendiente; no se marca completo por haber consumido el timebox.

## F. Trazabilidad y cierre

| Risk_ID | TC_ID de enlace | Charter_ID | Hipótesis SFDPOT | Evidencia prevista / hallazgos de origen |
|---|---|---|---|---|
| RSK-01 P1 | TC-008/014/027/035/056/068/069 | CH-01/05 | H01-F/D/O; H05-F | Cálculos y snapshots; H02-02/07, H03-01/07, H04-01/03/07, H05-02/07, R2-07. |
| RSK-02 P1 | TC-004/016/024/038/039 | CH-02/05 | H02-S/F/P/T; H05-P/O | Barreras, compromiso único y cierre; H01-05, H03-05, H04-05, H05-05/06. |
| RSK-03 P1 | TC-042/043/044/078 | CH-04 | H04-S/F/D/P/O/T | Respuestas/operación/reinicio; H03-06, H04-06, H05-06; L-02. |
| RSK-04 P1 | TC-018/030/031/040/077 | CH-03/08 | H03-S/F/D/P/O/T; H08-S/F/T | t*, igualdad/detector; H03-02, H04-02/05, H05-01/03, R2-04. |
| RSK-05 P1 | TC-034..041/057/080 | CH-05 | H05-S/F/D/P/O/T | Cadena importe/titular/refund/pieza; H05-02..07. |
| RSK-06 P1 | TC-006/010/019/033/056 | CH-01/02 | H01-S/F/T; H02-O/T | Versiones esperadas y reales; H01-06, H02-03..06, H03-08, H04-04; R2-01/02/03. |
| RSK-07 P1 | TC-046/048/071/075/079 | CH-06 | H06-S/F/D/P/O/T | Rol/propietario/sesión; H01-08, H02-08, H03-07, H04-08, H05-08. |
| RSK-08 P1 | TC-043/044/045/077/078 | CH-02/04/05 | H02-S/F; H04-S/P/T; H05-S | Atomicidad/rollback/recovery; H01-04, H03-04, H04-06, H05-04; L-02. |
| RSK-09 P2 | TC-049/050/056/073 | CH-07/08 | H07-S/F/O; H08-D | Historial, filtros, sumas y enlaces; H02-04, H03-03, H04-08, H05-08; R2-02/05. |
| RSK-10 P2 | TC-058..067/071/076/079 | CH-07 | H07-D/P/O | Normalización/dominios; H01-01/02/03/07, H02-01, H03-03; R2-07. |
| RSK-12 P2 | TC-040/043/044/051/077 | CH-03/04/08 | H03-S/T; H04-T; H08-S/P/T | Contexto de latencia/detector/recuperación; L-03. |
| RSK-13 P1 | TC-047/050/072/075 | CH-06/07 | H06-D/P/O; H07-D/P | Texto literal y evidencia saneada; H01-08, H05-08; R2-07. |
| RSK-11 P3, secundario | TC-049/073 | CH-07 | H07-F/T | L-01, consulta estática vs páginas activas; no promete exportación. |
| RSK-14 P3 | BR-01 fuera de variantes determinadas | Sin charter dedicado | N/A: pregunta contractual, no descubrimiento de runtime necesario | DT-07 debe aclararse; si aparece durante una sesión se registra como pregunta, no se inventa defecto. |

**Cobertura de selección:** 9/9 riesgos P1 y 3/3 P2 tienen charter e hipótesis; un P3 se incorpora secundariamente y otro se difiere por falta de oráculo compuesto. Los 40 hallazgos iniciales se propagan mediante sus grupos en 07 B y 08 B; esta tabla concentra las cadenas críticas, sin generar 40 sesiones redundantes. No se considera exploración exhaustiva de todos los estados/entradas ni una auditoría de seguridad productiva.

**Entregables de diseño:** 07 casos trazables y R2-07 ampliada; 08 matriz RBT, esfuerzo y Go/No-Go; 09 ocho charters/48 hipótesis/hojas NOT_RUN. Los documentos previos permanecen intactos. No hay capturas, resultados PASS, defectos reales, tiempos medidos ni reporte de ejecución que adjuntar en esta fase.

### F.1 Comprobaciones del diseño y conservación

Se contrastaron estructuralmente los 57 IDs fuente con su TC único; 80 filas de matriz con 150 variantes reutilizadas y 308 nuevas en 23 esquemas Gherkin (458 total). Se verificaron IDs, columnas, placeholders y cierres de bloques, sin parser oficial de Cucumber ni aplicación ejecutada. Las listas auxiliares de perfiles/alias no se contaron como casos nuevos.

Se comprobaron los 24 pares factibles del diseño Pairwise; los 14 productos I×P, 12 riesgos P1/P2 enlazados a charters, las sumas de esfuerzo (112 h) y la propiedad única del esfuerzo de cada TC. Se verificaron 8 charters/8 hojas y 48 hipótesis SFDPOT (seis dimensiones por charter), con 480 min incluidos en G7. Los seis archivos 01–06 conservaron sus SHA-256 de inicio y permanecen idénticos. Las tres skills se leyeron sin modificarlas. Estas comprobaciones documentales no son resultados de las pruebas diseñadas.

## Quality Gate 2 — Pausa obligatoria

La skill `skills/04_exploratory-testing-sbtm.md` exige: **«Al terminar el diseño de Fases 2–4, DETENTE. No desarrolles ni ejecutes casos por iniciativa propia; no avances a Fase 5.»** Se completa el diseño autorizado y se pausa aquí, antes de ejecutar o implementar.

**QUALITY GATE 2 — Diseño integral de pruebas completado. ¿Deseas iniciar con la ejecución de los casos de prueba? Si el sistema aún no está disponible, confirma primero su implementación y el entorno de prueba.**
