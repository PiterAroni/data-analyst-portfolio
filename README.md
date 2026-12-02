# Data Analyst Portfolio — Pedro Aroni

Sitio personal bilingüe ES/EN, responsive, modo claro/oscuro y dos casos de estudio.

## Requisitos
- Node.js 20.9+ (recomendado Node.js 22)
- npm

## Ejecución local
```bash
npm install
npm run dev
```
Abrir http://localhost:3000/es/ o http://localhost:3000/en/.

## Generar versión estática
```bash
npm run build
```
El sitio está configurado con `output: "export"`; la carpeta `out/` queda lista para hosting estático (Cloudflare Pages, GitHub Pages con basePath, etc.). Revisa el modo de despliegue antes de usar Vercel y sus condiciones de licencia/uso.

## Qué incluye
- Landing con navegación lateral para escritorio y menú móvil.
- Paleta azul, sin degradados decorativos de esquina ni franja inferior de contadores.
- Modo claro y oscuro con preferencia guardada en el navegador.
- Contenido ES/EN en páginas de inicio y proyecto.
- Dos casos de estudio independientes de Helpdesk y Retail (en ese orden).
- Aviso explícito: Helpdesk usa únicamente datos sintéticos.
- Previsualizaciones ilustrativas propias (NO representan dashboards reales).

## Antes de publicar
1. En `lib/content.ts`, completar `links.github`, `links.linkedin`, `links.email` con información verificada.
2. Reemplazar las gráficas ilustrativas por capturas reales, comprobando que sean publicables.
3. Sustituir textos de resultados preliminares con hallazgos corroborados en los README de ambos proyectos.
4. Los CV aprobados están en `public/cv/CV_Pedro_Aroni_ES.pdf` y `public/cv/CV_Pedro_Aroni_EN.pdf`. Inicio y Contacto descargan el documento del idioma activo mediante `lib/professional.ts`.
5. Configurar repositorios y URL públicas de Power BI en cada objeto de `projects` (solo tras revisar licencias y privacidad). Nunca exponer datos originales del trabajo o secretos.
6. Fotografía definitiva optimizada en `public/images/pedro-aroni.webp`, conservando el encuadre original.
7. Comprobar ambos idiomas, contraste, teclado, enlaces, responsive, SEO y rendimiento antes de desplegar.

## Diseño adaptable
La composición usa todo el ancho disponible en escritorios: la barra lateral mantiene una anchura estable y el contenido se adapta al viewport. En tablets y móviles se muestra navegación colapsable y las tarjetas se apilan cuando corresponde.

## Nota sobre validación
El código se generó como proyecto base; en este entorno no fue posible instalar dependencias de npm para ejecutar un build. Ejecutar `npm install && npm run build` y corregir cualquier incompatibilidad resultante antes de publicar.

## Caso de estudio de Helpdesk (integrado)

La página `/{es|en}/projects/it-support-helpdesk-analytics/` incluye:

- Captura real del dashboard sintético, con ampliación al hacer clic.
- Evidencia de Power Query, modelo estrella y medida DAX, con galería ampliable.
- Contexto, metodología, métricas, hallazgos, recomendaciones y nota de transparencia.
- Un espacio reservado para insertar **el dashboard original de Power BI** cuando esté disponible un enlace público autorizado.

Las imágenes se encuentran en `public/images/helpdesk/`. **No se ha publicado un informe interactivo ni se ha creado un iframe ficticio.**

Para probar localmente: `npm install` y `npm run dev`; abrir `http://localhost:3000/es/projects/it-support-helpdesk-analytics/`.

## Página Retail Sales Analytics (integración noviembre 2026)

La ruta `/es/projects/retail-sales-analytics/` (y equivalente `/en/`) incluye el dashboard final, modelo dimensional, consulta y resultados de PostgreSQL, texto SQL desplegable y una sección para el futuro informe interactivo de Power BI. Las imágenes se encuentran en `public/images/retail/`.

La fuente de partida de este ZIP es el último archivo de proyecto compartido en la conversación (versión Helpdesk integrado). Si se han editado archivos en Codex después de descargar esa versión, compara los cambios antes de sustituir tu carpeta actual.

Para probar en Windows: `npm install`, `npm run build` y `npm run dev`. La compilación no pudo ejecutarse aquí porque las dependencias de npm no estaban instaladas ni disponibles en caché.
