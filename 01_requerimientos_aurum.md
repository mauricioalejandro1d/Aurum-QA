# Aurum — Engagement Ring Management
## Lista de requerimientos del sistema

**Versión:** 1.0 (línea base previa a auditoría)  
**Fecha:** 21/12/2026  
**Proyecto:** Especialización en QA & Testing Engineering con IA — DMC Institute

## 1. Caso de negocio y alcance

Aurum es un sistema interno de gestión comercial para una joyería de autor especializada en anillos de compromiso elaborados a mano, exclusivamente en oro 18K y plata 950, con piedras naturales. Busca controlar inventario, cotizaciones variables, reservas, ventas y devoluciones, evitando pérdidas económicas por cambios de precio, duplicidades o inconsistencias de disponibilidad.

El precio comercial por gramo de cada metal incluye la mano de obra. El valor de la piedra natural se agrega al precio del metal. La entrega incluye certificado del metal, certificación o garantía de calidad de la piedra, estuche con iluminación y bolsa elegante, sin cargos adicionales.

**Incluye:** inventario, cotización diaria, reservas con adelanto, venta directa, liquidación de reservas y devolución por vencimiento.

**Excluye del prototipo:** comercio electrónico, facturación electrónica, pasarelas de pago reales, cotizaciones externas automáticas, fabricación bajo pedido y otros tipos de joyas. Los pagos y devoluciones serán registrados o simulados con datos ficticios.

## 2. Reglas de negocio aprobadas

| ID | Regla de negocio |
|---|---|
| RN-01 | Únicamente se comercializan anillos de compromiso de oro 18K o plata 950, elaborados artesanalmente. |
| RN-02 | El precio se calcula como peso neto del metal en gramos × tarifa comercial diaria del metal + valor de la piedra natural. La tarifa incluye mano de obra; el empaque y los certificados no se cobran por separado. |
| RN-03 | Cada anillo es una pieza identificable de manera única, con talla, peso neto y documentación de sus materiales. |
| RN-04 | El adelanto de reserva debe ser como mínimo el 35 % del precio total del anillo. |
| RN-05 | El precio queda protegido durante seis días de atención, contados desde el día siguiente al adelanto y excluyendo los domingos. |
| RN-06 | Una vez vencida la protección, al liquidar se conserva el mayor entre el precio original de la reserva y el precio recalculado con la tarifa comercial del día. Solo cambia el componente del metal; el valor de la piedra se mantiene fijo. |
| RN-07 | El vencimiento de la protección del precio no libera el anillo: permanece reservado exclusivamente para el cliente. |
| RN-08 | La reserva vence después de un mes calendario desde el adelanto. Se devuelve íntegramente el importe abonado y se libera el anillo después de confirmar la devolución. |
| RN-09 | Una venta queda completada únicamente al registrar el pago total correspondiente. Una pieza reservada no puede venderse a otro cliente. |
| RN-10 | Los datos del cliente (nombre, documento, teléfono y correo) permiten identificar la reserva, liquidación y devolución. |
| RN-11 | Debe conservarse el historial de cotizaciones, reservas, pagos y devoluciones. |

## 3. Requerimientos funcionales

| ID | Módulo | Requerimiento verificable | Reglas |
|---|---|---|---|
| RF-01 | Inventario | Registrar y consultar anillos con código único, metal permitido, talla, peso neto positivo, descripción de piedra natural, valor de la piedra y estado de disponibilidad. Rechazar códigos duplicados y metales fuera del alcance. | RN-01, RN-03 |
| RF-02 | Certificaciones | Asociar al anillo la referencia del certificado del metal y la certificación o garantía de la piedra. Mostrar la presentación incluida: estuche con iluminación y bolsa elegante. | RN-02, RN-03 |
| RF-03 | Cotización | Registrar y consultar por fecha la tarifa comercial positiva por gramo, independiente para oro 18K y plata 950. Mantener las tarifas históricas utilizadas en operaciones. | RN-02, RN-11 |
| RF-04 | Cotización | Calcular y mostrar el precio del anillo en PEN, separando el valor del metal y el de la piedra, sin duplicar los costos incluidos. El importe asociado a una reserva o venta debe conservar la tarifa y los componentes utilizados. | RN-02, RN-06, RN-11 |
| RF-05 | Clientes | Registrar los datos mínimos del cliente y vincularlo con sus reservas, pagos, ventas y devoluciones. | RN-10, RN-11 |
| RF-06 | Reservas | Permitir reservar una pieza disponible registrando cliente, fecha, precio original y adelanto de al menos 35 %. Calcular saldo pendiente y cambiar la pieza a reservada solamente si la operación finaliza correctamente. | RN-04, RN-05, RN-09 |
| RF-07 | Reservas | Calcular y mostrar las fechas de fin de protección del precio y de vencimiento definitivo de la reserva. Rechazar otra reserva o venta directa de la pieza mientras siga reservada. | RN-05, RN-07, RN-08, RN-09 |
| RF-08 | Liquidaciones | Antes del vencimiento de la protección, cobrar únicamente el saldo del precio original. Después de dicho plazo, recalcular el componente del metal según la tarifa vigente, aplicar el mayor precio definido en RN-06 y descontar el adelanto original. | RN-05, RN-06, RN-07 |
| RF-09 | Ventas | Registrar una venta directa de una pieza disponible o la liquidación de una reserva vigente por su titular. Validar el importe completo correspondiente, guardar el detalle económico y cambiar el anillo a vendido. | RN-02, RN-06, RN-09 |
| RF-10 | Vencimientos | Al alcanzar el mes calendario sin liquidación, marcar la reserva como vencida, impedir su liquidación y dejar el importe abonado pendiente de devolución. | RN-08 |
| RF-11 | Devoluciones | Registrar una única devolución por el importe efectivamente abonado, asociada a la reserva vencida y su cliente. Al confirmar la devolución, cerrar la reserva y devolver la pieza al inventario disponible. | RN-08, RN-10, RN-11 |
| RF-12 | Historial | Consultar las operaciones por pieza y cliente, con fecha, estado, precio original, tarifa aplicada, adelanto, saldo, venta o devolución según corresponda. No alterar los importes históricos cuando se actualice la cotización diaria. | RN-06, RN-10, RN-11 |

