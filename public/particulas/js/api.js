/* ═══════════════════════════════════════════════════════════════
   Kanto Particle Dex · cliente de PokéAPI
   La instantánea local responde al instante; al elegir una especie
   se consultan /pokemon/{id} y /pokemon-species/{id} en vivo.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var KPD = (window.KPD = window.KPD || {});
  var BASE = 'https://pokeapi.co/api/v2';
  var SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';
  var listeners = [];
  var online = null; // null = comprobando, true = en vivo, false = sin conexión

  function emit() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](online); } catch (err) { /* noop */ }
    }
  }

  function setOnline(v) {
    if (online === v) return;
    online = v;
    emit();
  }

  function fetchJson(url, timeoutMs) {
    return new Promise(function (resolve, reject) {
      if (typeof fetch !== 'function') { reject(new Error('fetch no disponible')); return; }
      var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      var finished = false;
      var timer = setTimeout(function () {
        if (finished) return;
        finished = true;
        if (ctrl) { try { ctrl.abort(); } catch (e) {} }
        reject(new Error('timeout'));
      }, timeoutMs || 9000);
      var opts = { method: 'GET', mode: 'cors', cache: 'no-store', credentials: 'omit' };
      if (ctrl) opts.signal = ctrl.signal;
      fetch(url, opts).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      }).then(function (json) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        resolve(json);
      }).catch(function (err) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  function cleanText(text) {
    return String(text || '')
      .replace(/\u00ad/g, '')
      .replace(/[\u000c\n\r]/g, ' ')
      .replace(/\s+/g, ' ')
      /* PokéAPI hereda de algunos juegos el separador de millares inglés (1,400 m) */
      .replace(/(^|[^\d,.])([1-9]\d{0,2}),(\d{3})(?!\d)/g, '$1$2.$3')
      .trim();
  }

  /* Normaliza la respuesta en vivo de PokéAPI al mismo formato que la instantánea */
  function normalize(id, p, s) {
    var snap = (window.POKEMON_DATA || [])[id - 1] || {};
    var names = {};
    (s.names || []).forEach(function (n) {
      if (n && n.language && n.name) names[n.language.name] = n.name;
    });
    var genera = {};
    (s.genera || []).forEach(function (g) {
      if (g && g.language && g.genus) genera[g.language.name] = g.genus;
    });
    var seen = {};
    var desc = '';
    var ver = snap.ver || '';
    (s.flavor_text_entries || []).forEach(function (f) {
      if (!f || !f.language || !f.version) return;
      var lang = f.language.name;
      if (lang !== 'es' && lang !== 'es-419') return;
      var t = cleanText(f.flavor_text);
      if (!t || seen[t]) return;
      seen[t] = true;
      desc = t;
      ver = f.version.name || ver;
    });
    if (!desc) { desc = snap.desc || ''; ver = snap.ver || ver; }

    var statsMap = {};
    (p.stats || []).forEach(function (st) {
      if (st && st.stat && st.stat.name) statsMap[st.stat.name] = st.base_stat;
    });
    var stats = KPD.STAT_ORDER.map(function (k) {
      return statsMap[k] != null ? statsMap[k] : 0;
    });
    var types = (p.types || []).slice().sort(function (a, b) { return (a.slot || 0) - (b.slot || 0); })
      .map(function (t) { return t.type && t.type.name; })
      .filter(Boolean);
    var sprites = p.sprites || {};
    var other = sprites.other || {};
    var official = other['official-artwork'] || {};

    return {
      id: id,
      name: names.es || names['es-419'] || names.en || snap.name || (p.name ? p.name.charAt(0).toUpperCase() + p.name.slice(1) : ''),
      en: p.name || snap.en || '',
      genus: genera.es || genera['es-419'] || genera.en || snap.genus || 'Pokémon',
      desc: desc,
      ver: ver,
      types: types.length ? types : (snap.types || []),
      stats: (p.stats && p.stats.length) ? stats : (snap.stats || [0, 0, 0, 0, 0, 0]),
      height: p.height != null ? p.height : (snap.height || 0),
      weight: p.weight != null ? p.weight : (snap.weight || 0),
      habitat: (s.habitat && s.habitat.name) || 'unknown',
      color: (s.color && s.color.name) || snap.color || 'gray',
      cry: (p.cries && p.cries.latest) || snap.cry || '',
      art: (official.front_default) || snap.art || (SPRITES + '/other/official-artwork/' + id + '.png'),
      artShiny: (official.front_shiny) || snap.artShiny || (SPRITES + '/other/official-artwork/shiny/' + id + '.png'),
      sprite: (sprites.front_default) || snap.sprite || (SPRITES + '/' + id + '.png'),
      live: true,
      liveAt: Date.now()
    };
  }

  function ping() {
    return fetchJson(BASE + '/pokemon?limit=1', 6500).then(function () {
      setOnline(true);
      return true;
    }).catch(function () {
      setOnline(false);
      return false;
    });
  }

  function fetchLive(id) {
    var pReq = fetchJson(BASE + '/pokemon/' + id, 9500);
    var sReq = fetchJson(BASE + '/pokemon-species/' + id, 9500);
    return Promise.all([pReq, sReq]).then(function (res) {
      var data = normalize(id, res[0], res[1]);
      setOnline(true);
      return data;
    }).catch(function (err) {
      throw err;
    });
  }

  KPD.api = {
    ping: ping,
    fetchLive: fetchLive,
    normalize: normalize,
    onStatus: function (fn) { if (typeof fn === 'function') listeners.push(fn); },
    isOnline: function () { return online; },
    markOffline: function () { setOnline(false); }
  };
})();
