# Jesús Aragón · Portfolio

Índice y 30 webs ficticias escritas en HTML, CSS y JavaScript. No requieren dependencias en el navegador. Las imágenes y las fuentes se sirven en local.

## Uso

Con Node.js 24, ejecuta `node server.mjs` y abre http://127.0.0.1:4321/ . Para cambiar de puerto usa `PORT=8080 node server.mjs`.

- `node build.mjs` genera el sitio en `dist/`. Vuelve a ejecutarlo después de editar los archivos y recarga el navegador.
- `node --test tests.mjs` comprueba el catálogo, las rutas, los scripts y la estructura de las páginas generadas.
- El flujo de GitHub Pages publica `dist/` cuando se actualiza la rama main y Pages está configurado con GitHub Actions.

## Edición

MUSA se copia íntegramente desde `public/musa/`. Su entrada en el catálogo lleva `static: true` para conservar los archivos originales.

Cada uno de los demás negocios vive en su propio módulo dentro de `pages/`. Por ejemplo, `pages/forma.mjs` contiene el marcado, los estilos y el código del configurador de estanterías. La función `init` se ejecuta en el navegador y puede usar los controles de `public/business.js`. Los generadores de elementos básicos viven en `pages/ui.mjs` y sus estilos en `public/base.css`.

Cada archivo de `chapters/` completa el negocio del mismo nombre. `before` identifica dónde insertar el contenido de `middle` y `end` cierra la página. Si cambia el marcado en `pages/`, revisa también ese punto de inserción. El módulo incluye los estilos específicos en `css` y el comportamiento en `enhance`. La función `finish` define qué ocurre al completar una acción en cada negocio. Los ajustes generales de imágenes y campos viven en `public/chapters.css`.

El índice usa `catalog.mjs` para nombres, sectores y colores. Las miniaturas en `public/previews/` son capturas de escritorio a 1240 × 800. Reemplaza la captura del negocio cuando cambie su diseño. Los filtros y la vista de lista se gestionan en `public/index.js`.

Las descargas y las simulaciones son locales. No hay cuentas, pasarela de pago, disponibilidad en tiempo real ni reservas efectivas. Los contactos .example son ficticios. El enlace Hablemos utiliza el correo del portfolio original.

## Recursos

Fotografías del repositorio original y de [Unsplash](https://unsplash.com/license). Identificadores en [fotos.txt](fotos.txt). Tipografías Barlow Condensed, DM Sans, Fraunces y Space Grotesk de Google Fonts con licencias en `public/fonts/`.