## 4. Requerimientos no funcionales propuestos para la auditoría

Estos controles constituyen decisiones técnicas iniciales del prototipo; no representan capacidades ya implementadas ni resultados de pruebas.

| ID | Categoría | Requerimiento |
|---|---|---|
| RNF-01 | Integridad financiera | Realizar cálculos monetarios con precisión decimal y dos decimales de salida, evitando errores de coma flotante. |
| RNF-02 | Atomicidad y concurrencia | Garantizar que dos operaciones simultáneas sobre una misma pieza no produzcan reservas o ventas incompatibles, y que los cambios financieros y de inventario se confirmen de forma atómica. |
| RNF-03 | Idempotencia | Evitar adelantos, liquidaciones, ventas y devoluciones duplicados cuando se repita una misma solicitud. |
| RNF-04 | Seguridad y privacidad | Restringir las operaciones administrativas a usuarios autorizados; utilizar datos sintéticos y omitir credenciales y datos personales en las evidencias de QA. |
| RNF-05 | Trazabilidad | Registrar identificador, fecha, importe y resultado de las operaciones críticas, manteniendo la referencia a la pieza, reserva y cliente. |
| RNF-06 | Usabilidad y errores | Mostrar importes, disponibilidad, plazos y estados comprensibles; rechazar entradas inválidas con mensajes específicos y sin cambios parciales. |

## 5. Convenciones operativas propuestas

Deberán contrastarse durante la auditoría y aceptarse antes de implementar:

- Moneda PEN y huso horario America/Lima.
- La protección de precio incluye hasta el fin del sexto día de atención; el día del adelanto no cuenta como día 1. Solo se excluyen domingos.
- El mes de reserva es calendario, no equivale a treinta días. Se propone usar la fecha y hora del adelanto más un mes, ajustando al último día del mes destino cuando no exista el día equivalente.
- El vencimiento definitivo se comprueba antes de permitir cualquier liquidación; si ocurre en domingo, se bloquea la liquidación desde el vencimiento y el registro de devolución puede completarse el siguiente día de atención.
- Estados de pieza: DISPONIBLE, RESERVADA, VENDIDA. La pieza se mantiene RESERVADA durante la devolución pendiente. Estados de reserva: ACTIVA, LIQUIDADA, VENCIDA_PENDIENTE_DEVOLUCION, DEVUELTA.
- Una reserva utiliza un adelanto inferior al precio total y un único pago de liquidación; el pago total inmediato corresponde a venta directa. No se incluyen abonos intermedios ni cancelaciones voluntarias en el alcance inicial.
- Redondear precio a dos decimales; el adelanto mínimo se redondea hacia arriba al céntimo cuando sea necesario para cumplir el 35 %. El saldo nunca puede ser negativo.
- La tarifa del día se mantiene manualmente. Ante ausencia de tarifa vigente, se bloquean nuevas cotizaciones o liquidaciones que requieran recotización; una reserva con precio protegido conserva su importe.
- La devolución corresponde al importe real recibido, sin deducciones ni recálculo porcentual por variación del precio.

## 6. Prioridad inicial

El núcleo del proyecto es la consistencia entre precio, reserva, saldo, venta, devolución e inventario. La estrategia formal de riesgos, los criterios de aceptación Gherkin, las historias de usuario base y su refinamiento se elaborarán en las siguientes etapas del STLC asistido por IA.
