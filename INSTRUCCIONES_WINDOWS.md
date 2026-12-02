# Cómo probar el portafolio actualizado en Windows

## 1. Descomprimir
Extrae el ZIP en una carpeta nueva, por ejemplo `Documentos\data-analyst-portfolio`. Evita mezclarlo con tu proyecto anterior hasta confirmar que funciona.

## 2. Abrir terminal
En el Explorador de archivos, abre la carpeta `data-analyst-portfolio`, haz clic en la barra de direcciones, escribe `powershell` y pulsa Enter. Asegúrate de que `package.json` está en esa carpeta.

## 3. Iniciar el proyecto
```powershell
npm install
npm run dev
```
Abre la dirección indicada en la terminal, normalmente http://localhost:3000/es/ . Para inglés: http://localhost:3000/en/ .

## 4. Comprobar producción
Detén el servidor de desarrollo con Ctrl+C y ejecuta:
```powershell
npm run build
```
Si termina correctamente, `out/` contendrá la exportación estática lista para el hosting.

## 5. Qué se cambió
- Layout ancho completo en escritorio: se eliminó el límite de 1600 px del sitio y el límite de 1280 px del contenido.
- Sidebar de 238 a 270 px según el ancho de pantalla; contenido ocupa el espacio restante.
- Ajustes a hero, ilustración y tarjetas para aprovechar pantallas grandes.
- Responsive: a 800 px o menos el sidebar se convierte en menú móvil. Tarjetas apiladas en celular.
- Nombre Pedro Aroni en interfaz, pie de página y metadatos.
- Python quitado de tecnologías y metadatos.
- Helpdesk primero, Retail segundo.

## 6. Qué falta
- Los botones de Hero y Contacto descargan el CV aprobado correspondiente al idioma activo: español o inglés.
- Datos de contacto y enlaces públicos pendientes.
- Incorporar capturas auténticas de los dashboards y enriquecer las páginas de los casos de estudio.

**Validación pendiente:** no se pudo instalar npm en el entorno donde se editaron los archivos por restricción de acceso a registry.npmjs.org. Ejecuta `npm install` y `npm run build` en tu equipo para verificar compilación.
