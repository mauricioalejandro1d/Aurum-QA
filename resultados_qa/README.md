# Resultados de QA Aurum

Leer primero [reporte_ejecucion_casos.md](reporte_ejecucion_casos.md). La matriz estructurada está en [resultados_variantes.json](resultados_variantes.json); el CSV facilita filtros por caso/prioridad/estado. Cada carpeta `evidencias/TC-nnn/` tiene un resumen y evidencia JSON por variante/ronda. Las capturas UI y muestras de carga son observaciones reales, no ilustraciones.

Los originales 01–10 y el aplicativo permanecen sin cambios. Los hashes iniciales están en `manifest_entorno.json`, los finales y los de cada evidencia en `manifest_cierre.json`. Las versiones del arnés por invocación permiten distinguir las correcciones de instrumentación de cualquier cambio del sistema, que no se realizó.

## Reproducibilidad

Los scripts usan únicamente Node, la API real y SQLite local; para UI se utilizó Playwright MCP. Ejecutar desde la raíz del proyecto. Los datos de preparación están en 07 y `harness/runtime.mjs`; la lectura de persistencia es de solo lectura durante las assertions. La preparación y las copias de fixtures se realizan exclusivamente en bases QA nuevas, con servidor detenido cuando se consolida WAL.

- `harness/catalog.mjs`: inventario congelado de 458 variantes, prioridades definitivas de 08.
- `harness/campaign.mjs`: matrices API/SQLite; admite `--only TC-012,TC-026` y no repite resultados terminales de esta campaña.
- `harness/dt12.mjs`: complemento de precedencia, fuera del denominador original.
- `harness/recovery_detector.mjs`: interrupción de una intención PENDING y observación periódica sin `run` manual.
- `harness/sla.mjs`: dataset 1000/5000, calentamiento 60 s y medición 600 s; resultado formal BLOCKED si el perfil de referencia no está disponible.
- `harness/ui_host.mjs`: prepara y sirve una base aislada para Playwright MCP; se detiene por el archivo de control indicado en `ui_host_actual.json`.
- `harness/ui_check.mjs`: concilia por SQL los recorridos UI; no envía nuevas operaciones de negocio.
- `harness/retest_*.mjs`: investigación y retests puntuales de errores del arnés; conservan intentos anteriores.
- `harness/finalize.mjs`: saneamiento, resúmenes por caso, cobertura y manifest final. No ejecuta el aplicativo ni crea presentaciones.

Para una reproducción nueva, conservar esta carpeta íntegra y usar una copia independiente del proyecto con los mismos hashes y únicamente los scripts `harness/` en una carpeta nueva `resultados_qa/`, sin reutilizar sus manifests/resultados previos. No borrar la campaña existente para repetirla. Las bases originales de cada variante/ronda se conservan en las rutas de `.local/qa_campaign/` registradas en sus JSON; sus UUID y referencias permiten inspección adicional local.

Las claves de caso son UUID canónicos reproducibles por TC/variante/intento; los actores se registran por separado en cada petición. Para la carga se usan UUID nuevos para evitar agotar el segmento de tres dígitos de intentos del namespace de los casos. UUID de recurso siempre capturado del servidor. Ninguno de estos UUID es una credencial.

## Interpretación

`PASSED` exige resultado de prueba y persistencia conforme; `FAILED` registra una discrepancia válida; `BLOCKED` declara una dependencia que impide acreditar el oráculo; `SKIPPED` no es ejecución. Las peticiones de preparación, rondas, charters parciales, muestras de carga y complementos no inflan el total de 458.

Los fallos del arnés están identificados, preservados e invalidados como juicio del producto cuando corresponde. No se cambió el aplicativo para lograr PASS. Las credenciales y contactos se enmascaran; los valores exactos sintéticos de generación permanecen en la fuente de fixtures, no en trazas de cliente.

No se ha generado `presentacion_ejecutiva_qa.pptx`: la revisión de resultados con el usuario es el siguiente paso autorizado antes de cualquier presentación.
