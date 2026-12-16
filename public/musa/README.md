# MUSA — Luz de tarde

**Demo web de moda femenina · Edición 02 · Otoño / Invierno 2026**
Barcelona · HTML, CSS y JavaScript puros, sin frameworks, sin dependencias y sin paso de compilación.

> Proyecto de demostración para cliente. La marca, los textos, los precios, las opiniones, la dirección y los datos de contacto son ficticios. **No se procesan pagos ni se envían pedidos reales.**

---

## Cómo abrirla

La web funciona íntegramente en local y no necesita conexión a internet.

**Opción 1 — doble clic (file://)**
Abre `index.html` en cualquier navegador moderno (Chrome, Safari, Firefox, Edge). Todos los recursos (CSS, JS, fuentes incrustadas en base64, imágenes WebP y favicon SVG) son locales y rutas relativas.

**Opción 2 — servidor local**

```bash
cd MUSA
python3 -m http.server 8080
# Abre http://localhost:8080
```

Recomendado si quieres probar el comportamiento con `localStorage` aislado por origen.

---

## Funcionalidades

### Escaparate y marca
- **Hero editorial** con campaña «Luz de tarde», sello de edición, CTAs y collage de imágenes con parallax suave y sello circular animado.
- **Barra de anuncios rotativa** (envío gratis desde 120 €, nueva colección, recogida en el atelier) con controles anterior/siguiente accesibles y pausa al detectar `prefers-reduced-motion`.
- **Cabecera sticky** con transparencia inicial, estado compacto al hacer scroll, scrollspy en la navegación y menú móvil a pantalla completa.
- **Colección**: 12 piezas reales de la edición (abrigos, vestidos, punto, sastrería, accesorios) con filtros por categoría, contador dinámico, orden por destacados / precio / nombre / novedades y añadido rápido a la bolsa con talla sugerida.
- **Lookbook «Un día entero, tres maneras de vestirlo»**: mañana, tarde y cena, con «Añadir el look completo» (añade varias piezas de una vez).
- **Manifiesto** «Menos prendas. Mejores historias.», **atelier** (patronaje propio, series cortas, tejidos trazables) con bloque de visita y cita previa, **cuidados** con acordeón por material (lana virgen, seda lavada, lino europeo, piel vegetal), **opiniones**, **diario** (artículos completos), **galería** editorial con acceso directo a la ficha de cada pieza y **newsletter** con consentimiento y validación.
- **Buscador global** (`⌘K` / `Ctrl+K` o icono de lupa): búsqueda insensible a acentos y mayúsculas sobre nombres, categorías, materiales y descripciones, términos sugeridos y estado vacío con acceso a toda la colección.
- **Favoritos**: corazón en tarjetas y ficha, panel lateral de favoritos, persistencia local y vaciado con un clic.
- **Bolsa lateral**: cantidades, cambio de talla, eliminación, código promocional `MUSA10` (−10 %), barra de progreso hacia el envío gratis, mensajes de umbral y estado vacío.
- **Ficha de producto** en diálogo modal: galería con miniaturas, selección de talla (con aviso visual si falta), favorito, acordeón de detalles/composición/cuidados y añadido a la bolsa.
- **Guía de tallas** en diálogo: recomendador por contorno de pecho (sugiere la talla y destaca la columna correspondiente), tabla en cm y pulgadas, equivalencias ES/EU/UK/US y notas por prenda.
- **Artículos del diario** y **páginas legales** (aviso legal, privacidad, cookies, condiciones de compra, envíos y devoluciones) en diálogos de lectura.
- **Checkout demo en 3 pasos**: datos de entrega con validación en español (email, teléfono, CP español por provincia, país), método de envío (estándar 4,95 € / express 7,95 € / recogida en atelier gratis), pago con validación de tarjeta (algoritmo de Luhn, caducidad, CVC), resumen de pedido y confirmación con número `MUSA-XXXXX`.
- **Rellenado automático de demo** en entrega y pago, más una tarjeta de prueba (`4242 4242 4242 4242`).
- **Toasts** informativos con `aria-live`, enlace «Volver arriba», animaciones de aparición al hacer scroll, transiciones y foco visible.

### Detalles de la demo
- **Código promocional:** `MUSA10` → −10 % sobre el subtotal.
- **Envío estándar:** gratis desde 120 € (calculado tras aplicar descuentos); si no, 4,95 €.
- **Envío express:** 7,95 €. **Recogida en atelier:** 0 €.
- **Tarjeta de prueba:** `4242 4242 4242 4242`, cualquier fecha futura (`MM/AA`) y CVC de 3–4 dígitos. Los botones «Rellenar con datos de prueba» completan los formularios.
- **Persistencia:** la bolsa, los favoritos, el código promocional y la suscripción a la newsletter se guardan en `localStorage` (`musa:cart:v1`, `musa:wish:v1`, `musa:promo:v1`, `musa:news:v1`). Para reiniciar la demo, borra los datos del sitio o ejecuta `localStorage.clear()` en la consola.
- **Sin cargos:** no hay pasarela de pago; el pedido se genera en el navegador.

---

## Estructura de archivos

```text
MUSA/
├── index.html              Página única (HTML semántico, sprite SVG inline, diálogos y plantillas)
├── styles.css              Estilos completos (responsive, temas de movimiento reducido)
├── app.js                  Lógica de la aplicación (IIFE, sin dependencias)
├── favicon.svg             Favicon de marca
├── README.md               Este archivo
└── assets/
    ├── fonts/
    │   └── fonts.css       Bodoni Moda (variable 500–800) y Manrope (variable 400–800) incrustadas en base64
    └── img/                31 imágenes WebP + og-cover.jpg (1200×630)
```

- **Tipografías:** `Bodoni Moda` (serif editorial) y `Manrope` (sans UI), incrustadas en `assets/fonts/fonts.css` para que la web funcione sin red y sin parpadeo de fuentes. Ambas son de código abierto bajo SIL Open Font License.
- **Iconos:** sprite SVG inline (`<symbol>` + `<use>`), sin librerías externas.
- **Imágenes:** todas locales, en `assets/img/`, sin ninguna referencia a la web de origen ni a rutas `../img/`.

---

## Imágenes: origen y créditos

Las fotografías son **stock libre de Pexels** (no generadas por IA). Se descargaron, recortaron y convirtieron a WebP con PIL para adaptarlas a la campaña; `og-cover.jpg` es una composición propia a partir de esos recursos procesados. Se usan bajo la [licencia de Pexels](https://www.pexels.com/license/), que permite uso gratuito comercial y no comercial sin atribución obligatoria; esta sección deja constancia de las autorías por transparencia.

Enlace de cada foto: `https://www.pexels.com/photo/<ID>/`

| Archivo | ID Pexels | Autoría (usuario de Pexels) |
| --- | --- | --- |
| `hero-main.webp` | 16115837 | lokmansevim |
| `hero-detail.webp` | 6996083 | alena-shekhovtcova |
| `product-abrigo.webp` | 16115795 | lokmansevim |
| `product-gabardina.webp` | 19243461 | felix-young-449360607 |
| `product-vestido.webp` | 8802366 | vikkirillova |
| `product-punto.webp` | 5384279 | maryiaplashchynskaya |
| `product-camisa.webp` | 5263317 | cottonbro |
| `product-blazer.webp` | 7578401 | john-diez |
| `product-pantalon.webp` | 10324419 | gustavo |
| `product-falda.webp` | 13556229 | 1166197 |
| `product-bolso.webp` | 27174573 | jose-martin-segura-benites-1422456152 |
| `product-panuelo.webp` | 27408060 | marlonretratos |
| `product-aros.webp` | 20033873 | asma-jn-ugc-931649165 |
| `product-solana.webp` | 9942927 | olcayertem06 |
| `look-01.webp` | 8368082 | vlada-karpovich |
| `look-02.webp` | 10057600 | cottonbro |
| `look-03.webp` | 9942927 | olcayertem06 |
| `manifesto.webp` | 16354646 | wesleydavi |
| `gallery-01.webp` | 19112765 | berlinerlights |
| `gallery-02.webp` | 7222859 | mart-production |
| `gallery-03.webp` | 10059061 | cottonbro |
| `gallery-04.webp` | 19501550 | gulsahaydgn |
| `gallery-05.webp` | 10268857 | alikarimibn |
| `gallery-06.webp` | 31240957 | sara-kazemi-2148049458 |
| `atelier-main.webp` | 41067767 | alexgreen |
| `atelier-hands.webp` | 2974113 | chuck |
| `atelier-form.webp` | 6764914 | tima-miroshnichenko |
| `texture-silk.webp` | 15955940 | eugenia-remark-5767088 |
| `journal-01.webp` | 10059068 | cottonbro |
| `journal-02.webp` | 5789010 | pavel-danilyuk |
| `journal-03.webp` | 11456370 | createdstories |

`og-cover.jpg` (1200×630) es una composición propia para redes sociales a partir de los recursos anteriores.

---

## Accesibilidad y calidad

- HTML semántico con un único `h1`, jerarquía de encabezados coherente y `lang="es"`.
- Enlace «Saltar al contenido principal».
- Diálogos nativos `<dialog>` con cierre por `Escape` y botones de cierre etiquetados; la ficha de producto, la guía de tallas, los artículos y las legales atrapan el foco y lo devuelven al elemento que los abrió.
- Capas (bolsa, favoritos, buscador, menú móvil) con `inert` en el contenido de fondo, bloqueo de scroll y gestión de foco.
- Controles con `aria-label`, `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-live` en toasts y mensajes de error asociados con `aria-describedby`.
- Foco visible en todos los controles, `:focus-visible` en tarjetas y botones superpuestos siempre visibles en dispositivos táctiles (`hover: none`).
- Respeto a `prefers-reduced-motion`: se desactivan parallax, reveals, transiciones largas y la rotación automática de anuncios.
- Responsive verificado a 360, 390, 768, 1440 y ≥1600 px: sin scroll horizontal; en móvil la ficha de producto apila galería y miniaturas, la guía de tallas cabe sin scroll lateral, el resumen del pedido en checkout se pliega tras «Ver detalle» y los toasts no tapan la bolsa ni el CTA.

---

## Notas de personalización

- **Colores y tipografías:** variables CSS en `:root` al inicio de `styles.css` (`--ink`, `--wine`, `--camel`, `--sand`, `--paper`, `--gold`, `--olive`, etc.).
- **Campaña y edición:** textos en `index.html` (hero, barra de anuncios, manifiesto) y variables de edición en el JS.
- **Catálogo, precios y copias de producto:** datos en `app.js` (`PRODUCTS`, `LOOKS`, `DIARY`, `ARTICLES`, `LEGAL`), fáciles de sustituir por un backend o CMS en una fase real.
- **Checkout:** constantes `FREE_SHIPPING`, `SHIPPING_STANDARD`, `SHIPPING_EXPRESS`, `PROMO_CODE` y `PROMO_RATE` en `app.js`.

---

## Créditos

Diseño y desarrollo: pieza de demostración para MUSA.
Fotografía: autores de Pexels listados arriba (stock libre, no generado).
Tipografías: Bodoni Moda y Manrope (SIL Open Font License), incrustadas en base64.

© 2026 MUSA — Proyecto de demostración. Todos los datos comerciales son ficticios.
