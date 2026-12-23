# Alcance de la campaña autorizada · Quality Gate 2

Autorización: usuario, Fase 5 exclusivamente en QA local, datos/pagos simulados, sin cambios al aplicativo o requerimientos; detener ante defecto crítico y antes de presentar resultados en PowerPoint. La skill `skills/skill_ejecutar-casos-evidencias-ppt.md` se aplica a ejecución, evidencias y Markdown; su paso 4 se pospone por la instrucción explícita del usuario.

Fuentes congeladas: 04–10, con hashes en `manifest_entorno.json`. Prioridad definitiva de 08: **65 plantillas / 338 variantes P1** y **15 / 120 P2**. DT-12 se incorpora como complemento separado; no altera el denominador de 458. Los resultados del smoke previo no se cuentan.

Presupuesto inicial máximo: **6 horas reales**, no promesa de cobertura íntegra por transcurrir ese tiempo. Distribución orientativa, reasignable: preparación/automatización 100 min, P1 y carreras/recuperación 100 min, matrices y P2 disponibles 45 min, UI/exploración dirigida 40 min, medición SLA disponible 20 min, análisis/evidencias/cierre 55 min. El tiempo observado se registra con fechas/cronómetro; las cifras anteriores son planificación, no tiempo consumido.

Método:

- API real para estímulos, SQLite en solo lectura para verificaciones; cada variante/ronda comienza en base independiente, creada dentro de `.local/qa_campaign/`. La base de demostración `.local/aurum.sqlite` no se usa.
- Fixture base fuera de ejecución: esquema original y una pieza marcador aislada; evita cargar el seed automático. Piezas/clientes/tarifas/reservas del caso se preparan por la API. Los UUID del servidor se enlazan a los alias de 07.
- Dinero comparado con los valores literales de 05–07 y sumas de enteros escalados independientes, sin reutilizar la función de cálculo del aplicativo como oráculo.
- Para TC-004/010/016/024/038 y las tres variantes de TC-031: 50 rondas por variante, base nueva por ronda. Barrera observada: solicitudes en `PENDING` antes de decidir, mediante demora QA por UUID y comprobación SQL; instantes de negocio controlados.
- Evidencia por variante/ronda en su carpeta TC, incluyendo preparación, estímulo, respuesta, tiempos, snapshots y assertions. Cabeceras Bearer y PII enmascaradas antes de escribir. Las bases conservadas son datasets privados de QA, no dumps publicables.
- Inyección de fallos antes/después de commit y reinicio controlado; no inyectar mediante cambios del código. Puntos internos sin hook disponible quedan expresamente pendientes.
- UI representativa por Playwright MCP; el renderizado literal requiere comprobación DOM real. No se sustituye esa subcomprobación con un 201 de API.
- TC-051 requiere el perfil exacto de DT-10. Si el equipo disponible difiere, se informa `BLOCKED` para conformidad formal y se separa cualquier medición diagnóstica, sin relajar umbrales ni llamarla PASS.

Condición de parada: cualquier evidencia crítica de dinero incorrecto, doble efecto/adjudicación, liberación anticipada, autorización indebida, liquidación vencida o efecto parcial. Conservar la base/evidencia, detener nuevos estímulos y emitir No-Go. No se hace retest para sustituir el fallo original.

Los charters completos de 09 requieren ocho sesiones de 60 minutos, incompatibles por sí solas con las seis horas totales autorizadas. Se podrán registrar recorridos dirigidos parciales con duración real, sin atribuirles el cumplimiento de los charters de 60 minutos ni horas no trabajadas. Todo pendiente conserva su motivo.
