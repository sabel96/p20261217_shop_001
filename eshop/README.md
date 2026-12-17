# Edy Vidal · Plantilla Astro

Frontend estático en castellano, preparado para trabajar en la raíz de un dominio. Probado con Node 24.24 y npm 11.21. Extrae el ZIP y abre PowerShell en la carpeta que contiene package.json.

```powershell
npm ci
npm run dev
```

Abre la dirección local indicada en la consola. Para validar el proyecto y comprobar la versión compilada, detén el servidor con Ctrl+C y ejecuta estos comandos.

```powershell
npm run check
npm run build
npm run preview
```

## Dónde cambiar cada cosa

- src/catalogo.ts contiene el catálogo de prueba, las categorías y el indicador demo. El orden de las piezas es de más reciente a más antigua. Usa slugs únicos, en minúsculas, sin espacios ni acentos y separados con guiones.
- Para añadir una categoría incorpora un objeto a categorias con slug, nombre y descripcion. Asigna el nuevo slug al campo categoria de las piezas. La navegación y las rutas /tienda/[categoria]/ se generan al compilar. Si se amplía mucho el menú, convendrá agrupar las categorías. La portada está dedicada explícitamente a los bolsos y se edita en src/pages/index.astro.
- Cada pieza conserva /pieza/[slug]/ aunque cambie de categoría. Añade dos fotos WebP cuadradas en public/fotos, con nombre SLUG-320.webp y SLUG-620.webp. Usa medidas de 320 y 620 píxeles. La portada tiene recortes horizontal y móvil separados. Sustituye también los textos alternativos.
- src/styles/global.css define variables de color, márgenes y fuentes. Las fuentes se sirven en local. Sus licencias están en licencias.
- src/components/Layout.astro incluye metadatos, menú, pie y diálogo. Grid.astro contiene la cuadrícula. Icon.astro contiene los iconos SVG.
- src/tienda.ts gestiona los filtros, el orden, la cesta y favoritos en localStorage. La cesta admite una unidad de cada pieza. Quitarla o añadirla solo modifica el navegador.
- src/pages/pieza/[slug].astro genera las fichas y los enlaces a otras piezas disponibles. Las reservadas y vendidas permanecen visibles sin botón de cesta. Se puede consultar el catálogo y las fichas sin JavaScript.

## Antes de vender

Edy Vidal y la naturaleza artesanal del negocio proceden del encargo. Los diseños, materiales representados, nombres, fotografías generadas, precios y estados de venta son ejemplos. La tipografía y los colores son propuestas.

La plantilla se entrega con demo activa, noindex, dominio de prueba, sitemap vacío y sin datos estructurados comerciales publicados. El archivo robots.txt permite leer el noindex. No debe emplearse como barrera de privacidad.

Antes de habilitar la indexación sustituye los datos y las imágenes, configura SITE_URL como URL absoluta HTTPS, comprueba los enlaces y adapta las páginas legales, contacto, envíos y devoluciones. Verifica los datos estructurados con información real. Solo entonces cambia demo a false y vuelve a compilar. El sitemap contendrá portada, categorías y fichas. Las fichas generarán Product y BreadcrumbList, con Offer únicamente para piezas disponibles. El modo demo no controla un sistema de cobro.

Para operar una tienda real falta integrar administración, pedidos, pagos y una fuente de inventario actualizada con validación de precios y reserva atómica en servidor. La disponibilidad estática puede quedar desactualizada. Antes de crecer, sustituye la copia de datos del catálogo que se inserta en cada página por consultas limitadas a las piezas seleccionadas.

## Comprobaciones de esta versión

Compilación y chequeo de Astro, portada en Chromium a 320, 390, 768 y 1440 px, revisión automática con axe-core, apertura y cierre de menú por teclado, filtro, orden, favoritos, cesta, eliminación y pieza vendida. Comprueba también con lectores de pantalla, dispositivos reales y mediciones de campo cuando haya un dominio y contenido definitivo.
