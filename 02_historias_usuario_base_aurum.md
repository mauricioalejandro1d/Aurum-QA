# Aurum — Engagement Ring Management
## Historias de usuario base

**Versión:** 1.0 — previa a la primera auditoría con IA  
**Fecha:** 21/12/2026  
**Fuente:** 01_requerimientos_aurum.md

Estas historias representan el backlog inicial. Los criterios se expresan desde la perspectiva del negocio y todavía requieren precisión, análisis de excepciones y refinamiento técnico. Las reglas aprobadas en la lista de requerimientos constituyen la fuente de referencia ante omisiones.

### HU-01 — Registrar y consultar anillos de compromiso

**Como** responsable de inventario,  
**quiero** registrar las características y certificaciones de cada anillo,  
**para** tener el control de las piezas y facilitar su comercialización.

**Criterios de aceptación iniciales:**
1. El encargado puede registrar un anillo de oro 18K o plata 950 con código, talla, peso, piedra natural y valor de la piedra.
2. Se registran los certificados correspondientes al metal y la piedra.
3. El sistema permite consultar el inventario, el estado de la pieza y su presentación incluida.
4. El sistema debe impedir el registro de información inválida.

**Trazabilidad:** RF-01, RF-02.

### HU-02 — Actualizar la cotización y calcular el precio

**Como** administrador comercial,  
**quiero** actualizar el precio por gramo del oro y de la plata,  
**para** calcular el valor de venta de los anillos según la cotización del día.

**Criterios de aceptación iniciales:**
1. El administrador puede registrar el precio por gramo correspondiente a cada metal.
2. El sistema calcula el precio del anillo según el peso del metal y el valor adicional de la piedra natural.
3. La mano de obra, los certificados y el empaque están incluidos en el precio final.
4. Se puede consultar el historial de las tarifas y precios utilizados.

**Trazabilidad:** RF-03, RF-04, RF-12.

### HU-03 — Reservar un anillo mediante adelanto

**Como** vendedor,  
**quiero** registrar la reserva de un anillo para un cliente mediante un adelanto,  
**para** asegurarle la disponibilidad de la pieza y las condiciones iniciales del precio.

**Criterios de aceptación iniciales:**
1. Se selecciona un anillo disponible y se registran los datos del cliente.
2. El sistema permite registrar un adelanto de al menos el 35 % del precio total.
3. Se registra el precio reservado y se muestra el saldo pendiente.
4. El precio se mantiene durante seis días de atención y la pieza queda reservada por un mes.
5. Una pieza reservada no se puede ofrecer a otros compradores hasta que se libere.

**Trazabilidad:** RF-05, RF-06, RF-07, RF-12.

### HU-04 — Registrar una venta o liquidar una reserva

**Como** vendedor,  
**quiero** registrar la venta directa de un anillo o cobrar el saldo de una reserva vigente,  
**para** completar la compra con el importe correcto y actualizar el inventario.

**Criterios de aceptación iniciales:**
1. El sistema permite registrar el pago completo de una pieza disponible mediante venta directa.
2. El comprador con reserva puede completar su compra abonando el saldo correspondiente.
3. Si ha vencido el plazo de protección del precio, se revisa la cotización del metal y se actualiza el importe si corresponde.
4. Cuando se completa el pago, la pieza pasa al estado vendido.
5. La venta se registra en el historial comercial.

**Trazabilidad:** RF-04, RF-05, RF-08, RF-09, RF-12.

### HU-05 — Devolver el adelanto de una reserva vencida

**Como** responsable comercial,  
**quiero** identificar las reservas vencidas y gestionar la devolución de los adelantos,  
**para** devolver el dinero al cliente y recuperar la disponibilidad de la pieza.

**Criterios de aceptación iniciales:**
1. El sistema identifica las reservas que superan un mes sin completar la compra.
2. El responsable consulta los datos del cliente y el importe abonado.
3. Se registra la devolución íntegra del adelanto.
4. Una vez confirmada la devolución, el anillo vuelve a estar disponible.
5. La devolución y el cierre de la reserva se conservan en el historial.

**Trazabilidad:** RF-05, RF-10, RF-11, RF-12.

## Matriz inicial de trazabilidad

| Historia | RF asociados |
|---|---|
| HU-01 | RF-01, RF-02 |
| HU-02 | RF-03, RF-04, RF-12 |
| HU-03 | RF-05, RF-06, RF-07, RF-12 |
| HU-04 | RF-04, RF-05, RF-08, RF-09, RF-12 |
| HU-05 | RF-05, RF-10, RF-11, RF-12 |

La auditoría deberá evaluar los requerimientos no funcionales de forma transversal en las historias donde correspondan. No se han ejecutado pruebas ni se ha generado una versión refinada.
