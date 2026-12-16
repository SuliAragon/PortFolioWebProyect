# Crecer Lab — *Crecer se puede ver.*

Sitio de una sola página (one-page) en español sobre crecimiento y desarrollo personal. Un mapa vivo de hábitos, emociones y propósito con animaciones ligadas al scroll, escenas 3D y piezas interactivas reales.

## Cómo abrirlo

No necesita instalación, build ni conexión a internet:

1. Abre `index.html` con doble clic en cualquier navegador moderno (Chrome, Edge, Safari o Firefox).
2. Opcional: si prefieres servirlo por HTTP, ejecuta en esta carpeta `python3 -m http.server 8000` y entra en `http://localhost:8000`.

Todos los recursos (fuentes, Three.js, estilos y scripts) son locales, así que funciona igual desde `file://` que desde un servidor.

## Qué incluye

| Sección | Qué se puede hacer |
| --- | --- |
| **Inicio** | Escultura WebGL en Three.js: columnas de azulejos en espiral, hilo naranja, esfera luminosa y enjambre de cubos. Reacciona al puntero, gira con el scroll y responde al clic. |
| **Manifiesto** | Texto que se revela palabra a palabra al hacer scroll, con hilo vertical de progreso. |
| **Tu mapa** | Rueda de las 8 dimensiones de la vida. Haz clic en un nodo (o usa flechas ← →, Inicio/Fin) para cambiar la dimensión: se actualizan radar, anillo, ficha, índice y puntuación. |
| **El método** | Cuatro fases (Espejo, Brújula, Ritual, Órbita) con escena sticky: órbita animada, satélites, arco de progreso y pestañas sincronizadas con el scroll o con clic/teclado. |
| **El sistema** | Dashboard que se ensambla desde una pila axonométrica explosiva al hacer scroll. Cuando está ensamblado se activa: marca o desmarca los rituales de hoy y cambian contador, porcentaje, anillo, barras, mensaje y aviso. |
| **Tu primer ritual** | Constructor en 2 pasos: eliges un foco (4 opciones) y un momento del día (3 opciones) y obtiene un plan de 7 días con 3 pasos, barra de progreso y opción de guardarlo en el mapa (`localStorage`). |
| **La ciencia** | Cuatro evidencias en acordeón (una abierta cada vez) con visualizaciones generadas por código: 365 celdas, 66 ticks, 47 puntos de mente divagando y matriz de intención. |
| **Historias** | Carrusel con cuatro testimonios: flechas, barras de progreso, autoplay de 8 s (se pausa al pasar el ratón o enfocar), swipe táctil y flechas del teclado. |
| **Preguntas** | Acordeón de FAQ con una sola respuesta abierta a la vez. |
| **Empieza hoy** | Formulario de beta privada con validación de email, estado de éxito y confeti. El envío se guarda en `localStorage` (no hay backend). |
| **Footer** | Reloj en vivo de Madrid, volver arriba, y diálogos de Privacidad, Términos y Cookies. |

Extras: preloader con progreso, navegación que cambia de tema (claro / oscuro / naranja / salvia) según la sección, barra de progreso de lectura, menú móvil a pantalla completa con foco atrapado y cierre con `Esc`, botones magnéticos, marquesina y enlaces de salto.

## Estructura

```
crecimiento/
├── index.html                 # Toda la página (secciones, SVG y diálogos)
├── css/
│   ├── base.css               # Tokens, reset, nav, preloader, footer, utilidades
│   ├── hero.css               # Hero 3D y manifiesto
│   ├── map-method.css         # Tu mapa y El método
│   ├── system.css             # El sistema y el constructor de rituales
│   └── science.css            # Ciencia, historias, FAQ, CTA y responsive
├── js/
│   ├── core.js                # Motor de scroll, nav, FAQ, CTA, legal, menú
│   ├── experiences.js         # Mapa, método, sistema, builder, ciencia, historias
│   └── hero3d.js              # Escena WebGL del hero
└── assets/
    ├── favicon.svg
    ├── js/three.min.js        # Three.js r128 (UMD, MIT)
    └── fonts/                 # Manrope, Instrument Serif y JetBrains Mono (OFL)
```

## Detalles técnicos

- **Sin dependencias externas ni build**: HTML, CSS y JavaScript clásicos; scripts cargados con `defer`. No hay módulos ES, CDN ni peticiones a terceros.
- **Animaciones**: motor propio de scroll con `requestAnimationFrame`, secciones sticky, `IntersectionObserver` para reveals y animaciones con CSS. El scroll nativo manda: la página nunca secuestra la rueda.
- **Rendimiento**: el canvas 3D se pausa cuando sale de pantalla; los listeners de scroll se agrupan por frame.
- **Accesibilidad**: HTML semántico, estados `aria-*`, navegación completa por teclado en nodos, pestañas, acordeones y carrusel, foco visible, enlace "saltar al contenido" y soporte de `prefers-reduced-motion` (desactiva el preloader, las transiciones y la animación 3D).
- **Sin WebGL**: si el navegador no puede crear el contexto, el hero muestra un fallback en CSS.
- **Responsive**: probado de 320 px a 1920 px de ancho, con layout propio para móvil en todas las secciones.

## Créditos y licencias

- **Three.js r128** — © Three.js Authors, licencia MIT (incluida en la cabecera de `assets/js/three.min.js`).
- **Manrope**, **Instrument Serif** y **JetBrains Mono** — SIL Open Font License 1.1. Consulta `assets/fonts/LICENSE.txt`.
- Diseño, textos, código y escena 3D: proyecto **Crecer Lab** (2026). El correo `hola@crecerlab.com` y el formulario de beta son demostrativos.
