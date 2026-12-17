/* ═══════════════════════════════════════════════════════════════
   Kanto Particle Dex · configuración y utilidades compartidas
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var KPD = (window.KPD = window.KPD || {});

  /* Tipos (los 18 oficiales, con nombre en español y color de acento) */
  KPD.TYPES = {
    normal:   { es: 'Normal',    color: '#8f8b83' },
    fighting: { es: 'Lucha',     color: '#c25a3f' },
    flying:   { es: 'Volador',   color: '#7f9cc4' },
    poison:   { es: 'Veneno',    color: '#995bb0' },
    ground:   { es: 'Tierra',    color: '#c49a58' },
    rock:     { es: 'Roca',      color: '#a28e5f' },
    bug:      { es: 'Bicho',     color: '#7e9a3f' },
    ghost:    { es: 'Fantasma',  color: '#5f5a8c' },
    steel:    { es: 'Acero',     color: '#8a95a0' },
    fire:     { es: 'Fuego',     color: '#e2693b' },
    water:    { es: 'Agua',      color: '#4f8fd1' },
    grass:    { es: 'Planta',    color: '#5c9f5f' },
    electric: { es: 'Eléctrico', color: '#d9ab2c' },
    psychic:  { es: 'Psíquico',  color: '#dd5f8d' },
    ice:      { es: 'Hielo',     color: '#5eb3bf' },
    dragon:   { es: 'Dragón',    color: '#6a66c9' },
    dark:     { es: 'Siniestro', color: '#5d544d' },
    fairy:    { es: 'Hada',      color: '#dc86ad' },
    /* Tipos fuera de la Pokédex oficial, solo para MissingNo. */
    bird:     { es: 'Tipo Ave',  color: '#7f9cc4' },
    glitch:   { es: 'Glitch',    color: '#d71920' }
  };

  /* Orden editorial de los filtros de tipo (solo se muestran los presentes) */
  KPD.TYPE_ORDER = [
    'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison',
    'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'steel', 'fairy', 'dark'
  ];

  KPD.HABITATS = {
    cave: 'Cueva',
    forest: 'Bosque',
    grassland: 'Pradera',
    mountain: 'Montaña',
    rare: 'Raro',
    'rough-terrain': 'Terreno agreste',
    sea: 'Mar',
    urban: 'Ciudad',
    'waters-edge': 'Costa',
    unknown: 'Desconocido',
    glitch: 'Corrupto'
  };

  /* Etiquetas de búsqueda que no se deducen del nombre ni del tipo */
  KPD.TAGS = {
    1:   ['inicial', 'iniciales', 'starter'],
    4:   ['inicial', 'iniciales', 'starter'],
    7:   ['inicial', 'iniciales', 'starter'],
    25:  ['inicial', 'iniciales', 'starter', 'mascota'],
    133: ['inicial', 'iniciales', 'starter', 'eeveelucion', 'eeveeluciones'],
    134: ['eeveelucion', 'eeveeluciones'],
    135: ['eeveelucion', 'eeveeluciones'],
    136: ['eeveelucion', 'eeveeluciones'],
    138: ['fosil', 'fosiles', 'prehistorico'],
    139: ['fosil', 'fosiles', 'prehistorico'],
    140: ['fosil', 'fosiles', 'prehistorico'],
    141: ['fosil', 'fosiles', 'prehistorico'],
    142: ['fosil', 'fosiles', 'prehistorico'],
    144: ['legendario', 'legendarios', 'ave-legendaria'],
    145: ['legendario', 'legendarios', 'ave-legendaria'],
    146: ['legendario', 'legendarios', 'ave-legendaria'],
    149: ['pseudo-legendario', 'pseudolegendario', 'pseudo-legendarios'],
    150: ['legendario', 'legendarios'],
    151: ['legendario', 'legendarios', 'mitico', 'miticos']
  };
  KPD.tagsFor = function (id) { return KPD.TAGS[id] || []; };
  /* Cómo se muestra una etiqueta en los resultados de búsqueda */
  KPD.TAG_LABELS = {
    'inicial': 'Inicial', 'iniciales': 'Inicial', 'starter': 'Inicial',
    'mascota': 'Mascota', 'eeveelucion': 'Eeveelución', 'eeveeluciones': 'Eeveelución',
    'fosil': 'Fósil', 'fosiles': 'Fósil', 'prehistorico': 'Prehistórico',
    'legendario': 'Legendario', 'legendarios': 'Legendario', 'ave-legendaria': 'Ave legendaria',
    'pseudo-legendario': 'Pseudo-legendario', 'pseudolegendario': 'Pseudo-legendario', 'pseudo-legendarios': 'Pseudo-legendario',
    'mitico': 'Mítico', 'miticos': 'Mítico'
  };
  KPD.tagLabel = function (t) {
    var k = String(t || '').toLowerCase();
    if (KPD.TAG_LABELS[k]) return KPD.TAG_LABELS[k];
    return k ? k.charAt(0).toUpperCase() + k.slice(1) : '';
  };

  KPD.STAT_LABELS = ['PS', 'Ataque', 'Defensa', 'At. Esp.', 'Def. Esp.', 'Velocidad'];
  KPD.STAT_ORDER = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];

  /* Recorrido del héroe: primero el número 151 y después especies emblemáticas */
  KPD.FEATURED = [25, 6, 94, 150, 151];
  KPD.SECTIONS = ['inicio', 'pokedex', 'coleccion', 'origen'];

  KPD.TOTAL = 151;
  KPD.TOTAL_LABEL = '151';

  /* ───────────── Utilidades ───────────── */
  KPD.pad3 = function (n) {
    var s = String(n);
    while (s.length < 3) s = '0' + s;
    return s;
  };

  KPD.clamp = function (v, a, b) { return v < a ? a : (v > b ? b : v); };
  KPD.lerp = function (a, b, t) { return a + (b - a) * t; };

  /* Normaliza para búsquedas: minúsculas, sin acentos, comillas rectas */
  KPD.norm = function (str) {
    return String(str == null ? '' : str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u2018\u2019\u02bc]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
  };

  KPD.esc = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  KPD.fmtHeight = function (dm) {
    return (Number(dm) / 10).toFixed(1).replace('.', ',') + ' m';
  };
  KPD.fmtWeight = function (hg) {
    return (Number(hg) / 10).toFixed(1).replace('.', ',') + ' kg';
  };
  KPD.typeName = function (t) {
    return (KPD.TYPES[t] && KPD.TYPES[t].es) || t;
  };
  KPD.typeColor = function (t) {
    return (KPD.TYPES[t] && KPD.TYPES[t].color) || '#8f8b83';
  };
  /* Nombres en español de las ediciones de las que procede el texto de la Pokédex */
  KPD.VERSIONS = {
    'legends-za': 'Leyendas: Z-A',
    'legends-arceus': 'Leyendas: Arceus',
    'legends-mega': 'Leyendas: Mega',
    'violet': 'Púrpura',
    'scarlet': 'Escarlata',
    'shining-pearl': 'Perla Reluciente',
    'brilliant-diamond': 'Diamante Brillante',
    'sword': 'Espada',
    'shield': 'Escudo',
    'sun': 'Sol', 'moon': 'Luna', 'ultra-sun': 'Ultrasol', 'ultra-moon': 'Ultraluna',
    'x': 'X', 'y': 'Y', 'omega-ruby': 'Rubí Omega', 'alpha-sapphire': 'Zafiro Alfa',
    'black': 'Negro', 'white': 'Blanco', 'black-2': 'Negro 2', 'white-2': 'Blanco 2',
    'heartgold': 'Oro HeartGold', 'soulsilver': 'Plata SoulSilver',
    'diamond': 'Diamante', 'pearl': 'Perla', 'platinum': 'Platino',
    'ruby': 'Rubí', 'sapphire': 'Zafiro', 'emerald': 'Esmeralda',
    'firered': 'Rojo Fuego', 'leafgreen': 'Verde Hoja',
    'gold': 'Oro', 'silver': 'Plata', 'crystal': 'Cristal',
    'red': 'Rojo', 'blue': 'Azul', 'green': 'Verde', 'yellow': 'Amarillo',
    'glitch': 'Datos corruptos'
  };
  KPD.versionName = function (slug) {
    var s = String(slug || '').toLowerCase();
    if (KPD.VERSIONS[s]) return KPD.VERSIONS[s];
    if (!s) return '';
    return s.replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  };
  KPD.habitatName = function (h) {
    return KPD.HABITATS[h] || KPD.HABITATS.unknown;
  };

  /* PRNG determinista (mulberry32) para nubes y animaciones reproducibles */
  KPD.rng = function (seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  KPD.hash = function (str) {
    var h = 2166136261;
    str = String(str);
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };

  KPD.debounce = function (fn, ms) {
    var t = null;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms);
    };
  };

  KPD.throttleRaf = function (fn) {
    var scheduled = false, lastArgs = null;
    return function () {
      lastArgs = arguments;
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(function () {
        scheduled = false;
        fn.apply(null, lastArgs);
      });
    };
  };

  KPD.reducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  KPD.prefersDark = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  };

  /* Texto "descifrándose": revela caracteres con glifos aleatorios */
  var SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@+';
  KPD.scramble = function (el, text, opts) {
    if (!el) return;
    opts = opts || {};
    var duration = opts.duration == null ? 420 : opts.duration;
    if (el._scrambleRaf) cancelAnimationFrame(el._scrambleRaf);
    if (KPD.reducedMotion() || duration <= 0) {
      el.textContent = text;
      if (opts.done) opts.done();
      return;
    }
    var len = text.length;
    var start = performance.now();
    var seedRnd = KPD.rng((Math.random() * 0xffffffff) >>> 0);
    var frame = 0;
    function tick(now) {
      var t = Math.min(1, (now - start) / duration);
      var out = '';
      var reveal = Math.floor(t * len);
      for (var i = 0; i < len; i++) {
        var ch = text.charAt(i);
        if (i < reveal || ch === ' ' || ch === '\u00a0' || ch === '-' || ch === '.') {
          out += ch;
        } else {
          out += SCRAMBLE_GLYPHS.charAt(Math.floor(seedRnd() * SCRAMBLE_GLYPHS.length));
        }
      }
      el.textContent = out;
      if (t < 1) {
        el._scrambleRaf = requestAnimationFrame(tick);
      } else {
        el._scrambleRaf = null;
        el.textContent = text;
        if (opts.done) opts.done();
      }
      frame++;
    }
    el._scrambleRaf = requestAnimationFrame(tick);
  };

  /* Número de partículas del motor principal según viewport */
  KPD.particleBudget = function () {
    var w = window.innerWidth || 1280;
    if (w >= 1200) return 6800;
    if (w >= 760) return 5200;
    return 3600;
  };

  /* Clave de nube para cada Pokémon */
  KPD.monKey = function (id) { return 'mon-' + id; };
})();
