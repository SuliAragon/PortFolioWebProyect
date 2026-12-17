/* ═══════════════════════════════════════════════════════════════
   Kanto Particle Dex · motor de partículas (Three.js)
   · Nubes: arte oficial en vivo (canvas) + respaldo precalculado
   · Física de resortes en CPU: dispersión → reensamblaje orgánico
   · Polvo interestelar, repulsión de puntero y «desintegración»
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var KPD = (window.KPD = window.KPD || {});

  /* ─────────────────────────────────────────────────────────────
     Nubes de puntos
     ───────────────────────────────────────────────────────────── */
  var clouds = (function () {
    var decoded = null;
    var work = null; // canvas reutilizable para muestrear imágenes / texto

    function bytes() {
      if (decoded) return decoded;
      var b64 = window.POKE_CLOUDS_B64 || '';
      var bin = atob(b64);
      var len = bin.length;
      var out = new Uint8Array(len);
      for (var i = 0; i < len; i++) out[i] = bin.charCodeAt(i);
      decoded = out;
      return out;
    }

    function getWork(w, h) {
      if (!work) work = document.createElement('canvas');
      if (w) { work.width = w; work.height = h; }
      return work;
    }

    /* Nube precalculada de una especie (800 puntos, 5 bytes cada uno) */
    function thumbCloud(id, n, seed) {
      var meta = window.POKE_CLOUD_META || { n: 800, bytesPerPoint: 5 };
      var all = bytes();
      var stride = meta.n * meta.bytesPerPoint;
      var base = (KPD.clamp(id, 1, KPD.TOTAL) - 1) * stride;
      if (base + stride > all.length) return null;
      var N = n || 800;
      var x = new Float32Array(N), y = new Float32Array(N);
      var r = new Float32Array(N), g = new Float32Array(N), b = new Float32Array(N);
      var rnd = KPD.rng(seed || ((id * 2654435761) >>> 0) + N);
      var jitter = meta.n < N ? 0.0115 : 0.004;
      for (var i = 0; i < N; i++) {
        var k = Math.floor(rnd() * meta.n);
        var o = base + k * 5;
        x[i] = (all[o] / 255 * 2 - 1) * 0.91 + (rnd() - 0.5) * 2 * jitter;
        y[i] = (all[o + 1] / 255 * 2 - 1) * 0.91 + (rnd() - 0.5) * 2 * jitter;
        r[i] = all[o + 2] / 255;
        g[i] = all[o + 3] / 255;
        b[i] = all[o + 4] / 255;
      }
      return { n: N, x: x, y: y, r: r, g: g, b: b, fill: 1.0, source: 'local' };
    }

    /* Muestrea una imagen (ilustración oficial) en N partículas de color */
    function sampleImage(img, n, seed) {
      var SIZE = 300;
      var iw = img.naturalWidth || img.width;
      var ih = img.naturalHeight || img.height;
      if (!iw || !ih) return null;
      var cv = getWork(SIZE, SIZE);
      var ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.clearRect(0, 0, SIZE, SIZE);
      var pad = 7;
      var s = Math.min((SIZE - pad * 2) / iw, (SIZE - pad * 2) / ih);
      var dw = iw * s, dh = ih * s;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, (SIZE - dw) / 2, (SIZE - dh) / 2, dw, dh);
      var data;
      try {
        data = ctx.getImageData(0, 0, SIZE, SIZE).data;
      } catch (err) {
        return null;
      }
      var cand = new Int32Array(SIZE * SIZE);
      var count = 0;
      for (var y = 0; y < SIZE; y++) {
        var row = y * SIZE;
        for (var x = 0; x < SIZE; x++) {
          if (data[(row + x) * 4 + 3] > 42) cand[count++] = row + x;
        }
      }
      if (count < 24) return null;

      var rnd = KPD.rng(seed || 1337);
      var N = n || 800;
      var rawX = new Float32Array(N), rawY = new Float32Array(N);
      var r = new Float32Array(N), g = new Float32Array(N), b = new Float32Array(N);
      var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
      for (var i = 0; i < N; i++) {
        var idx = cand[Math.floor(rnd() * count)];
        var px = (idx % SIZE) + rnd();
        var py = Math.floor(idx / SIZE) + rnd();
        rawX[i] = px; rawY[i] = py;
        if (px < minX) minX = px; if (px > maxX) maxX = px;
        if (py < minY) minY = py; if (py > maxY) maxY = py;
        var p = idx * 4;
        r[i] = data[p] / 255; g[i] = data[p + 1] / 255; b[i] = data[p + 2] / 255;
      }
      var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
      var span = Math.max(maxX - minX, maxY - minY, 1);
      var scale = 1.82 / span;
      var xo = new Float32Array(N), yo = new Float32Array(N);
      for (var j = 0; j < N; j++) {
        xo[j] = KPD.clamp((rawX[j] - cx) * scale, -0.94, 0.94);
        yo[j] = KPD.clamp(-(rawY[j] - cy) * scale, -0.94, 0.94);
      }
      return { n: N, x: xo, y: yo, r: r, g: g, b: b, fill: 1.0, source: 'live' };
    }

    /* Letras / números hechos de partículas (para el «151» del héroe) */
    function sampleText(text, n, opts) {
      opts = opts || {};
      var W = 900, H = 420;
      var cv = getWork(W, H);
      var ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.clearRect(0, 0, W, H);
      var size = opts.size || 344;
      ctx.font = (opts.weight || 650) + ' ' + size + 'px "Instrument Sans", "Helvetica Neue", Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      var m;
      try { m = ctx.measureText(text); } catch (err2) { m = { width: ctx.measureText(text).width }; }
      var asc = m.actualBoundingBoxAscent || size * 0.72;
      var desc = m.actualBoundingBoxDescent || size * 0.02;
      var tw = m.actualBoundingBoxLeft != null ? (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) : m.width;
      var x0 = (W - tw) / 2 + (m.actualBoundingBoxLeft || 0);
      var y0 = H / 2 + (asc - desc) / 2;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, x0, y0);
      var data;
      try { data = ctx.getImageData(0, 0, W, H).data; } catch (err3) { return null; }
      var cand = new Int32Array(W * H);
      var count = 0;
      for (var y = 0; y < H; y += 1) {
        var row = y * W;
        for (var x = 0; x < W; x += 1) {
          if (data[(row + x) * 4 + 3] > 90) cand[count++] = row + x;
        }
      }
      if (count < 50) return null;
      var rnd = KPD.rng(opts.seed || 151151);
      var N = n || 4500;
      var xs = new Float32Array(N), ys = new Float32Array(N);
      var r = new Float32Array(N), g = new Float32Array(N), b = new Float32Array(N);
      var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
      for (var i = 0; i < N; i++) {
        var idx = cand[Math.floor(rnd() * count)];
        var px = (idx % W) + rnd();
        var py = Math.floor(idx / W) + rnd();
        xs[i] = px; ys[i] = py;
        if (px < minX) minX = px; if (px > maxX) maxX = px;
        if (py < minY) minY = py; if (py > maxY) maxY = py;
      }
      var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
      var span = Math.max(maxX - minX, maxY - minY, 1);
      var sc = 1.82 / span;
      var xo = new Float32Array(N), yo = new Float32Array(N);
      for (var j = 0; j < N; j++) {
        var ux = KPD.clamp((xs[j] - cx) * sc, -0.95, 0.95);
        xo[j] = ux;
        yo[j] = KPD.clamp(-(ys[j] - cy) * sc, -0.95, 0.95);
        // rojo Nothing con un leve degradado editorial
        var t = (ux + 0.91) / 1.82;
        var v = rnd();
        r[j] = KPD.clamp(0.78 + 0.14 * (1 - t) + 0.06 * v, 0, 1);
        g[j] = KPD.clamp(0.07 + 0.05 * (1 - t) + 0.03 * v, 0, 1);
        b[j] = KPD.clamp(0.09 + 0.04 * (1 - t) + 0.03 * v, 0, 1);
      }
      return { n: N, x: xo, y: yo, r: r, g: g, b: b, fill: opts.fill || 1.04, source: 'text' };
    }

    /* Carga la ilustración oficial con CORS y la convierte en nube */
    function loadArtCloud(id, n, seed, cb) {
      var entry = (window.POKEMON_DATA || [])[id - 1] || {};
      var url = entry.art || ('https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/' + id + '.png');
      var img = new Image();
      if ('crossOrigin' in img) img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      var done = false;
      var timer = setTimeout(function () {
        if (done) return; done = true; cb(null);
      }, 11000);
      img.onload = function () {
        if (done) return; done = true; clearTimeout(timer);
        var cloud = sampleImage(img, n, seed);
        cb(cloud);
      };
      img.onerror = function () {
        if (done) return; done = true; clearTimeout(timer);
        cb(null);
      };
      img.src = url;
    }

    return {
      bytes: bytes,
      thumbCloud: thumbCloud,
      sampleImage: sampleImage,
      sampleText: sampleText,
      loadArtCloud: loadArtCloud
    };
  })();

  KPD.clouds = clouds;

  /* ─────────────────────────────────────────────────────────────
     Shaders
     ───────────────────────────────────────────────────────────── */
  var MAIN_VERT = [
    'attribute vec3 aColor;',
    'attribute float aSeed;',
    'attribute float aSize;',
    'uniform vec2 uResolution;',
    'uniform vec2 uOffset;',
    'uniform float uScale;',
    'uniform float uTime;',
    'uniform vec2 uMouse;',
    'uniform float uMouseStrength;',
    'uniform float uMouseRadius;',
    'uniform float uDark;',
    'uniform float uWobble;',
    'uniform float uSizeMul;',
    'uniform float uPixelRatio;',
    'uniform float uOpacity;',
    'varying vec3 vColor;',
    'varying float vAlpha;',
    'void main() {',
    '  vec3 p = position;',
    '  float w = uWobble;',
    '  p.x += sin(uTime * 0.9 + aSeed * 31.0) * 0.0105 * w + sin(p.y * 6.5 + uTime * 0.55 + aSeed * 13.0) * 0.0072 * w;',
    '  p.y += cos(uTime * 0.8 + aSeed * 27.0) * 0.0105 * w + cos(p.x * 6.5 - uTime * 0.5 + aSeed * 19.0) * 0.0072 * w;',
    '  vec2 px = p.xy * uScale + uOffset;',
    '  vec2 dm = px - uMouse;',
    '  float dist = length(dm);',
    '  float push = 1.0 - smoothstep(0.0, uMouseRadius, dist);',
    '  push = push * push * uMouseStrength;',
    '  vec2 dir = dist > 0.0001 ? dm / dist : vec2(0.0, 1.0);',
    '  px += dir * push * 36.0;',
    '  gl_Position = vec4(px / (uResolution * 0.5), 0.0, 1.0);',
    '  float tw = 1.0 + 0.085 * sin(uTime * 1.9 + aSeed * 41.0);',
    '  float focal = 1.0 + push * 0.38;',
    '  gl_PointSize = max(1.25, aSize * uSizeMul * focal * tw * uPixelRatio);',
    '  vec3 c = aColor;',
    '  float lum = dot(c, vec3(0.299, 0.587, 0.114));',
    '  vec3 lifted = clamp(c * 1.42 + vec3(0.07), 0.0, 1.0);',
    '  lifted = mix(lifted, vec3(0.80, 0.78, 0.86), smoothstep(0.34, 0.02, lum) * 0.4);',
    '  vColor = mix(c, lifted, uDark);',
    '  vAlpha = uOpacity * (0.84 + 0.16 * sin(uTime * 1.6 + aSeed * 53.0));',
    '}'
  ].join('\n');

  var SOFT_FRAG = [
    'varying vec3 vColor;',
    'varying float vAlpha;',
    'void main() {',
    '  vec2 q = gl_PointCoord - 0.5;',
    '  float d = length(q);',
    '  float a = smoothstep(0.5, 0.16, d);',
    '  if (a < 0.015) discard;',
    '  gl_FragColor = vec4(vColor, a * vAlpha);',
    '}'
  ].join('\n');

  var STAR_VERT = [
    'attribute float aPhase;',
    'attribute float aSpeed;',
    'attribute float aStarSize;',
    'attribute vec3 aColor;',
    'uniform float uTime;',
    'uniform float uPixelRatio;',
    'uniform float uStars;',
    'uniform vec2 uDrift;',
    'varying vec3 vColor;',
    'varying float vAlpha;',
    'void main() {',
    '  vec2 uv = position.xy + uDrift;',
    '  float tw = 0.5 + 0.5 * sin(uTime * aSpeed + aPhase);',
    '  tw = pow(max(tw, 0.0), 1.7);',
    '  gl_Position = vec4(uv, 0.0, 1.0);',
    '  gl_PointSize = max(1.0, aStarSize * uPixelRatio * (0.85 + 0.35 * tw));',
    '  vColor = aColor;',
    '  vAlpha = uStars * (0.18 + 0.82 * tw);',
    '}'
  ].join('\n');

  /* ─────────────────────────────────────────────────────────────
     Motor
     ───────────────────────────────────────────────────────────── */
  var CAPACITY = 6800;

  function fitCloud(cloud, N, key) {
    var x = new Float32Array(N), y = new Float32Array(N);
    var r = new Float32Array(N), g = new Float32Array(N), b = new Float32Array(N);
    if (cloud.n === N) {
      x.set(cloud.x); y.set(cloud.y);
      r.set(cloud.r); g.set(cloud.g); b.set(cloud.b);
    } else {
      var rnd = KPD.rng(KPD.hash((key || 'cloud') + ':' + N));
      var jit = cloud.n < N ? 0.013 : 0.0045;
      for (var i = 0; i < N; i++) {
        var j = Math.floor(rnd() * cloud.n);
        x[i] = cloud.x[j] + (rnd() - 0.5) * 2 * jit;
        y[i] = cloud.y[j] + (rnd() - 0.5) * 2 * jit;
        r[i] = cloud.r[j]; g[i] = cloud.g[j]; b[i] = cloud.b[j];
      }
    }
    return { x: x, y: y, r: r, g: g, b: b };
  }

  function Engine(canvas) {
    this.canvas = canvas;
    this.reduced = KPD.reducedMotion();
    this.ok = false;
    try { this.ok = this._init(); } catch (err) {
      if (window.console && console.warn) console.warn('[KPD] WebGL no disponible:', err);
      this.ok = false;
    }
  }

  Engine.prototype._init = function () {
    if (!window.THREE) return false;
    var THREE = window.THREE;
    var r;
    try {
      r = new THREE.WebGLRenderer({
        canvas: this.canvas, alpha: true, antialias: true,
        powerPreference: 'high-performance', premultipliedAlpha: true
      });
    } catch (e1) { return false; }
    if (!r || !r.getContext()) return false;
    this.THREE = THREE;
    this.renderer = r;
    r.setClearColor(0x000000, 0);
    r.autoClear = true;

    this.viewW = window.innerWidth || 1280;
    this.viewH = window.innerHeight || 800;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10);
    this.camera.position.z = 5;

    /* — Estado — */
    this.count = KPD.particleBudget();
    this.activeN = 0;
    this.hasCloud = false;
    this.visible = true;
    this.time = 0;
    this.last = performance.now();
    this.offX = 0; this.offY = 0; this.tOffX = 0; this.tOffY = 0;
    this.scaleCur = 150; this.tScale = 150; this.fill = 1;
    this.darkCur = 0; this.darkT = 0;
    this.starCur = 0; this.starT = 0;
    this.mouseX = 0; this.mouseY = 0;
    this.mouseT = 0; this.mouseCur = 0;
    this.mouseRadius = 76;
    this.morphEnergy = 0;
    this.delayRatio = 1;
    this.dustCur = 0; this.dustTarget = 0;
    this.anchorEl = null;
    this.currentCloud = null;
    this.currentKey = '';
    this._running = false;
    this._raf = this._tick.bind(this);

    /* — Arrays de física — */
    var N = CAPACITY;
    this.posArr = new Float32Array(N * 3);
    this.colArr = new Float32Array(N * 3);
    this.velX = new Float32Array(N);
    this.velY = new Float32Array(N);
    this.formX = new Float32Array(N);
    this.formY = new Float32Array(N);
    this.tgtR = new Float32Array(N);
    this.tgtG = new Float32Array(N);
    this.tgtB = new Float32Array(N);
    this.delays = new Float32Array(N);
    this.seeds = new Float32Array(N);
    this.spin = new Float32Array(N);
    this.spinPhase = new Float32Array(N);
    var seedRnd = KPD.rng(987654321);
    for (var i = 0; i < N; i++) {
      this.seeds[i] = seedRnd();
      this.spin[i] = seedRnd() < 0.24 ? -1 : 1;
      this.spinPhase[i] = seedRnd() * Math.PI * 2;
    }

    /* — Geometría principal — */
    var geo = new THREE.BufferGeometry();
    var posAttr = new THREE.BufferAttribute(this.posArr, 3); posAttr.setUsage(THREE.DynamicDrawUsage);
    var colAttr = new THREE.BufferAttribute(this.colArr, 3); colAttr.setUsage(THREE.DynamicDrawUsage);
    var sizes = new Float32Array(N);
    for (var s = 0; s < N; s++) sizes[s] = 0.86 + Math.pow(seedRnd(), 1.6) * 0.66;
    var seedAttrArr = new Float32Array(N);
    for (var s2 = 0; s2 < N; s2++) seedAttrArr[s2] = this.seeds[s2];
    geo.setAttribute('position', posAttr);
    geo.setAttribute('aColor', colAttr);
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seedAttrArr, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setDrawRange(0, 0);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);
    this.geo = geo;
    this.posAttr = posAttr;
    this.colAttr = colAttr;

    this.uniforms = {
      uResolution: { value: new THREE.Vector2(this.viewW, this.viewH) },
      uOffset: { value: new THREE.Vector2(0, 0) },
      uScale: { value: 150 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseStrength: { value: 0 },
      uMouseRadius: { value: this.mouseRadius },
      uDark: { value: 0 },
      uWobble: { value: this.reduced ? 0.15 : 1 },
      uSizeMul: { value: 2.3 },
      uPixelRatio: { value: this.dpr },
      uOpacity: { value: 1 }
    };
    var mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: MAIN_VERT,
      fragmentShader: SOFT_FRAG,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NormalBlending
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 2;
    this.scene.add(this.points);

    /* — Campo de estrellas (final) — */
    var starCount = 300;
    var sPos = new Float32Array(starCount * 3);
    var sCol = new Float32Array(starCount * 3);
    var sPhase = new Float32Array(starCount);
    var sSpeed = new Float32Array(starCount);
    var sSize = new Float32Array(starCount);
    var srnd = KPD.rng(424242);
    for (var k = 0; k < starCount; k++) {
      sPos[k * 3] = (srnd() * 2 - 1) * 1.08;
      sPos[k * 3 + 1] = (srnd() * 2 - 1) * 1.08;
      sPos[k * 3 + 2] = 0;
      sPhase[k] = srnd() * Math.PI * 2;
      sSpeed[k] = 0.35 + srnd() * 1.5;
      sSize[k] = 0.6 + Math.pow(srnd(), 2.2) * 2.1;
      var kind = srnd();
      var tint, lum;
      if (kind > 0.9) { tint = [1.0, 0.34, 0.38]; lum = 0.9 + srnd() * 0.1; }
      else if (kind > 0.72) { tint = [1.0, 0.78, 0.9]; lum = 0.82 + srnd() * 0.18; }
      else if (kind > 0.45) { tint = [0.72, 0.8, 1.0]; lum = 0.72 + srnd() * 0.26; }
      else { tint = [1.0, 0.97, 0.92]; lum = 0.7 + srnd() * 0.3; }
      sCol[k * 3] = tint[0] * lum; sCol[k * 3 + 1] = tint[1] * lum; sCol[k * 3 + 2] = tint[2] * lum;
    }
    var sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    sGeo.setAttribute('aColor', new THREE.BufferAttribute(sCol, 3));
    sGeo.setAttribute('aPhase', new THREE.BufferAttribute(sPhase, 1));
    sGeo.setAttribute('aSpeed', new THREE.BufferAttribute(sSpeed, 1));
    sGeo.setAttribute('aStarSize', new THREE.BufferAttribute(sSize, 1));
    sGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);
    this.starUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: this.dpr },
      uStars: { value: 0 },
      uDrift: { value: new THREE.Vector2(0, 0) }
    };
    var sMat = new THREE.ShaderMaterial({
      uniforms: this.starUniforms,
      vertexShader: STAR_VERT,
      fragmentShader: SOFT_FRAG,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this.stars = new THREE.Points(sGeo, sMat);
    this.stars.frustumCulled = false;
    this.stars.renderOrder = 1;
    this.scene.add(this.stars);

    this.resize(this.viewW, this.viewH, this.dpr);

    /* — Interacción: puntero — */
    var self = this;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      self.mouseX = e.clientX - self.viewW / 2;
      self.mouseY = -(e.clientY - self.viewH / 2);
      self.mouseT = self.reduced ? 0.55 : 1;
    }, { passive: true });
    document.addEventListener('mouseleave', function () { self.mouseT = 0; });
    window.addEventListener('blur', function () { self.mouseT = 0; });
    this.canvas.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      self.contextLost = true;
    }, false);
    this.canvas.addEventListener('webglcontextrestored', function () {
      self.contextLost = false;
    }, false);
    return true;
  };

  Engine.prototype.start = function () {
    if (!this.ok || this._running) return;
    this._running = true;
    this.last = performance.now();
    requestAnimationFrame(this._raf);
  };

  Engine.prototype.resize = function (w, h, dpr) {
    if (!this.renderer) return;
    this.viewW = Math.max(1, w);
    this.viewH = Math.max(1, h);
    this.dpr = Math.min(dpr || window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(this.viewW, this.viewH, false);
    this.uniforms.uResolution.value.set(this.viewW, this.viewH);
    this.uniforms.uPixelRatio.value = this.dpr;
    this.starUniforms.uPixelRatio.value = this.dpr;
  };

  Engine.prototype.setDark = function (dark) {
    if (!this.ok) return;
    this.darkT = dark ? 1 : 0;
  };

  Engine.prototype.setStars = function (on) {
    if (!this.ok) return;
    this.starT = on ? 1 : 0;
  };

  Engine.prototype.setVisible = function (visible) {
    if (!this.ok) return;
    this.visible = !!visible;
    this.last = performance.now();
  };

  Engine.prototype.setAnchor = function (el, snap) {
    if (!this.ok) return;
    this.anchorEl = el || null;
    if (snap) {
      var t = this._measureAnchor();
      if (t) {
        this.offX = this.tOffX = t.x;
        this.offY = this.tOffY = t.y;
        this.scaleCur = this.tScale = t.scale;
      }
    }
  };

  Engine.prototype._measureAnchor = function () {
    var el = this.anchorEl;
    if (!el) return null;
    var rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: rect.left + rect.width / 2 - this.viewW / 2,
      y: -(rect.top + rect.height / 2 - this.viewH / 2),
      scale: Math.max(8, Math.min(rect.width, rect.height) * 0.5)
    };
  };

  /* Fija el número de partículas activas (cambio de presupuesto al redimensionar) */
  Engine.prototype.setCount = function (n) {
    if (!this.ok) return;
    n = Math.round(KPD.clamp(n, 800, CAPACITY));
    if (n === this.count) return;
    this.count = n;
    if (this.currentCloud) {
      this.morphTo(this.currentCloud, { stagger: 0.22, energy: 0.25, key: this.currentKey, soft: true });
    }
  };

  /*
     morphTo(cloud, opts)
     opts: instant, scatter, stagger (s), energy, kick, key, soft
  */
  Engine.prototype.morphTo = function (cloud, opts) {
    if (!this.ok || !cloud || !cloud.n) return;
    opts = opts || {};
    var N = this.count;
    var fitted = fitCloud(cloud, N, opts.key || '');
    var i, i3;
    var fX = fitted.x, fY = fitted.y;
    var tR = fitted.r, tG = fitted.g, tB = fitted.b;

    this.currentCloud = cloud;
    this.currentKey = opts.key || '';
    this.fill = cloud.fill == null ? 1 : cloud.fill;

    var instant = !!opts.instant || !this.hasCloud;
    if (instant) {
      for (i = 0; i < N; i++) {
        i3 = i * 3;
        this.formX[i] = fX[i]; this.formY[i] = fY[i];
        this.posArr[i3] = fX[i]; this.posArr[i3 + 1] = fY[i]; this.posArr[i3 + 2] = 0;
        this.velX[i] = 0; this.velY[i] = 0;
        this.delays[i] = 0;
        this.tgtR[i] = tR[i]; this.tgtG[i] = tG[i]; this.tgtB[i] = tB[i];
        this.colArr[i3] = tR[i]; this.colArr[i3 + 1] = tG[i]; this.colArr[i3 + 2] = tB[i];
      }
      this.activeN = N;
      this.geo.setDrawRange(0, N);
      this.hasCloud = true;
      this.morphEnergy = 0;
      this.morphT = 0;
      this.posAttr.needsUpdate = true;
      this.colAttr.needsUpdate = true;
      if (opts.resetDust) { this.dustCur = 0; this.dustTarget = 0; }
      return;
    }

    var rnd = KPD.rng((Math.random() * 0xffffffff) >>> 0);
    var scatter = !!opts.scatter;
    var stagger = opts.stagger == null ? (scatter ? 0.5 : 0.42) : opts.stagger;
    var kick = opts.kick == null ? (opts.soft ? 0 : 0.55) : opts.kick;

    for (i = 0; i < N; i++) {
      i3 = i * 3;
      this.formX[i] = fX[i]; this.formY[i] = fY[i];
      this.tgtR[i] = tR[i]; this.tgtG[i] = tG[i]; this.tgtB[i] = tB[i];
      if (scatter) {
        var ang = rnd() * Math.PI * 2;
        var rad = 0.55 + Math.pow(rnd(), 0.7) * 1.75;
        var sx = Math.cos(ang) * rad * 1.15;
        var sy = Math.sin(ang) * rad * 0.92;
        this.posArr[i3] = sx; this.posArr[i3 + 1] = sy;
        this.velX[i] = Math.cos(ang) * 0.25 * rnd();
        this.velY[i] = Math.sin(ang) * 0.25 * rnd();
        this.colArr[i3] = tR[i] * 0.55; this.colArr[i3 + 1] = tG[i] * 0.55; this.colArr[i3 + 2] = tB[i] * 0.55;
        this.delays[i] = rnd() * stagger;
      } else {
        if (kick > 0) {
          var ka = rnd() * Math.PI * 2;
          this.velX[i] += Math.cos(ka) * kick * rnd();
          this.velY[i] += Math.sin(ka) * kick * rnd();
        }
        this.delays[i] = rnd() * stagger;
      }
    }
    this.activeN = N;
    this.geo.setDrawRange(0, N);
    this.hasCloud = true;
    this.morphEnergy = opts.energy == null ? (scatter ? 0.85 : 1.55) : opts.energy;
    this.morphT = 0;
    if (opts.resetDust) { this.dustCur = 0; this.dustTarget = 0; }
    this.posAttr.needsUpdate = true;
    this.colAttr.needsUpdate = true;
  };

  /* Dispersión radial desde un punto de la pantalla (px de cliente) */
  Engine.prototype.burst = function (clientX, clientY, power) {
    if (!this.ok || !this.hasCloud || !this.activeN) return;
    var px = (clientX == null ? this.viewW / 2 : clientX) - this.viewW / 2;
    var py = -(clientY == null ? this.viewH / 2 : clientY) + this.viewH / 2;
    var sc = Math.max(10, this.scaleCur);
    var cx = (px - this.offX) / sc;
    var cy = (py - this.offY) / sc;
    var pw = power == null ? 6.6 : power;
    var N = this.activeN;
    var pos = this.posArr;
    var rnd = KPD.rng((Math.random() * 0xffffffff) >>> 0);
    for (var i = 0; i < N; i++) {
      var i3 = i * 3;
      var dx = pos[i3] - cx, dy = pos[i3 + 1] - cy;
      var d = Math.sqrt(dx * dx + dy * dy) + 0.0001;
      var f = 1 / (1 + d * d * 2.1);
      var imp = pw * (0.5 + 0.95 * f) * (0.6 + 0.75 * this.seeds[i]);
      this.velX[i] += (dx / d) * imp + (rnd() - 0.5) * 1.6;
      this.velY[i] += (dy / d) * imp + (rnd() - 0.5) * 1.6;
      this.delays[i] = 0;
    }
  };

  Engine.prototype.setDust = function (amount) {
    this.dustTarget = KPD.clamp(amount || 0, 0, 1);
  };

  Engine.prototype.getDust = function () {
    return this.dustCur;
  };

  Engine.prototype._tick = function (now) {
    if (!this.ok) return;
    requestAnimationFrame(this._raf);
    if (!this.visible || this.contextLost) { this.last = now; return; }
    var dt = (now - this.last) / 1000;
    this.last = now;
    if (dt > 0.05) dt = 0.05;
    if (dt <= 0) dt = 0.016;
    this.time += dt;
    var t = this.time;

    /* — Anclaje al escenario DOM — */
    var m = this._measureAnchor();
    if (m) {
      this.tOffX = m.x; this.tOffY = m.y;
      this.tScale = m.scale * this.fill;
    }
    var follow = 1 - Math.exp(-dt * (this.reduced ? 22 : 14));
    this.offX += (this.tOffX - this.offX) * follow;
    this.offY += (this.tOffY - this.offY) * follow;
    this.scaleCur += (this.tScale - this.scaleCur) * follow;

    /* — Interpolaciones globales — */
    this.darkCur += (this.darkT - this.darkCur) * (1 - Math.exp(-dt * 4.5));
    this.starCur += (this.starT - this.starCur) * (1 - Math.exp(-dt * 2.2));
    this.mouseCur += (this.mouseT - this.mouseCur) * (1 - Math.exp(-dt * 5));
    this.morphEnergy *= Math.exp(-dt * 2.9);

    var dustRate = this.reduced ? 22 : 13;
    this.dustCur += (this.dustTarget - this.dustCur) * (1 - Math.exp(-dt * dustRate));
    if (Math.abs(this.dustTarget - this.dustCur) < 0.0005) this.dustCur = this.dustTarget;
    var dust = this.dustCur;
    var dustActive = dust > 0.0008;

    /* — Física de partículas — */
    var N = this.activeN;
    if (N > 0) {
      var pos = this.posArr, col = this.colArr;
      var vx = this.velX, vy = this.velY;
      var fX = this.formX, fY = this.formY;
      var tR = this.tgtR, tG = this.tgtG, tB = this.tgtB;
      var delays = this.delays, seeds = this.seeds, spin = this.spin;
      var energy = this.morphEnergy;
      var stiffBase = 36, dampBase = 9.2;
      var cf = 1 - Math.exp(-dt * 6.5);
      var swirl = energy * 2.15;
      var dustStiff = 1 - 0.8 * dust;
      var dustDamp = 1 - 0.55 * dust;
      for (var i = 0; i < N; i++) {
        var i3 = i * 3;
        var x = pos[i3], y = pos[i3 + 1];
        var vxi = vx[i], vyi = vy[i];

        if (delays[i] > 0) {
          delays[i] -= dt;
          var dmp = Math.exp(-dt * 4.2);
          vxi *= dmp; vyi *= dmp;
          x += vxi * dt; y += vyi * dt;
        } else {
          var tx = fX[i], ty = fY[i];
          if (dustActive) {
            var seed = seeds[i];
            var r = Math.sqrt(tx * tx + ty * ty);
            var baseAng = Math.atan2(ty, tx);
            var ang = baseAng + dust * (1.15 + seed * 3.4) * spin[i] + dust * 0.35 * spinPhaseLite(seed);
            var rad = r * (1 + dust * 2.55) + dust * (0.2 + seed * 0.6);
            var wob = dust * 0.15;
            var dxT = Math.cos(ang) * rad + Math.sin(t * (0.55 + seed) + seed * 40) * wob;
            var dyT = Math.sin(ang) * rad + Math.cos(t * (0.48 + seed * 1.3) + seed * 27) * wob
              + dust * dust * (0.18 + seed * 0.42);
            tx += (dxT - tx) * dust;
            ty += (dyT - ty) * dust;
          }
          var ax = (tx - x) * stiffBase * dustStiff + (-y) * swirl - vxi * dampBase * dustDamp;
          var ay = (ty - y) * stiffBase * dustStiff + (x) * swirl - vyi * dampBase * dustDamp;
          vxi += ax * dt; vyi += ay * dt;
          x += vxi * dt; y += vyi * dt;
        }
        pos[i3] = x; pos[i3 + 1] = y;
        vx[i] = vxi; vy[i] = vyi;

        col[i3] += (tR[i] - col[i3]) * cf;
        col[i3 + 1] += (tG[i] - col[i3 + 1]) * cf;
        col[i3 + 2] += (tB[i] - col[i3 + 2]) * cf;
      }
      this.posAttr.needsUpdate = true;
      this.colAttr.needsUpdate = true;
    }

    /* — Uniforms — */
    var u = this.uniforms;
    u.uTime.value = t;
    u.uOffset.value.set(this.offX, this.offY);
    u.uScale.value = this.scaleCur;
    u.uMouse.value.set(this.mouseX, this.mouseY);
    u.uMouseStrength.value = this.mouseCur;
    u.uDark.value = this.darkCur;
    u.uSizeMul.value = KPD.clamp(this.scaleCur / 100, 1.35, 3.05);
    this.starUniforms.uTime.value = t;
    this.starUniforms.uStars.value = this.starCur;
    this.starUniforms.uDrift.value.set(Math.sin(t * 0.021) * 0.012, Math.cos(t * 0.017) * 0.009);

    this.renderer.render(this.scene, this.camera);
  };

  function spinPhaseLite(seed) {
    return Math.sin(seed * 31.7) * 0.4;
  }

  KPD.Engine = Engine;
  KPD.createEngine = function (canvas) {
    var eng = new Engine(canvas);
    return eng.ok ? eng : null;
  };
})();
