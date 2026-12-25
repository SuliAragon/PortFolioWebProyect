# Jesús Aragón · Portfolio

Índice y 31 webs escritas en HTML, CSS y JavaScript. Tayra, Crecer Lab y Partículas incluyen Three.js en local. Las imágenes y las fuentes se sirven en local.

## Uso

Con Node.js 24, ejecuta `node server.mjs` y abre http://127.0.0.1:4321/ . Para cambiar de puerto usa `PORT=8080 node server.mjs`.

- `node build.mjs` genera el sitio en `dist/`. Vuelve a ejecutarlo después de editar los archivos y recarga el navegador.
- `node --test tests.mjs` comprueba el catálogo, las rutas, los scripts y la estructura de las páginas generadas.
- El flujo de GitHub Pages publica `dist/` cuando se actualiza la rama main y Pages está configurado con GitHub Actions.

## Edición

MUSA, Crecimiento y Partículas se copian desde `public/musa/`, `public/crecimiento/` y `public/particulas/`. Cada entrada del catálogo lleva `static: true` para conservar los archivos originales.

Cada uno de los demás negocios vive en su propio módulo dentro de `pages/`. La función `init` se ejecuta en el navegador y puede usar los controles de `public/business.js`. Los generadores de elementos básicos viven en `pages/ui.mjs` y sus estilos en `public/base.css`.

Cada archivo de `chapters/` completa el negocio del mismo nombre. `before` identifica dónde insertar el contenido de `middle` y `end` cierra la página. Si cambia el marcado en `pages/`, revisa también ese punto de inserción. El módulo incluye los estilos específicos en `css` y el comportamiento en `enhance`. La función `finish` define qué ocurre al completar una acción en cada negocio. Los ajustes generales de imágenes y campos viven en `public/chapters.css`.

El índice usa `catalog.mjs` para nombres, sectores y colores. Las miniaturas en `public/previews/` son capturas de escritorio a 1240 × 800. Reemplaza la captura del negocio cuando cambie su diseño. Los filtros y la vista de lista se gestionan en `public/index.js`.

Las descargas y las simulaciones son locales. No hay cuentas, pasarela de pago, disponibilidad en tiempo real ni reservas efectivas. Los contactos .example son ficticios. El enlace Hablemos utiliza el correo del portfolio original.

## Recursos

Fotografías del repositorio original y de [Unsplash](https://unsplash.com/license). Identificadores en [fotos.txt](fotos.txt). Tipografías Barlow Condensed, DM Sans, Fraunces y Space Grotesk de Google Fonts con licencias en `public/fonts/`.

## Relojes de Minuto

Los renders WebP de `public/relojes/` ya están incluidos. Para regenerarlos, ejecuta `blender -b -P tools/minuto.py` desde la raíz con Blender 4.5. La cámara frontal abarca 64 mm de ancho, con la esfera centrada. Las dos últimas cifras de cada imagen frontal identifican la caja y el color. El cuero conserva el nombre sin prefijo. El metal lleva el prefijo `1-` y la silicona, `2-`. Para regenerar los renders de estos dos materiales, ejecuta `blender -b -P tools/minuto.py -- --band 1` y repite con `--band 2`. La serigrafía, el acabado de la esfera y las agujas se dibujan en SVG en `pages/minuto.mjs`.

El visor de Minuto reutiliza la copia local de Three.js que el generador sirve desde `relojes/three.min.js`. Para actualizar las mallas, ejecuta `blender -b -P tools/minuto.py -- --visor`. Añade `--band 1` o `--band 2` después de `--visor` para regenerar las mallas independientes de metal o silicona. El exportador agrupa los triángulos por material y curva las correas. El navegador añade la tapa grabada, las agujas y la serigrafía. Abre `/minuto/#360` para entrar directamente en la vista 3D.

Los acabados de caja y corona se eligen por separado. Para regenerar las capas de metal, los detalles laterales y las máscaras de la corona, ejecuta `blender -b -P tools/minuto.py -- --finishes`. La plata usa el render original. Los índices 1, 2 y 3 corresponden a oro, oro rosa y negro.
