# Compilación observada antes de la campaña

Comando ejecutado en la raíz del proyecto: `npm.cmd run build`.

Resultado real: salida **0**; `tsc --noEmit` y `vite build --configLoader native` completados. Vite observado **7.3.8**, 28 módulos transformados. Bundle entregado:

- `dist/index.html`
- `dist/assets/index-DVJlZ_Ir.css`
- `dist/assets/index-CYvK4b1B.js`

Node usado durante ejecución: **v24.12.0**. Su aviso experimental sobre `node:sqlite` se conserva en logs y no se interpreta como fallo de una prueba.

Los hashes congelados del código y bundle están en `manifest_entorno.json`; la comparación final en `manifest_cierre.json`. No se cambió el aplicativo durante la campaña.
