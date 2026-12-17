/* ═══════════════════════════════════════════════════════════════
   Kanto Particle Dex · miniaturas de partículas (canvas 2D)
   800 puntos por ficha, dibujados de forma perezosa y con
   dispersión animada al pasar el cursor o enfocar la tarjeta.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var KPD = (window.KPD = window.KPD || {});
  var controllers = [];
  var isDark = false;
  var observer = null;
  var meta = null;

  function liftColor(r, g, b) {
    // Misma elevación que el shader en modo oscuro / tarjeta hover
    var lum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
    var lr = Math.min(255, r * 1.42 + 18);
    var lg = Math.min(255, g * 1.42 + 18);
    var lb = Math.min(255, b * 1.42 + 18);
    if (lum < 0.34) {
      var k = Math.min(1, (0.34 - lum) / 0.32) * 0.4;
      lr = lr + (204 - lr) * k;
      lg = lg + (199 - lg) * k;
      lb = lb + (219 - lb) * k;
    }
    return [Math.round(lr), Math.round(lg), Math.round(lb)];
  }

  function decodePoints(id) {
    meta = meta || window.POKE_CLOUD_META || { n: 800, bytesPerPoint: 5 };
    var all = KPD.clouds.bytes();
    var stride = meta.n * meta.bytesPerPoint;
    var base = (KPD.clamp(id, 1, KPD.TOTAL) - 1) * stride;
    var n = meta.n;
    var xs = new Float32Array(n), ys = new Float32Array(n);
    var rs = new Uint8Array(n), gs = new Uint8Array(n), bs = new Uint8Array(n);
    var rnd = KPD.rng(id * 7919 + 13);
    var dirX = new Float32Array(n), dirY = new Float32Array(n);
    var mag = new Float32Array(n), speed = new Float32Array(n), phase = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var o = base + i * 5;
      xs[i] = (all[o] / 255 * 2 - 1) * 0.91;
      ys[i] = (all[o + 1] / 255 * 2 - 1) * 0.91;
      rs[i] = all[o + 2]; gs[i] = all[o + 3]; bs[i] = all[o + 4];
      var a = rnd() * Math.PI * 2;
      dirX[i] = Math.cos(a); dirY[i] = Math.sin(a);
      mag[i] = 0.12 + Math.pow(rnd(), 1.5) * 0.95;
      speed[i] = 1.1 + rnd() * 2.4;
      phase[i] = rnd() * Math.PI * 2;
    }
    // Agrupa por color cuantizado (4 bits por canal) para dibujar rápido
    var buckets = {};
    for (var j = 0; j < n; j++) {
      var key = ((rs[j] >> 4) << 8) | ((gs[j] >> 4) << 4) | (bs[j] >> 4);
      var b = buckets[key];
      if (!b) {
        var lc = liftColor(rs[j], gs[j], bs[j]);
        b = buckets[key] = {
          idx: [],
          normal: 'rgb(' + rs[j] + ',' + gs[j] + ',' + bs[j] + ')',
          lifted: 'rgb(' + lc[0] + ',' + lc[1] + ',' + lc[2] + ')'
        };
      }
      b.idx.push(j);
    }
    var groups = [];
    for (var k in buckets) if (Object.prototype.hasOwnProperty.call(buckets, k)) groups.push(buckets[k]);
    return {
      n: n, xs: xs, ys: ys, dirX: dirX, dirY: dirY, mag: mag,
      speed: speed, phase: phase, groups: groups
    };
  }

  function Controller(tile, canvas, id) {
    this.tile = tile;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.id = id;
    this.pts = null;
    this.w = 0; this.h = 0; this.dpr = 1;
    this.visible = false;
    this.hoverT = 0;   // objetivo 0/1
    this.p = 0;        // progreso suavizado
    this.raf = 0;
    this.last = 0;
    this.px = new Float32Array(0);
    this.py = new Float32Array(0);
    this.dirty = true;
    var self = this;
    this.tile.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      self.setHover(1);
    });
    this.tile.addEventListener('pointerleave', function () { self.setHover(0); });
    this.tile.addEventListener('focusin', function () { self.setHover(1); });
    this.tile.addEventListener('focusout', function () { self.setHover(0); });
  }

  Controller.prototype.setHover = function (v) {
    if (this.hoverT === v) return;
    this.hoverT = v;
    this.dirty = true;
    if (this.visible) this.kick();
  };

  Controller.prototype.kick = function () {
    if (this.raf) return;
    this.last = 0;
    var self = this;
    this.raf = requestAnimationFrame(function step(now) { self._step(now); });
  };

  Controller.prototype._step = function (now) {
    this.raf = 0;
    if (!this.visible) return;
    var dt = this.last ? Math.min(0.05, (now - this.last) / 1000) : 0.016;
    this.last = now;
    var k = 1 - Math.exp(-dt * 9.5);
    var prev = this.p;
    this.p += (this.hoverT - this.p) * k;
    if (Math.abs(this.hoverT - this.p) < 0.004) this.p = this.hoverT;
    var moving = this.p !== prev && Math.abs(this.hoverT - this.p) > 0.0001;
    if (moving || this.p > 0.0001 || this.dirty) {
      this.draw(now / 1000);
    }
    this.dirty = false;
    if (moving || Math.abs(this.p - this.hoverT) > 0.0001) {
      var self = this;
      this.raf = requestAnimationFrame(function step(n) { self._step(n); });
    } else {
      // último fotograma ya dibujado con p exacto
      this.draw(now / 1000);
    }
  };

  Controller.prototype.ensureSize = function () {
    var w = this.canvas.clientWidth;
    var h = this.canvas.clientHeight;
    if (!w || !h) return false;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w !== this.w || h !== this.h || dpr !== this.dpr) {
      this.w = w; this.h = h; this.dpr = dpr;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      if (!this.pts) this.pts = decodePoints(this.id);
      var n = this.pts.n;
      this.px = new Float32Array(n);
      this.py = new Float32Array(n);
      var s = Math.min(w, h) / 1.74;
      for (var i = 0; i < n; i++) {
        this.px[i] = w / 2 + this.pts.xs[i] * s;
        this.py[i] = h / 2 - this.pts.ys[i] * s;
      }
      this.dirty = true;
    }
    return true;
  };

  Controller.prototype.draw = function (time) {
    if (!this.ensureSize()) return;
    if (!this.pts) this.pts = decodePoints(this.id);
    var ctx = this.ctx, dpr = this.dpr, w = this.w, h = this.h;
    var pts = this.pts, p = this.pts ? this.p : 0;
    var lift = isDark || p > 0.06;
    var sc = 0.22 * Math.min(w, h) + 0.55 * p * Math.min(w, h);
    var jitterAmp = 2.4 * p;
    var dot = Math.max(1.05, Math.min(w, h) / 92);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var groups = pts.groups;
    // Desplazamientos por partícula (se calculan una vez por fotograma)
    var ox = new Float32Array(pts.n), oy = new Float32Array(pts.n);
    var scat = p * sc;
    for (var i = 0; i < pts.n; i++) {
      if (scat > 0.01) {
        var m = pts.mag[i] * scat;
        var wob = Math.sin(time * pts.speed[i] + pts.phase[i]) * jitterAmp;
        ox[i] = pts.dirX[i] * m + (-pts.dirY[i]) * (scat * 0.28 * Math.sin(time * 1.3 + pts.phase[i])) + wob;
        oy[i] = pts.dirY[i] * m + (pts.dirX[i]) * (scat * 0.28 * Math.cos(time * 1.1 + pts.phase[i])) + wob * 0.6;
      }
    }
    ctx.globalAlpha = 0.94;
    for (var g = 0; g < groups.length; g++) {
      var grp = groups[g];
      ctx.fillStyle = lift ? grp.lifted : grp.normal;
      var idx = grp.idx;
      for (var q = 0; q < idx.length; q++) {
        var j = idx[q];
        ctx.fillRect(this.px[j] + ox[j] - dot * 0.5, this.py[j] + oy[j] - dot * 0.5, dot, dot);
      }
    }
    ctx.globalAlpha = 1;
  };

  function ensureObserver() {
    if (observer || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var en = entries[i];
        var c = en.target._kpdController;
        if (!c) continue;
        if (en.isIntersecting) {
          c.visible = true;
          c.dirty = true;
          c.kick();
        } else {
          c.visible = false;
          if (c.raf) { cancelAnimationFrame(c.raf); c.raf = 0; }
        }
      }
    }, { rootMargin: '240px 0px', threshold: 0.01 });
  }

  KPD.thumbs = {
    attach: function (tile, canvas, id) {
      var c = new Controller(tile, canvas, id);
      controllers.push(c);
      tile._kpdController = c;
      ensureObserver();
      if (observer) {
        observer.observe(tile);
      } else {
        c.visible = true;
        c.kick();
      }
      return c;
    },
    refresh: function () {
      for (var i = 0; i < controllers.length; i++) {
        var c = controllers[i];
        c.dirty = true;
        if (c.visible) c.kick();
      }
    },
    setDark: function (dark) {
      isDark = !!dark;
      KPD.thumbs.refresh();
    },
    resizeAll: function () {
      for (var i = 0; i < controllers.length; i++) {
        var c = controllers[i];
        if (c.visible) { c.dirty = true; c.kick(); }
      }
    }
  };
})();
