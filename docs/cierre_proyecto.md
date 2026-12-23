# Cierre de Aurum y preparación de la entrega

Fecha: 22/12/2026. Alumno: Mauricio Alejandro Carrasquel Torres.  
Repositorio destino: [Aurum-QA](https://github.com/mauricioalejandro1d/Aurum-QA).

## Dictamen y límites

**NO-GO**, conforme al reporte real conservado: 457 PASSED, 0 FAILED, 1 BLOCKED y 0 SKIPPED, sobre 458 variantes. Las 338 P1 están PASSED. Cobertura 457/458 = 99.78 % y conformidad funcional 457/457 = 100.00 %. No se observaron defectos de producto confirmados.

TC-051 sigue BLOCKED para conformidad formal. El diagnóstico midió p95 GET 100.94 ms, p95 POST 26.92 ms y p99 global 146.33 ms, sin 5xx en 3,000 solicitudes. Su entorno de 8 CPU lógicas / 15.89 GiB y SSD sin verificar difiere del perfil acordado de 4 vCPU / 8 GB / SSD. No se modifica el SLA ni se acepta tácitamente ese riesgo.

Permanecen pendientes la medición formal en DT-10, las ocho sesiones SBTM completas y la definición de una eventual ampliación de navegadores/accesibilidad. Pagos reales, autenticación productiva y validación gemológica requieren cambio de alcance. No se autoriza producción.

La campaña original conserva tres incidentes de instrumentación investigados y sus intentos. No son defectos del aplicativo. Los retests documentados pertenecen a aquella campaña. **Esta fase final no repitió pruebas**, no inició servidores Aurum y no modificó el código ni requerimientos para obtener PASS.

## Presentación y entrega DMC

La [presentación](../presentacion_ejecutiva_qa.pptx) contiene 22 diapositivas con dos partes: resultados para negocio y sustento técnico de los mismos casos críticos. Reutiliza capturas existentes, tablas editables y fuentes en notas. Incluye DT-12 y el NO-GO con sus causas y pendientes.

La estructura sigue la consigna local del proyecto final DMC, consultada sin copiar ni publicar el material del profesor. Los [cinco archivos de entrega](entrega_dmc.md) son presentación, requerimientos v2, HU base, HU refinadas y reporte completo.

Se comprobó la apertura en **Microsoft PowerPoint 16.0**, en solo lectura. Se exportaron todas las diapositivas y se revisaron visualmente. El control de ajuste de texto y celdas no encontró desbordes en la versión final. El recibo público de verificación registra el hash del PPTX, sin incluir rutas personales del equipo. Las verificaciones de entrega no son nuevas ejecuciones del aplicativo.

## Conservación

- Documentos originales 01–10 y código del prototipo: hashes conservados frente al manifest del cierre de campaña.
- Los **974 archivos de evidencia** mantienen sus hashes originales. No se trasladaron ni reescribieron.
- El reporte y manifests históricos conservan expresiones como «Presentación no iniciada» o `presentation_generated: false`: describen el cierre previo a esta fase. Este documento y la presentación registran el cierre posterior sin alterar esas fuentes.
- README reorganizado, guía técnica previa conservada y enlaces documentales centralizados en `docs/`.

## Revisión previa a publicación

Se revisa el conjunto preparado para Git, no solo la carpeta visible. La revisión combina inventario de rutas, búsqueda de patrones sensibles, comprobación del PPTX como contenedor XML y revisión manual de fuentes, capturas y evidencias. No sustituye una garantía absoluta sobre todo posible secreto.

| Categoría | Tratamiento |
|---|---|
| Tokens, contraseñas y claves privadas | No publicar valores. Las cabeceras de evidencia contienen omisiones o máscaras. |
| SQLite, WAL y datos locales | Excluir `.local/`, `*.sqlite*`, `*.db*` y ficheros asociados. Conservar localmente. |
| Dependencias y builds | Excluir `node_modules/`, `dist/`, temporales de PowerPoint y snapshots efímeros. Mantener `package-lock.json`. |
| Material del profesor | Excluir `skills/`, skill del auditor y consigna DMC. Uso local no implica permiso de redistribución. |
| Ruta personal en auditorías | Conservar originales 03/06 localmente y publicar copias saneadas con [procedencia](auditorias/procedencia.json). Solo cambia el localizador de la skill. |
| Datos personales | Nombre del alumno y usuario del repositorio incluidos por instrucción. Clientes ficticios, alias ANON, `example.test` y referencias `SIM-*`. |
| Identidad Git | Correo público `mauricioalejandro1d@users.noreply.github.com`. No usar el correo privado configurado en el equipo. |

Los enlaces históricos a skills excluidas se mantienen en los documentos originales como referencia metodológica. Su ausencia en GitHub es deliberada. No se incluye licencia de redistribución de material ajeno ni se atribuye autoría sobre él.

Para reproducir el arnés desde una **copia nueva del repositorio**, restaurar primero el nombre esperado de la segunda auditoría usando su copia pública, únicamente si no existe el original:

```powershell
if (!(Test-Path -LiteralPath '06_auditoria_segunda_aurum.md')) {
    Copy-Item -LiteralPath 'docs/auditorias/06_auditoria_segunda_aurum.md' -Destination '06_auditoria_segunda_aurum.md'
}
```

La transformación no cambia escenarios ni oráculos. El hash de esa copia es distinto y se registra en `procedencia.json`; no debe presentarse como el original exacto de la campaña. Para una futura ejecución, conservar los resultados entregados y seguir las instrucciones de aislamiento de `resultados_qa/README.md`.

El resultado de la revisión final del conjunto publicado y del PPTX se registra en [verificacion_entrega.json](verificacion_entrega.json). La confirmación del push se comprueba contra la referencia remota, sin forzar historial.
