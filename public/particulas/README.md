# Kanto Particle Dex · Polvo de Pokémon

Una Pokédex editorial e interactiva de los **151 Pokémon originales de Kanto**, dibujados con miles de partículas en tiempo real (Three.js + WebGL), con descripciones en español, datos en vivo de **PokéAPI**, búsqueda instantánea, fichas estilo *Nothing* y un finale donde la materia se desintegra en polvo de estrellas.

Inspirada en la composición papel-y-tinta de [ennisz.com](https://ennisz.com/) y en el lenguaje visual de Nothing (punto rojo, tipografía dot-matrix, cristal, LEDs).

## Cómo abrirla

Haz **doble clic en `index.html`**. No hace falta servidor, build ni conexión a internet: todos los recursos (fuentes, datos, nubes de partículas y Three.js) están incluidos y los scripts son clásicos, compatibles con `file://`.

Con conexión, la web consulta PokéAPI en vivo; sin conexión, funciona igual con la instantánea local y lo indica en pantalla.

## Las 4 secciones

1. **01 · Inicio** — El glifo de partículas «151» da paso a Pikachu, Charizard, Gengar, Mewtwo y Mew. Pulsa las partículas para dispersarlas (el ciclo se reinicia para que disfrutes del efecto) o pausa/reanuda el cambio automático con el botón del indicador «VISTA».
2. **02 · Pokédex de partículas** — El Pokémon elegido se dibuja con hasta 6.800 partículas y la ficha Nothing (a la derecha en escritorio, debajo en móvil) muestra tipos, descripción, la edición de la que procede el texto (`TEXTO POKÉDEX · LEYENDAS: Z-A`), medidas, hábitat, estadísticas base, grito original y la fuente del dato (`POKÉAPI · EN VIVO` o modo local). En pantallas táctiles, desliza horizontalmente sobre el dibujo para cambiar de Pokémon. Si eliges a **MissingNo.** (búscalo, pulsa «¿Falta alguno? Casi.» en la colección o abre `?p=missingno`), la Pokédex se corrompe: ficha roja con estática, tipos «Tipo Ave» y «Glitch», estadísticas `255/0`, descripción con caracteres basura, nube de píxeles corrupta y un grito chirriante sintetizado.
3. **03 · La colección** — Los 151 en fichas de partículas (800 puntos cada una) con filtro por tipo, contador, animaciones al pasar el ratón y un huevo de pascua: busca `missingno` o pulsa «¿Falta alguno? Casi.», que añade la ficha `000` (visible incluso con filtros activos, porque se cuela) y abre directamente su ficha corrupta en la Pokédex. Al posar el puntero sobre una ficha (o al enfocarla) se precargan sus datos en vivo para que al abrirla aparezca al instante.
4. **04 · Origen (finale)** — Mew y Mewtwo flotan como polvo de estrellas. **Mantén pulsado** el botón (o toca las partículas, o pulsa `Espacio`/`Enter` con el botón enfocado) para desintegrarlos; al soltar se recomponen.

## Enlaces para compartir

- `index.html?p=25` abre directamente la Pokédex en Pikachu; también acepta el nombre (`?p=charizard`, `?p=pikachu`), `?p=missingno` o enlaces con hash (`#p=94`, `#pokemon/151`, `#missingno`).
- La URL se actualiza sola (`?p=26#pokedex`) al elegir especie y se conserva al navegar entre secciones, así que puedes copiarla y compartirla.
- Sin enlace, la web recuerda en `localStorage` la última especie que viste y la muestra al entrar en la Pokédex (el enlace compartido tiene prioridad).

## Búsqueda y atajos

- `/` o `Ctrl`/`⌘` + `K`: abrir la búsqueda.
- Busca por nombre (español o inglés), número (`025`, `#25`, `nº 25`), tipo (`fuego`, `eléctrico` o `electrico`), hábitat, categoría o texto de la Pokédex. Varias palabras se combinan entre sí (`tipo fantasma`, `inicial fuego`).
- **Etiquetas**: `legendario`, `mitico`, `pseudo-legendario`, `inicial`, `starter`, `fosil`, `prehistorico`, `ave-legendaria`, `eeveelucion`, `mascota`… sin importar acentos ni mayúsculas. Los resultados muestran la etiqueta que coincide.
- **MissingNo. a prueba de erratas**: además de `missingno`, la búsqueda reconoce `missigno`, `misingno`, `missinno`, `missing`, `miss`, `missing no`, `???`, `000`, `#000`, `nº 000`, `glitch` o `corrupto` (y `?p=missigno`, `?p=glitch`, `?p=000` como enlace).
- `↑` `↓` navegar · `Enter` abrir · `Esc` cerrar · botón `×` limpiar. El resultado activo (también al pasar el ratón) se precarga en segundo plano.
- En la Pokédex: `←` `→` cambian de Pokémon, `R` elige uno al azar y, en táctil, un deslizamiento horizontal sobre el dibujo también cambia de especie.
- En la colección: al entrar con `Tab` solo hay **una ficha tabulable** (tabindex itinerante) y `←` `→` `↑` `↓` `Inicio` `Fin` recorren las fichas visibles según el filtro activo; `Enter`/`Espacio` la abre en la Pokédex y el foco pasa al escenario para seguir con las flechas. `Tab` sale de la cuadrícula hacia «Casi.».
- En móvil, la hoja de búsqueda atrapa el foco (`Tab`/`Shift+Tab` entre el campo y el botón de borrar) y al cerrarla el foco vuelve al botón de búsqueda.
- Abajo a la izquierda: interruptor de modo claro/oscuro (se recuerda entre visitas).

## PokéAPI en vivo

- `GET /api/v2/pokemon/{id}` y `/pokemon-species/{id}` al seleccionar una especie (o antes, en segundo plano, al posar el puntero sobre una ficha o un resultado de búsqueda): nombre localizado, categoría, última descripción en español, tipos, estadísticas, medidas, hábitat y grito. La precarga y la selección comparten la misma petición: nunca se lanza dos veces la misma consulta. Los millares de los textos españoles heredados de PokéAPI se normalizan a formato español (`1.400 m`, `10.000 V`).
- El arte oficial (`raw.githubusercontent.com/PokeAPI/sprites`) se muestrea en el navegador para refinar la nube de partículas; los gritos (`.ogg`) se reproducen desde el botón «Oír grito».
- La píldora de la cabecera refleja el estado real: `POKÉAPI · EN VIVO`, `POKÉAPI · …` o `SIN CONEXIÓN · LOCAL`.

## Estructura

```
index.html                 Marcado semántico en español (todo el contenido de las 4 secciones)
css/
  styles.css               Importa los módulos
  base.css                 Tokens, papel/tinta, cabecera, búsqueda, navegación, dock, modo oscuro
  hero-dex.css             Inicio, Pokédex y ficha Nothing
  collection.css           Colección, filtros, fichas y estilos de MissingNo.
  finale.css               Finale oscuro, HUD, panel, botón de desintegración
  responsive.css           Adaptación a tablet y móvil, movimiento reducido
  fonts.css                Instrument Sans, DM Mono y Doto incrustadas en base64
js/
  config.js                Tipos, hábitats, etiquetas de búsqueda y utilidades (scramble, RNG, etc.)
  particles.js             Motor Three.js (Points + shader), física de resortes, morfismos, polvo y estrellas
  thumbs.js                Miniaturas 2D de partículas con carga diferida
  api.js                   Cliente PokéAPI (normalización, tiempos de espera, estado)
  app.js                   Estado, ficha, búsqueda, colección, finale, escena y arranque
data/
  pokemon-data.js          Instantánea de los 151 (respaldo offline y respuesta inmediata)
  particle-clouds.js       Nubes de partículas precalculadas de las miniaturas
vendor/three.min.js        Three.js r149 (UMD)
assets/fonts/              Fuentes originales (origen de css/fonts.css)
tools/build_assets.py      Generador de datos, nubes, fuentes y vendor desde PokéAPI
```

## Detalles técnicos

- Un único canvas WebGL fijo comparte escena entre Inicio, Pokédex y Origen; la Colección es una sección opaca por encima. El motor mide el «stage» de cada sección y sigue su posición aunque se redimensione la ventana.
- Si WebGL no está disponible, la web activa un respaldo con las ilustraciones oficiales y mantiene toda la interacción.
- Respeta `prefers-reduced-motion` (sin ciclo automático en el héroe ni animaciones) y usa etiquetas ARIA, foco visible y navegación completa por teclado.
- El finale siempre es oscuro; el resto del sitio comienza siempre en oscuro y permite cambiar de tema hasta la próxima recarga.

## Regenerar los recursos (opcional)

```bash
python3 tools/build_assets.py
```

Requiere Python 3, Pillow y conexión a internet. Descarga los datos y sprites de PokéAPI, calcula las nubes de partículas y vuelve a escribir `data/`, `css/fonts.css` y `vendor/three.min.js`.

## Créditos

- Datos, gritos e ilustraciones: [PokéAPI](https://pokeapi.co/) · Pokémon © Nintendo / Game Freak / Creatures Inc.
- Tipografías: Instrument Sans, DM Mono y Doto (Google Fonts, SIL Open Font License).
- Motor 3D: [Three.js](https://threejs.org/) r149 (MIT).
