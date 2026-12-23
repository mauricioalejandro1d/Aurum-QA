# Aurum · prototipo local

React + TypeScript, API REST Node.js y SQLite persistente. Interfaz en español, importes PEN y zona America/Lima. Fuentes de verdad: documentos [04](../04_requerimientos_aurum_v2.md), [05](../05_historias_usuario_refinadas_aurum.md), [06](auditorias/06_auditoria_segunda_aurum.md) y planes [07–09](../07_casos_prueba_aurum.md). Decisiones de implementación y evidencia técnica: [10](../10_implementacion_prototipo_aurum.md).

## Iniciar en Windows / PowerShell

Requiere Node.js **24.12 o posterior**, con `node:sqlite`. Desde esta carpeta:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd start
```

Abrir **http://127.0.0.1:5173**. Detener con `Ctrl+C`. Usar `npm.cmd` evita depender de la política de ejecución de `npm.ps1`. Después de cambiar código, reconstruir antes de `start`. Para desarrollo: `npm.cmd run dev`; actualizar la página después de cambios del cliente.

`start` y `dev` activan explícitamente el entorno QA. En la pantalla inicial se emiten sesiones sintéticas de **administrador** o **vendedor**, con vigencia de 30 minutos. No hay contraseñas incrustadas. Los permisos también se verifican en la API.

La primera apertura de una base vacía prepara ocho piezas, sus referencias documentales, tres clientes ficticios, tarifas del día, una reserva activa, una vencida pendiente de devolución y una venta. Son fixtures de demostración; no constituyen resultados de pruebas. Los reinicios no regeneran el dataset ni reponen piezas vendidas. Al cambiar de día, registrar tarifas nuevas para poder cotizar; no se arrastra una tarifa anterior.

## Funciones

- **Colección:** alta de piezas y certificaciones por administrador; filtros, detalle y presentación incluida.
- **Cotizaciones:** versiones por metal/fecha, componentes de precio y validación de precio/versión antes de confirmar dinero.
- **Clientes:** alta validada, identidades sintéticas con correo `example.test` e historial.
- **Reservas y ventas:** adelanto mínimo del 35 %, venta exacta, exclusividad por pieza, plazos y liquidación protegida o recotizada.
- **Devoluciones:** deuda efectiva al vencer; confirmación íntegra del administrador con referencia simulada y liberación en la misma transacción.
- **Historial:** eventos financieros y snapshots por pieza, cliente o intersección. La venta total y los movimientos de dinero se identifican por separado.
- **Recuperación:** la UI conserva UUID y cuerpo de una intención incierta en `sessionStorage`; permite consultar o repetir esa misma intención. Una discrepancia de precio exige volver a cotizar.

## Persistencia y configuración

| Variable | Predeterminado | Uso |
|---|---|---|
| `PORT` | `5173` | Puerto HTTP, siempre enlazado a `127.0.0.1`. |
| `AURUM_DB` | `.local/aurum.sqlite` | Ruta SQLite persistente. Una instancia de servidor por base. |
| `NODE_ENV` | Sin fijar | `production` desactiva QA incluso si se pasa `--qa`. |
| `AURUM_ADMIN_TOKEN`, `AURUM_SELLER_TOKEN` | Sin definir | Sesiones opacas opcionales aprovisionadas al arrancar; asociadas al rol por el servidor. No escribirlas en logs. |

Para ejecutar sin fábrica de sesiones ni controles QA: configurar tokens privados en el entorno y ejecutar `npm.cmd run start:locked`. La pantalla solicita el token y consulta su rol real mediante `GET /api/v1/session`. Este modo usa hora real y detector activo; ignora reloj/pausa QA persistidos. No añade gestión de usuarios ni autenticación productiva al alcance aprobado.

`.local/` contiene SQLite/WAL y evidencias locales, y queda excluido del control de versiones. No hay endpoint para borrar o reinicializar datos. Para un dataset nuevo, detener el servidor y seleccionar otra ruta `AURUM_DB`, conservando la base anterior.

## Controles exclusivos de QA

En **Laboratorio QA**, el administrador puede fijar/restaurar el reloj, pausar/ejecutar el detector e inspeccionar referencias persistidas. Un cambio de reloj puede vencer sesiones; la UI renueva expresamente su sesión sintética. Los demás clientes deben aprovisionar otra sesión cuando corresponda. El reloj fijo no avanza hasta otra orden; las tarifas deben corresponder a ese día.

Estas rutas solo existen con `--qa` y `NODE_ENV != production`, desde loopback y con host/origen locales. Los controles exigen `X-Aurum-QA: local`; salvo configuración y fábrica de sesiones, también Bearer de administrador. No aceptan código, SQL ni rutas de archivos. La fábrica confía expresamente en los usuarios locales del entorno sintético.

| Ruta | Entrada / efecto |
|---|---|
| GET `/_qa/config` | Hora, modo y pausa del detector; sin credenciales. |
| POST `/_qa/sessions` | `role: ADMINISTRADOR o VENDEDOR`, `slot: 1 o 2` opcional. Emite token; actores estables permiten recuperar una intención tras renovar sesión. |
| POST `/_qa/clock` | `now`: RFC 3339 con milisegundos y zona, o `null` para hora real. |
| POST `/_qa/detector` | `paused`: booleano opcional; `run: true` ejecuta una pasada. |
| POST `/_qa/faults` | `operation_id`: UUID propio; `mode` de la tabla siguiente; `delay_ms` opcional 0–10000, predeterminado 2000. |
| GET `/_qa/state` | IDs, estados, relaciones y número de eventos; sin tokens ni datos de contacto. Requiere también cabecera QA. |

Fallos de un solo uso, dirigidos a un UUID específico, sin afectar otras intenciones:

| Modo | Punto de inyección |
|---|---|
| `before_commit` | Fuerza rollback y deja la intención `RETRYABLE`. |
| `after_commit` | Cierra la respuesta tras confirmar; consultar operación o repetir el mismo POST. |
| `delay_before_decision` | Demora antes de adquirir la transacción y leer `t*`. Permite coordinar llamadas desde un cliente REST. |
| `delay_response` | Efectos confirmados, respuesta incierta a los 5 s; recuperar resultado persistido. |

Para inyección, el cliente REST elige previamente el UUID, arma el fallo y usa ese UUID como `Idempotency-Key` en el POST de negocio. Los fallos se mantienen en memoria y se pierden al reiniciar. Reloj/pausa sí persisten en esa base para sesiones QA posteriores. Los POST QA son utilidades del harness, fuera del contrato idempotente de negocio.

## Verificación permitida

```powershell
npm.cmd run build
npm.cmd run smoke
```

El smoke levanta y detiene su propio servidor en un puerto libre y utiliza una base nueva `.local/smoke-<uuid>.sqlite`; no toca la base de demostración. Conserva el resumen sin credenciales en `.local/smoke-last.json`. No ejecuta los casos de 07, la campaña basada en riesgos de 08 ni los charters de 09. La evidencia efectivamente observada y los pendientes están en [10](../10_implementacion_prototipo_aurum.md).

Los pagos y referencias son simulados; las certificaciones son referencias textuales según el alcance aprobado. No se integran bancos, correo, archivos gemológicos ni servicios externos.
