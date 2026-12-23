# Aurum

**Proyecto final de la Especialización en QA & Testing Engineering con IA.**  
Alumno: **Mauricio Alejandro Carrasquel Torres**.

Prototipo funcional para una joyería de autor: controla piezas únicas, cotizaciones, reservas y movimientos de dinero con trazabilidad. Interfaz en español, moneda PEN y calendario America/Lima. Implementado con React + TypeScript, API REST en Node.js y SQLite persistente.

![Interfaz de Aurum con datos sintéticos de demostración](docs/assets/aurum-desktop.png)

## Resultado de QA: NO-GO

La campaña local del **22 de diciembre de 2026** registró resultados reales, con datos y pagos simulados:

| Alcance | PASSED | FAILED | BLOCKED | SKIPPED |
|---|---:|---:|---:|---:|
| 338 variantes P1 | 338 | 0 | 0 | 0 |
| 120 variantes P2 | 119 | 0 | 1 | 0 |
| **458 variantes / 80 plantillas** | **457** | **0** | **1** | **0** |

Cobertura ejecutada: **457/458 = 99.78 %**. Conformidad funcional: **457/457 = 100.00 %**. **0 defectos de producto confirmados**. BLOCKED no cuenta como PASS. Las 400 rondas de concurrencia, los sondeos adicionales y las peticiones de carga no aumentan el denominador de variantes.

**TC-051 permanece BLOCKED:** el diagnóstico usó 8 CPU lógicas y 15.89 GiB de RAM, con SSD sin verificar. No acredita el SLA acordado para 4 vCPU / 8 GB / SSD. No existe una excepción de riesgo autorizada. Las ocho sesiones SBTM completas también siguen pendientes. Los caminos UI y exploratorios dirigidos no sustituyen esas sesiones ni una campaña completa entre navegadores.

Consultar el [reporte completo](resultados_qa/reporte_ejecucion_casos.md), las [evidencias por caso](resultados_qa/evidencias/) y la [presentación ejecutiva](presentacion_ejecutiva_qa.pptx). El [cierre documental](docs/cierre_proyecto.md) distingue resultados de ejecución, límites y pendientes.

## Ejecutar localmente

Requiere **Node.js 24.12 o posterior** con `node:sqlite`. En Windows / PowerShell:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd start
```

Abrir **http://127.0.0.1:5173**. Detener con `Ctrl+C`. No se incluye una base local: el primer arranque genera fixtures sintéticos en `.local/aurum.sqlite`. La pantalla permite emitir sesiones QA de **administrador** o **vendedor**, válidas durante 30 minutos.

`npm.cmd run dev` habilita desarrollo. `npm.cmd run start:locked` desactiva las utilidades QA y requiere aprovisionar sesiones privadas mediante variables de entorno. La [guía técnica](docs/guia_tecnica.md) explica configuración, reloj controlable, detector, fallos dirigidos y recuperación. Los comandos de verificación allí documentados se reservan para futuras ejecuciones autorizadas. **Preparar esta entrega no repitió la campaña.**

## Funciones y reglas principales

- Inventario por pieza, certificaciones como referencias textuales y clientes validados con datos ficticios.
- Tarifas versionadas y cotizaciones exactas, preservando componentes y precios históricos.
- Reservas con adelanto mínimo del 35 % elevado al céntimo y menor al total. Liquidación exacta, sin abonos intermedios.
- Protección de seis días de atención y vencimiento de un mes calendario ajustado, según las reglas aprobadas.
- Venta exclusiva, devolución íntegra por administrador y liberación solo al confirmar el reintegro simulado.
- Idempotencia UUID persistente, transacciones atómicas, permisos en servidor e historial conciliable por operación.

Las fuentes de verdad son [04 Requerimientos v2](04_requerimientos_aurum_v2.md), [05 HU refinadas](05_historias_usuario_refinadas_aurum.md) y los diseños [07](07_casos_prueba_aurum.md), [08](08_estrategia_riesgos_aurum.md), [09](09_pruebas_exploratorias_aurum.md). La implementación documenta **DT-12**: clave de idempotencia inválida prevalece sobre errores de campos con `HTTP 400 INVALID_IDEMPOTENCY_KEY`, después del transporte y la autorización.

## Recorrer el repositorio

```text
01–10 *.md                 Fuentes y fases documentales
src/                       Interfaz React
server/                    API, dominio y persistencia
scripts/                   Smoke y utilidades de entrega
resultados_qa/
  reporte_ejecucion_casos.md
  evidencias/TC-001..080/   JSON, consultas, resúmenes y capturas
  harness/                 Automatización utilizada en la campaña
  manifest_*.json           Procedencia y hashes de conservación
docs/                      Índice, guía, cierre y entrega DMC
presentacion_ejecutiva_qa.pptx
```

El [índice documental](docs/README.md) conserva la secuencia de decisiones. Los documentos de planificación mantienen su estado histórico, incluso cuando dicen «pendiente de ejecución». Para el resultado vigente consultar el reporte final.

Las auditorías 03 y 06 tienen copias públicas con la ruta personal al material del curso sustituida por una referencia neutra. Los originales se conservan localmente y su [procedencia](docs/auditorias/procedencia.json) permite distinguirlos. Las evidencias originales permanecen sin cambios.

## Entrega y publicación

Los [cinco archivos para DMC](docs/entrega_dmc.md) corresponden a la consigna consultada: presentación, requerimientos vigentes, HU base, HU refinadas y reporte completo. Al descargar evidencias, conservar la estructura de carpetas para que funcionen los enlaces relativos del reporte.

La revisión previa a publicación excluye credenciales, tokens, bases SQLite y WAL, dependencias, builds, logs privados y material del profesor. Las skills del curso se usaron localmente y **no se redistribuyen**. No se incorporó la consigna del profesor. Los alias, referencias de pago `SIM-*` y contactos `example.test` son fixtures sintéticos intencionales.

Este proyecto demuestra QA de un prototipo local. No integra bancos, correo, autenticación productiva ni verificación gemológica real. El NO-GO y los pendientes se mantienen publicados sin cambiar requisitos para obtener PASS.
