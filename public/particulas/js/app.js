/* ═══════════════════════════════════════════════════════════════
   Kanto Particle Dex · aplicación
   Orquesta datos, PokéAPI en vivo, ficha Nothing, búsqueda,
   colección, finale y la escena de partículas.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var KPD = (window.KPD = window.KPD || {});
  var DATA = window.POKEMON_DATA || [];
  var $ = function (id) { return document.getElementById(id); };
  var html = document.documentElement;
  var REDUCED = KPD.reducedMotion();
  var CLOUD_N = 6800;
  var HOLD_MS = 1400;
  var pad3 = KPD.pad3;

  /* Ficha corrupta de MissingNo. (id 0, fuera de los 151) */
  var MISSING_ENTRY = {
    id: 0, name: 'MissingNo.', en: 'missingno', genus: 'Pokémon Glitch',
    desc: '¿Falta alguno? Casi. Sus datos ▓▒░ se corrompieron al cruzar el borde de la Pokédex: no es una especie, es un error con forma de Pokémon.',
    ver: 'glitch', types: ['bird', 'glitch'],
    stats: [255, 0, 255, 255, 0, 127],
    height: 999, weight: 15900, habitat: 'glitch', color: 'gray', cry: '', art: '', corrupt: true
  };

  /* ───────────── Referencias del DOM ───────────── */
  var el = {
    canvas: $('webgl'), fallbackStages: $('fallbackStages'), siteHeader: $('siteHeader'),
    searchForm: $('searchForm'), searchInput: $('searchInput'), searchClear: $('searchClear'),
    searchPanel: $('searchPanel'), searchMeta: $('searchMeta'), searchResults: $('searchResults'),
    searchEmpty: $('searchEmpty'), searchTrigger: $('searchTrigger'), searchBackdrop: $('searchBackdrop'),
    apiPill: $('apiPill'), apiDot: $('apiDot'), apiText: $('apiText'),
    heroStage: $('heroStage'), heroViewNum: $('heroViewNum'), heroViewName: $('heroViewName'),
    heroBurstBtn: $('heroBurstBtn'), heroCycle: $('heroCycle'),
    prevBtn: $('prevBtn'), nextBtn: $('nextBtn'), randomBtn: $('randomBtn'),
    dexCounterTop: $('dexCounterTop'), dexStage: $('dexStage'), dexLoader: $('dexLoader'),
    dexNumber: $('dexNumber'), phoneCard: $('phoneCard'),
    cardEntry: $('cardEntry'), cardWatermark: $('cardWatermark'), cardName: $('cardName'),
    cardGenus: $('cardGenus'), cardTypes: $('cardTypes'), cardDesc: $('cardDesc'), cardVer: $('cardVer'),
    cardHeight: $('cardHeight'), cardWeight: $('cardWeight'), cardHabitat: $('cardHabitat'),
    cardStats: $('cardStats'), cardSource: $('cardSource'), cryBtn: $('cryBtn'),
    collectionCount: $('collectionCount'), filters: $('filters'), monGrid: $('monGrid'),
    missingBtn: $('missingBtn'),
    finalLeadName: $('finalLeadName'), finalLeadRest: $('finalLeadRest'), finalGlyphLabel: $('finalGlyphLabel'),
    finalStage: $('finalStage'), finalHud: $('finalHud'),
    finalNum: $('finalNum'), finalName: $('finalName'), finalGenus: $('finalGenus'),
    holdBtn: $('holdBtn'), holdLabel: $('holdLabel'), finalStatus: $('finalStatus'),
    modeToggle: $('modeToggle'), pageIndexNum: $('pageIndexNum'), pageProgress: $('pageProgress'),
    toast: $('toast'), metaTheme: document.querySelector('meta[name="theme-color"]'),
    finalPanel: document.querySelector('.final__panel'),
    holdFill: document.querySelector('.hold-btn__fill'),
    sections: {
      inicio: $('inicio'), pokedex: $('pokedex'), coleccion: $('coleccion'), origen: $('origen')
    }
  };

  /* ───────────── Estado ───────────── */
  var state = {
    zone: null,
    theme: 'dark',
    selectedId: 1,
    currentEntry: DATA[0] || null,
    cardLive: 'local',
    liveData: {},
    filter: 'all',
    visibleCount: DATA.length,
    missingAdded: false,
    finalId: 151,
    holding: false,
    holdP: 0,
    heroIndex: 0,
    heroPaused: false
  };

  var apiOnline = null;
  var engine = null;
  var fallbackImgs = null;
  var cloudCache = {};
  var cacheOrder = [];
  var artWaiters = {};
  var textCloud = null;
  var dexCloudToken = 0, heroToken = 0, finalCloudToken = 0, liveToken = 0;
  var loaderTimer = 0, heroTimer = 0, holdRaf = 0, holdStart = 0, reformTimer = 0, toastTimer = 0;
  var currentAudio = null;
  var glitchAudio = null;
  var scrollRaf = false;
  var missingCanvasDraw = null;
  var missingCloud = null, missingArtCanvas = null, missingArtURL = null;
  var liveRequests = {};
  var prefetchTimers = {};
  var searchPrefetch = { id: 0, timer: 0 };
  var urlSync = false;   // el usuario ya eligió especie: reflejamos ?p= en la URL
  var bootLink = false;  // arranque con ?p=… : aterrizar en la Pokédex

  /* ───────────── Tema ───────────── */
  function applyTheme() {
    html.setAttribute('data-theme', state.theme);
    el.modeToggle.setAttribute('aria-pressed', state.theme === 'dark' ? 'true' : 'false');
    if (KPD.thumbs && KPD.thumbs.setDark) KPD.thumbs.setDark(state.theme === 'dark');
    if (engine) engine.setDark(state.theme === 'dark' || state.zone === 'final');
    updateMetaTheme();
    if (typeof missingCanvasDraw === 'function') missingCanvasDraw();
  }

  function updateMetaTheme() {
    if (!el.metaTheme) return;
    el.metaTheme.setAttribute('content', (state.theme === 'dark' || state.zone === 'final') ? '#08080a' : '#e9e6df');
  }

  /* ───────────── Avisos ───────────── */
  function showToast(msg, ms) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('is-visible'); }, ms || 2600);
  }

  /* ───────────── Estado de PokéAPI ───────────── */
  function updateApiPill() {
    if (!el.apiPill) return;
    el.apiPill.classList.toggle('is-syncing', apiOnline === null);
    el.apiPill.classList.toggle('is-local', apiOnline === false);
    el.apiText.textContent = apiOnline === null ? 'POKÉAPI · …'
      : (apiOnline ? 'POKÉAPI · EN VIVO' : 'SIN CONEXIÓN · LOCAL');
    el.apiPill.title = apiOnline === false
      ? 'No hay conexión con PokéAPI: se muestran los datos locales'
      : 'Datos en vivo de PokéAPI';
    updateCardSource();
  }

  function setCardSource(kind) {
    state.cardLive = kind;
    updateCardSource();
  }

  function updateCardSource() {
    if (!el.cardSource) return;
    var corrupt = state.selectedId === 0;
    var kind = state.cardLive;
    el.cardSource.classList.toggle('is-loading', !corrupt && kind === 'loading');
    el.cardSource.classList.toggle('is-live', !corrupt && kind === 'live');
    el.cardSource.classList.toggle('is-local', !corrupt && kind === 'local');
    el.cardSource.classList.toggle('is-corrupt', corrupt);
    var label = el.cardSource.querySelector('span');
    if (!label) return;
    if (corrupt) label.textContent = 'ERROR · DATOS CORRUPTOS';
    else if (kind === 'loading') label.textContent = 'POKÉAPI · CONSULTANDO…';
    else if (kind === 'live') label.textContent = 'POKÉAPI · EN VIVO';
    else label.textContent = apiOnline === false ? 'POKÉAPI · MODO LOCAL' : 'POKÉAPI · CACHÉ LOCAL';
  }

  /* ───────────── Ficha de la Pokédex ───────────── */
  function renderCard(entry, opts) {
    opts = opts || {};
    var instant = !!opts.instant;
    var liveUpdate = !!opts.liveUpdate;
    var id = entry.id, num = pad3(id);
    var prevId = Number(el.phoneCard.dataset.id || -1);
    var sameMon = prevId === id;
    var corrupt = !!entry.corrupt;

    el.phoneCard.dataset.id = String(id);
    el.phoneCard.classList.toggle('is-glitch', corrupt);
    el.dexStage.classList.toggle('is-glitch', corrupt);
    el.cardEntry.textContent = num;
    el.cardWatermark.textContent = num;
    el.dexCounterTop.textContent = corrupt ? '??? / 151' : num + ' / 151';

    if (!(liveUpdate && sameMon && el.cardName.dataset.value === entry.name)) {
      el.cardName.dataset.value = entry.name;
      KPD.scramble(el.cardName, entry.name, { duration: instant || liveUpdate ? 0 : 380 });
    }
    if (!(liveUpdate && sameMon)) {
      KPD.scramble(el.dexNumber, num, { duration: instant ? 0 : 340 });
    }

    var genusUpper = String(entry.genus || 'Pokémon').toUpperCase();
    if (!(liveUpdate && sameMon && el.cardGenus.dataset.value === genusUpper)) {
      el.cardGenus.dataset.value = genusUpper;
      KPD.scramble(el.cardGenus, genusUpper, { duration: instant ? 0 : (liveUpdate && sameMon ? 240 : 440) });
    }

    if (!(liveUpdate && sameMon && el.cardDesc.dataset.value === entry.desc)) {
      el.cardDesc.dataset.value = entry.desc;
      var dur = instant ? 0 : (liveUpdate && sameMon ? 280 : KPD.clamp(320 + String(entry.desc || '').length * 3, 360, 640));
      KPD.scramble(el.cardDesc, entry.desc, { duration: dur });
    }

    var th = '';
    (entry.types || []).forEach(function (t) {
      var color = KPD.typeColor(t);
      if (!/^#[0-9a-fA-F]{3,8}$/.test(color)) color = '#8f8b83';
      th += '<span class="type-chip" style="--tc:' + color + '"><i></i>' + KPD.esc(KPD.typeName(t)) + '</span>';
    });
    el.cardTypes.innerHTML = th;

    el.cardHeight.textContent = KPD.fmtHeight(entry.height);
    el.cardWeight.textContent = KPD.fmtWeight(entry.weight);
    el.cardHabitat.textContent = KPD.habitatName(entry.habitat);
    if (el.cardVer) el.cardVer.textContent = KPD.versionName(entry.ver) || 'Pokédex local';

    var sh = '';
    var pcts = [];
    for (var s = 0; s < 6; s++) {
      var v = Math.round(Number(entry.stats && entry.stats[s]) || 0);
      var pct = KPD.clamp(Math.round(v / 255 * 100), 1, 100);
      pcts.push(pct);
      var high = v >= 130 ? ' is-max' : '';
      sh += '<div class="stat' + high + '" style="--w:0%">' +
        '<span class="stat__label mono">' + KPD.STAT_LABELS[s] + '</span>' +
        '<span class="stat__track"><i class="stat__fill"></i></span>' +
        '<span class="stat__val dot">' + v + '</span></div>';
    }
    el.cardStats.innerHTML = sh;
    void el.cardStats.offsetWidth;
    var rows = el.cardStats.querySelectorAll('.stat');
    for (var r = 0; r < rows.length; r++) rows[r].style.setProperty('--w', pcts[r] + '%');

    el.dexStage.setAttribute('aria-label', corrupt ? 'Partículas corruptas formando a MissingNo.' : 'Partículas formando a ' + entry.name);
    if (el.cryBtn) el.cryBtn.title = corrupt ? 'Grito corrupto sintetizado (Web Audio)' : 'Escuchar el grito original de este Pokémon';
    document.title = num + ' ' + entry.name + ' — Kanto Particle Dex';

    if (!instant && sameMon) {
      el.phoneCard.classList.remove('is-pulsing');
      void el.phoneCard.offsetWidth;
      el.phoneCard.classList.add('is-pulsing');
      clearTimeout(el.phoneCard._pulseTimer);
      el.phoneCard._pulseTimer = setTimeout(function () { el.phoneCard.classList.remove('is-pulsing'); }, 700);
    }
  }

  function setDexLoader(show) {
    if (!el.dexLoader) return;
    el.dexLoader.hidden = !show;
  }

  function updateFallbackStage() {
    if (!fallbackImgs) return;
    if (fallbackImgs.dexStage) {
      if (state.selectedId === 0) {
        var art = getMissingArtURL();
        if (art) fallbackImgs.dexStage.src = art;
      } else {
        var entry = DATA[state.selectedId - 1];
        if (entry) fallbackImgs.dexStage.src = entry.art;
      }
    }
    if (typeof refreshFallbackHero === 'function') refreshFallbackHero();
    if (typeof refreshFallbackFinal === 'function') refreshFallbackFinal();
  }

  /* Peticiones en vivo compartidas: la precarga y la selección no duplican llamadas */
  function requestLive(id, force) {
    id = Number(id);
    if (!id || id < 1 || id > KPD.TOTAL) return Promise.reject(new Error('id no válido'));
    if (!force && state.liveData[id]) return Promise.resolve(state.liveData[id]);
    if (liveRequests[id]) return liveRequests[id];
    if (!KPD.api || typeof KPD.api.fetchLive !== 'function') return Promise.reject(new Error('sin api'));
    var p = KPD.api.fetchLive(id).then(function (entry) {
      delete liveRequests[id];
      if (entry) state.liveData[id] = entry;
      return entry;
    }, function (err) {
      delete liveRequests[id];
      throw err;
    });
    liveRequests[id] = p;
    return p;
  }

  function cancelPrefetch(id) {
    if (prefetchTimers[id]) { clearTimeout(prefetchTimers[id]); delete prefetchTimers[id]; }
  }

  function prefetchLive(id, delay) {
    id = Number(id);
    if (!id || id < 1 || id > KPD.TOTAL) return;
    if (apiOnline === false) return;
    if (state.liveData[id] || liveRequests[id] || prefetchTimers[id]) return;
    prefetchTimers[id] = setTimeout(function () {
      delete prefetchTimers[id];
      if (apiOnline === false || state.liveData[id] || liveRequests[id]) return;
      requestLive(id, false).catch(function () { /* silencioso: se reintentará al seleccionar */ });
    }, delay == null ? 170 : delay);
  }

  /* Precarga del resultado activo de la búsqueda: una sola petición pendiente a la vez */
  function prefetchActive(id) {
    id = Number(id);
    if (!id || id < 1 || id > KPD.TOTAL) return;
    if (apiOnline === false) return;
    if (state.liveData[id] || liveRequests[id]) return;
    if (searchPrefetch.id === id && searchPrefetch.timer) return;
    clearTimeout(searchPrefetch.timer);
    searchPrefetch.id = id;
    searchPrefetch.timer = setTimeout(function () {
      searchPrefetch.timer = 0;
      if (apiOnline === false || state.liveData[id] || liveRequests[id]) return;
      requestLive(id, false).catch(function () { /* silencioso */ });
    }, 190);
  }

  function refreshLive(id) {
    if (!KPD.api || typeof KPD.api.fetchLive !== 'function') { setCardSource('local'); return; }
    var token = ++liveToken;
    /* Si la precarga ya trajo los datos en vivo, se muestran al instante y sin duplicar la petición */
    if (state.liveData[id]) {
      state.currentEntry = state.liveData[id];
      setCardSource('live');
      return;
    }
    setCardSource('loading');
    requestLive(id, false).then(function (entry) {
      if (token !== liveToken || id !== state.selectedId) return;
      state.liveData[id] = entry;
      state.currentEntry = entry;
      setCardSource('live');
      renderCard(entry, { liveUpdate: true });
    }).catch(function () {
      if (token !== liveToken || id !== state.selectedId) return;
      setCardSource('local');
    });
  }

  function selectPokemon(id, opts) {
    opts = opts || {};
    id = KPD.clamp(Math.round(Number(id) || 1), 1, KPD.TOTAL);
    var entry = state.liveData[id] || DATA[id - 1];
    if (!entry) return;
    stopGlitchSound();
    state.selectedId = id;
    state.currentEntry = entry;
    saveLast();
    renderCard(entry, { instant: !!opts.instant, liveUpdate: false });
    setCardSource(state.liveData[id] ? 'live' : 'local');
    updateFallbackStage();
    if (!opts.initial && !opts.restore) syncShareUrl(true);
    if (opts.initial) return;

    if (opts.scroll && state.zone !== 'pokedex') scrollToSection('pokedex');
    if (state.zone === 'pokedex' && engine) {
      showDexCloud(id, { stagger: 0.44, energy: 1.5 });
    }
    refreshLive(id);
  }

  function selectMissing(opts) {
    opts = opts || {};
    stopGlitchSound();
    liveToken++;
    state.selectedId = 0;
    state.currentEntry = MISSING_ENTRY;
    saveLast();
    renderCard(MISSING_ENTRY, { instant: !!opts.instant, liveUpdate: false });
    setCardSource('local');
    updateFallbackStage();
    if (!opts.initial && !opts.restore) syncShareUrl(true);
    if (opts.initial) return;

    if (opts.scroll && state.zone !== 'pokedex') scrollToSection('pokedex');
    if (state.zone === 'pokedex' && engine) showDexCloud(0, { stagger: 0.5, energy: 2 });
  }

  function stepPokemon(delta) {
    var next;
    if (!state.selectedId) next = delta > 0 ? 1 : KPD.TOTAL;
    else next = ((state.selectedId - 1 + delta) % KPD.TOTAL + KPD.TOTAL) % KPD.TOTAL + 1;
    selectPokemon(next, {});
  }

  function randomPokemon() {
    var id = state.selectedId;
    var guard = 0;
    while (id === state.selectedId && guard++ < 20) {
      id = Math.floor(Math.random() * KPD.TOTAL) + 1;
    }
    selectPokemon(id, {});
  }

  function stopGlitchSound() {
    if (!glitchAudio) return;
    var g = glitchAudio;
    glitchAudio = null;
    clearTimeout(g.timer);
    try { g.stop(); } catch (err) { /* noop */ }
    try { g.close(); } catch (err2) { /* noop */ }
    el.cryBtn.classList.remove('is-playing');
  }

  /* «Grito» de MissingNo.: chirrido cuadrado sintetizado con Web Audio */
  function playGlitchCry() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { showToast('GRITO NO DISPONIBLE'); return; }
    var ctx;
    try { ctx = new AC(); } catch (err) { showToast('GRITO NO DISPONIBLE'); return; }
    el.cryBtn.classList.add('is-playing');
    var now = ctx.currentTime;
    var master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.2, now + 0.02);
    master.gain.setValueAtTime(0.2, now + 0.56);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.76);
    master.connect(ctx.destination);
    var osc = ctx.createOscillator();
    osc.type = 'square';
    var freqs = [140, 880, 110, 1320, 220, 60, 990, 330, 1760, 90, 440, 2090];
    for (var i = 0; i < 28; i++) {
      osc.frequency.setValueAtTime(freqs[Math.floor(Math.random() * freqs.length)] * (0.8 + Math.random() * 0.4), now + i * 0.026);
    }
    osc.connect(master);
    osc.start(now);
    osc.stop(now + 0.78);
    var done = false;
    var timer = 0;
    var finish = function () {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (glitchAudio && glitchAudio.ctx === ctx) glitchAudio = null;
      if (!currentAudio) el.cryBtn.classList.remove('is-playing');
      try { ctx.close(); } catch (errC) { /* noop */ }
    };
    timer = setTimeout(finish, 900);
    osc.onended = finish;
    glitchAudio = {
      ctx: ctx, timer: timer,
      stop: function () { try { osc.stop(); } catch (errS) { /* noop */ } if (!currentAudio) el.cryBtn.classList.remove('is-playing'); },
      close: function () { try { ctx.close(); } catch (errX) { /* noop */ } }
    };
    if (ctx.state === 'suspended' && ctx.resume) {
      try { ctx.resume(); } catch (errR) { /* noop */ }
    }
  }

  function playCry() {
    stopGlitchSound();
    if (currentAudio) {
      try { currentAudio.pause(); } catch (err) { /* noop */ }
      currentAudio = null;
      el.cryBtn.classList.remove('is-playing');
    }
    if (state.selectedId === 0) { playGlitchCry(); return; }
    var entry = state.currentEntry || DATA[state.selectedId - 1];
    var url = entry && entry.cry;
    if (!url) { showToast('GRITO NO DISPONIBLE'); return; }
    var audio = new Audio(url);
    currentAudio = audio;
    el.cryBtn.classList.add('is-playing');
    var done = function () {
      if (currentAudio === audio) currentAudio = null;
      if (!glitchAudio) el.cryBtn.classList.remove('is-playing');
    };
    audio.addEventListener('ended', done);
    audio.addEventListener('error', function () {
      done();
      showToast('NO SE PUDO REPRODUCIR EL GRITO');
    });
    var pr;
    try { pr = audio.play(); } catch (err2) { done(); showToast('NO SE PUDO REPRODUCIR EL GRITO'); return; }
    if (pr && pr.catch) pr.catch(function () { done(); showToast('PULSA DE NUEVO PARA OÍR EL GRITO'); });
  }

  /* ───────────── Scroll, zonas y navegación ───────────── */
  var ZONE_SECTION = { hero: 'inicio', pokedex: 'pokedex', coleccion: 'coleccion', final: 'origen' };
  var ZONE_INDEX = { hero: '01', pokedex: '02', coleccion: '03', final: '04' };

  function absTop(node) {
    return node.getBoundingClientRect().top + (window.pageYOffset || window.scrollY || 0);
  }

  function computeZone() {
    var y = window.pageYOffset || window.scrollY || 0;
    var vh = window.innerHeight || 800;
    var pTop = absTop(el.sections.pokedex);
    var cTop = absTop(el.sections.coleccion);
    var fTop = absTop(el.sections.origen);
    if (y + vh * 0.7 >= fTop) return 'final';
    var probe = y + vh * 0.5;
    if (probe >= cTop) return 'coleccion';
    if (probe >= pTop) return 'pokedex';
    return 'hero';
  }

  function updateProgress() {
    var doc = document.documentElement;
    var max = (doc.scrollHeight || 0) - (window.innerHeight || 0);
    var y = window.pageYOffset || window.scrollY || 0;
    var p = max > 0 ? KPD.clamp(y / max, 0, 1) : 0;
    if (el.pageProgress) el.pageProgress.style.width = (p * 100).toFixed(1) + '%';
  }

  function onScroll() {
    if (scrollRaf) return;
    scrollRaf = true;
    requestAnimationFrame(function () {
      scrollRaf = false;
      updateProgress();
      setZone(computeZone());
    });
  }

  function updateNav(zone) {
    var sectionId = ZONE_SECTION[zone];
    var items = document.querySelectorAll('.side-nav [data-nav], .dock [data-nav]');
    for (var i = 0; i < items.length; i++) {
      var active = items[i].getAttribute('data-nav') === sectionId;
      items[i].classList.toggle('is-active', active);
      if (active) items[i].setAttribute('aria-current', 'true');
      else items[i].removeAttribute('aria-current');
    }
  }

  function setZone(zone, force) {
    if (!force && state.zone === zone) return;
    var prev = state.zone;
    state.zone = zone;
    html.setAttribute('data-zone', zone === 'final' ? 'final' : zone);
    el.pageIndexNum.textContent = ZONE_INDEX[zone] || '01';
    updateNav(zone);
    updateMetaTheme();
    if (zone !== 'final') endHold(true);
    /* Si el foco había quedado en una ficha de la colección al subir a la Pokédex,
       lo pasamos al escenario para que las flechas cambien de Pokémon */
    if (zone === 'pokedex' && el.monGrid && document.activeElement &&
        document.activeElement !== document.body && el.monGrid.contains(document.activeElement)) {
      focusDexStage();
    }
    applyZoneScene(zone, prev);
  }

  function scrollToSection(id) {
    var target = (el.sections && el.sections[id]) || $(id);
    if (!target) return;
    var top = id === 'inicio' ? 0 : Math.round(absTop(target));
    try {
      window.scrollTo({ top: top, behavior: REDUCED ? 'auto' : 'smooth' });
    } catch (err) {
      window.scrollTo(0, top);
    }
    /* Conservamos ?p=25 al movernos entre secciones para que el enlace siga sirviendo */
    try { window.history.replaceState(null, '', urlWithHash('#' + id)); } catch (err2) { /* file:// */ }
  }

  /* Deja el foco en el escenario de la Pokédex tras elegir una ficha (las flechas
     siguen cambiando de Pokémon en vez de recorrer la cuadrícula que quedó arriba) */
  function focusDexStage() {
    if (!el.dexStage) return;
    try { el.dexStage.focus({ preventScroll: true }); }
    catch (err) { try { el.dexStage.focus(); } catch (err2) { /* noop */ } }
  }

  /* ───────────── Colección: filtros y fichas ───────────── */
  function updateCollectionCount() {
    if (!el.collectionCount) return;
    var txt = 'MOSTRANDO ' + state.visibleCount + ' / ' + DATA.length;
    if (state.filter !== 'all') txt += ' · ' + KPD.typeName(state.filter).toUpperCase();
    el.collectionCount.textContent = txt;
  }

  /* Tabindex itinerante («roving tabindex») para recorrer la cuadrícula con flechas */
  function visibleTiles() {
    if (!el.monGrid) return [];
    var all = el.monGrid.querySelectorAll('.mon-tile');
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (!all[i].classList.contains('is-hidden')) out.push(all[i]);
    }
    return out;
  }

  function setRovingTile(tile) {
    if (!el.monGrid) return;
    var tiles = el.monGrid.querySelectorAll('.mon-tile');
    for (var i = 0; i < tiles.length; i++) tiles[i].tabIndex = tiles[i] === tile ? 0 : -1;
  }

  function ensureRovingTile() {
    if (!el.monGrid) return;
    var current = el.monGrid.querySelector('.mon-tile[tabindex="0"]');
    if (current && !current.classList.contains('is-hidden')) return;
    var tiles = el.monGrid.querySelectorAll('.mon-tile');
    for (var i = 0; i < tiles.length; i++) tiles[i].tabIndex = -1;
    var vis = visibleTiles();
    if (vis.length) vis[0].tabIndex = 0;
  }

  function buildCollection() {
    if (!el.monGrid || !DATA.length) return;

    var counts = {};
    DATA.forEach(function (d) {
      (d.types || []).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
    });
    var list = [{ key: 'all', label: 'Todos', count: DATA.length, color: null }];
    KPD.TYPE_ORDER.forEach(function (t) {
      if (counts[t]) list.push({ key: t, label: KPD.typeName(t), count: counts[t], color: KPD.typeColor(t) });
    });
    Object.keys(counts).forEach(function (t) {
      if (KPD.TYPE_ORDER.indexOf(t) === -1) list.push({ key: t, label: KPD.typeName(t), count: counts[t], color: KPD.typeColor(t) });
    });

    var fh = '';
    list.forEach(function (f, i) {
      fh += '<button class="filter-chip' + (i === 0 ? ' is-active' : '') + '" type="button" data-filter="' + KPD.esc(f.key) +
        '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '"' + (f.color ? ' style="--tc:' + f.color + '"' : '') + '>' +
        (f.color ? '<i aria-hidden="true"></i>' : '') + KPD.esc(f.label) +
        ' <span class="filter-chip__n">' + f.count + '</span></button>';
    });
    el.filters.innerHTML = fh;

    var frag = document.createDocumentFragment();
    var tiles = [];
    DATA.forEach(function (d) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mon-tile';
      btn.tabIndex = -1;
      btn.dataset.id = String(d.id);
      btn.dataset.types = (d.types || []).join(' ');
      btn.setAttribute('aria-label', 'Ver a ' + d.name + ' en la Pokédex');
      var dots = '';
      (d.types || []).forEach(function (t) {
        dots += '<i class="type-dot" style="--tc:' + KPD.typeColor(t) + '"></i>';
      });
      btn.innerHTML =
        '<span class="mon-tile__top"><span class="mon-tile__num">' + pad3(d.id) + '</span><span class="mon-tile__arrow" aria-hidden="true">↗</span></span>' +
        '<span class="mon-tile__art"><canvas aria-hidden="true"></canvas></span>' +
        '<span class="mon-tile__body">' +
          '<span class="mon-tile__name-row"><span class="mon-tile__name">' + KPD.esc(d.name) + '</span>' +
          '<span class="mon-tile__types">' + dots + '</span></span>' +
          '<span class="mon-tile__desc">' + KPD.esc(d.desc) + '</span>' +
        '</span>';
      tiles.push(btn);
      frag.appendChild(btn);
    });
    el.monGrid.appendChild(frag);

    tiles.forEach(function (btn) {
      var canvas = btn.querySelector('canvas');
      if (canvas && KPD.thumbs) KPD.thumbs.attach(btn, canvas, Number(btn.dataset.id));
    });
    if (tiles.length) tiles[0].tabIndex = 0;
    state.visibleCount = DATA.length;
    updateCollectionCount();
  }

  function applyFilter(type) {
    if (!el.monGrid) return;
    state.filter = type;
    var chips = el.filters.querySelectorAll('.filter-chip');
    for (var c = 0; c < chips.length; c++) {
      var on = chips[c].dataset.filter === type;
      chips[c].classList.toggle('is-active', on);
      chips[c].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var tiles = el.monGrid.querySelectorAll('.mon-tile[data-id]');
    var shown = 0;
    var animate = [];
    for (var i = 0; i < tiles.length; i++) {
      var tile = tiles[i];
      if (tile.classList.contains('mon-tile--missing')) {
        /* MissingNo. se cuela en cualquier filtro: nunca se oculta */
        tile.classList.remove('is-hidden');
        continue;
      }
      var wasHidden = tile.classList.contains('is-hidden');
      var show = type === 'all' || (' ' + tile.dataset.types + ' ').indexOf(' ' + type + ' ') !== -1;
      tile.classList.toggle('is-hidden', !show);
      if (show) {
        shown++;
        if (wasHidden && !REDUCED && tile.animate && animate.length < 28) animate.push(tile);
      }
    }
    state.visibleCount = shown;
    updateCollectionCount();
    ensureRovingTile();
    for (var a = 0; a < animate.length; a++) {
      try {
        animate[a].animate(
          [{ opacity: 0, transform: 'translateY(10px) scale(0.97)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }],
          { duration: 380, delay: Math.min(a * 14, 280), easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', fill: 'backwards' }
        );
      } catch (err) { /* sin WAAPI */ }
    }
    if (typeof KPD.thumbs !== 'undefined' && KPD.thumbs.refresh) KPD.thumbs.refresh();
  }

  /* ───────────── MissingNo. (guiño) ───────────── */
  function drawMissingCanvas(canvas) {
    if (!canvas) return;
    var w = canvas.clientWidth || 160, h = canvas.clientHeight || 118;
    if (!w || !h) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var rnd = KPD.rng(20000421);
    var dark = state.theme === 'dark';
    var palette = dark
      ? ['#d6d4e0', '#efedf5', '#a6a3b3', '#807d89', '#ff4a4d', '#c3b1f0']
      : ['#4c4b57', '#6c6b78', '#8f8e9c', '#b9b7c4', '#d71920', '#7c6bb0'];
    var s = Math.min(w, h) / 1.74;
    var cell = 5;
    for (var i = 0; i < 380; i++) {
      var u = (rnd() + rnd() + rnd() - 1.5) * 1.05;
      var v = (rnd() + rnd() + rnd() - 1.5) * 1.05;
      if (i % 9 === 0) { u = (rnd() * 2 - 1) * 0.85; v = (rnd() * 2 - 1) * 0.85; }
      var px = w / 2 + u * s * 0.82;
      var py = h / 2 + v * s * 0.82;
      px = Math.round(px / cell) * cell;
      py = Math.round(py / cell) * cell;
      if (i % 17 === 0) px += (rnd() - 0.5) * 22;
      ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
      ctx.globalAlpha = 0.55 + rnd() * 0.4;
      var sz = cell * (rnd() < 0.22 ? 2 : 1) * (0.8 + rnd() * 0.45);
      ctx.fillRect(px, py, sz, sz);
    }
    ctx.globalAlpha = 0.8;
    for (var b = 0; b < 3; b++) {
      ctx.fillStyle = palette[4 + (b % 2 === 0 ? 0 : 1)];
      ctx.fillRect(w * (0.14 + rnd() * 0.45), h * (0.25 + rnd() * 0.5), w * (0.12 + rnd() * 0.24), 2);
    }
    ctx.globalAlpha = 1;
  }

  /* Arte pixelado de MissingNo. (canvas): alimenta la nube de partículas y el respaldo sin WebGL */
  function getMissingArtCanvas() {
    if (missingArtCanvas) return missingArtCanvas;
    var S = 256;
    var cv = document.createElement('canvas');
    cv.width = S; cv.height = S;
    var ctx = cv.getContext('2d');
    var rnd = KPD.rng(20000421);
    var cols = 22, cell = S / cols;
    var pal = ['#e4e2ec', '#c9c7d4', '#a3a1b2', '#7c7a8a'];
    function block(gx, gy, color, w, h) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(gx * cell + 0.7), Math.round(gy * cell + 0.7),
        Math.max(1, Math.round((w || 1) * cell - 1.4)), Math.max(1, Math.round((h || 1) * cell - 1.4)));
    }
    var x, y;
    for (y = 7; y <= 19; y++) {
      for (x = 8; x <= 15; x++) {
        if (rnd() < 0.15) continue;
        block(x, y, pal[Math.floor(rnd() * pal.length)]);
      }
    }
    for (x = 5; x <= 10; x++) block(x, 4, x === 9 || x === 10 ? pal[0] : pal[1]);
    for (y = 5; y <= 8; y++) block(5, y, y === 6 ? pal[0] : pal[1]);
    for (x = 4; x <= 7; x++) block(x, 12, pal[2]);
    for (x = 4; x <= 6; x++) block(x, 13, pal[3]);
    block(16, 10, pal[1]); block(17, 10, pal[0]);
    block(16, 11, pal[2]); block(17, 11, pal[2]);
    block(9, 20, pal[2]); block(10, 20, pal[3]); block(9, 21, pal[3]);
    block(14, 20, pal[2]); block(15, 20, pal[3]); block(14, 21, pal[3]);
    block(11, 14, pal[3], 2, 2);
    for (var b = 0; b < 5; b++) {
      block(3 + Math.floor(rnd() * 8), 5 + Math.floor(rnd() * 15), b % 2 ? '#d71920' : '#7c6bb0', 2 + Math.floor(rnd() * 4), 1);
    }
    for (var k = 0; k < 16; k++) {
      block(Math.floor(rnd() * cols), Math.floor(rnd() * cols), pal[Math.floor(rnd() * pal.length)]);
    }
    block(8, 5, '#d71920'); block(8, 6, '#d71920');
    block(9, 5, '#f4f2f8');
    missingArtCanvas = cv;
    return cv;
  }

  function getMissingCloud() {
    if (missingCloud) return missingCloud;
    if (!KPD.clouds || typeof KPD.clouds.sampleImage !== 'function') return null;
    missingCloud = KPD.clouds.sampleImage(getMissingArtCanvas(), CLOUD_N, 20000421);
    if (missingCloud) missingCloud.source = 'glitch';
    return missingCloud;
  }

  function getMissingArtURL() {
    if (missingArtURL) return missingArtURL;
    try { missingArtURL = getMissingArtCanvas().toDataURL('image/png'); } catch (err) { missingArtURL = ''; }
    return missingArtURL;
  }

  function addMissingTile(scrollTo, silent) {
    if (state.missingAdded) {
      if (scrollTo) {
        var existing = el.monGrid.querySelector('.mon-tile--missing');
        if (existing) existing.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
      }
      return;
    }
    if (!el.monGrid) return;
    state.missingAdded = true;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mon-tile mon-tile--missing is-missing';
    btn.tabIndex = -1;
    btn.dataset.id = '0';
    btn.setAttribute('aria-label', 'MissingNo., el Pokémon glitch');
    btn.innerHTML =
      '<span class="mon-tile__top"><span class="mon-tile__num">000</span><span class="mon-tile__arrow" aria-hidden="true">!</span></span>' +
      '<span class="mon-tile__art"><canvas aria-hidden="true"></canvas></span>' +
      '<span class="mon-tile__body">' +
        '<span class="mon-tile__name-row"><span class="mon-tile__name">MissingNo.</span>' +
        '<span class="mon-tile__types"><i class="type-dot" style="--tc:#8f8b83"></i><i class="type-dot" style="--tc:#d71920"></i></span></span>' +
        '<span class="mon-tile__desc">¿Falta alguno? Casi. Este glitch se coló entre las 151 casillas y la Pokédex prefiere no mirarlo directamente.</span>' +
      '</span>';
    var canvas = btn.querySelector('canvas');
    btn.addEventListener('click', function () {
      btn.classList.remove('is-glitching');
      void btn.offsetWidth;
      btn.classList.add('is-glitching');
      showToast('MISSINGNO. · Nº 000 · DATOS CORRUPTOS', 2800);
      setRovingTile(btn);
      selectMissing({ scroll: true });
      focusDexStage();
    });
    el.monGrid.appendChild(btn);
    missingCanvasDraw = function () { drawMissingCanvas(canvas); };
    missingCanvasDraw();
    if (window.ResizeObserver) {
      try { new ResizeObserver(function () { drawMissingCanvas(canvas); }).observe(canvas); } catch (e) { /* noop */ }
    }
    if (!silent) showToast('MISSINGNO. SE HA COLADO EN LA COLECCIÓN', 3200);
    if (scrollTo) {
      setTimeout(function () {
        btn.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
      }, 80);
    }
  }

  /* ───────────── Búsqueda instantánea ───────────── */
  var searchState = { open: false, items: [], active: 0 };
  var searchIndex = [];
  var SEARCH_SUGGEST = [1, 25, 6, 94, 150, 151];

  function buildSearchIndex() {
    searchIndex = DATA.map(function (d) {
      var typeTxt = (d.types || []).map(function (t) { return KPD.typeName(t) + ' ' + t; }).join(' ');
      var blob = KPD.norm([
        d.name, d.en, pad3(d.id), '#' + pad3(d.id), 'n' + pad3(d.id),
        typeTxt, d.genus, d.desc, KPD.habitatName(d.habitat), d.ver
      ].join(' | '));
      var tags = (KPD.tagsFor ? KPD.tagsFor(d.id) : []).map(function (t) { return KPD.norm(t); });
      return { id: d.id, entry: d, blob: blob, tags: tags };
    });
  }

  function suggestions() {
    return SEARCH_SUGGEST.map(function (id) { return { id: id }; });
  }

  /* Coincidencia tolerante para MissingNo.: acepta erratas («missigno», «misingno»),
     prefijos («miss», «missing»), «???», «000», «glitch» o «corrupto» */
  function editDistance(a, b) {
    var m = a.length, n = b.length, prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      for (j = 0; j <= n; j++) prev[j] = cur[j];
    }
    return prev[n];
  }

  function isMissingQuery(raw) {
    var q = KPD.norm(raw);
    if (!q) return false;
    var compact = q.replace(/[\s._-]+/g, '');
    if (!compact) return false;
    if (compact === '0' || compact === '000' || /^\?+$/.test(compact)) return true;
    if (/^(missingno|missing|glitch|glitche|corrupto|corrupta|error|casi)$/.test(compact)) return true;
    if (compact.length >= 3 && 'missingno'.indexOf(compact) === 0) return true;
    if (compact.length >= 5 && 'glitch'.indexOf(compact) === 0) return true;
    if (compact.length >= 5 && Math.abs(compact.length - 9) <= 2 && editDistance(compact, 'missingno') <= 2) return true;
    return false;
  }

  function runSearch(raw) {
    var q = KPD.norm(raw);
    if (!q) return { items: suggestions(), meta: 'DESTACADOS' };
    if (isMissingQuery(raw)) return { items: [{ missing: true }], meta: '??? · Nº 000' };

    var num = q.replace(/^(n[ºo°.]*|#)\s*/, '').replace(/\s+/g, '');
    if (/^\d+$/.test(num)) {
      var digits = num.replace(/^0+(?=\d)/, '');
      if (digits === '0') return { items: [{ missing: true }], meta: '??? · Nº 000' };
      var arr = [];
      for (var i = 0; i < searchIndex.length && arr.length < 60; i++) {
        var it = searchIndex[i];
        var p = pad3(it.id);
        if (p.indexOf(digits) === 0 || String(it.id) === digits) arr.push({ id: it.id });
      }
      return {
        items: arr,
        meta: arr.length ? (arr.length + (arr.length === 1 ? ' RESULTADO' : ' RESULTADOS')) : 'SIN RESULTADOS'
      };
    }

    var tokens = q.split(' ').filter(function (t) {
      return t && t !== 'tipo' && t !== 'pokemon' && t !== 'n';
    });
    if (!tokens.length) return { items: suggestions(), meta: 'DESTACADOS' };

    var scored = [];
    for (var s = 0; s < searchIndex.length; s++) {
      var item = searchIndex[s];
      var ok = true;
      for (var k = 0; k < tokens.length; k++) {
        var tok = tokens[k];
        if (item.blob.indexOf(tok) !== -1) continue;
        /* Las etiquetas («legendario», «inicial», «fósil»…) se comparan por prefijo de palabra
           para que «legendario» no arrastre a «pseudo-legendario» */
        var hitTag = false;
        for (var g = 0; g < item.tags.length; g++) {
          if (item.tags[g].indexOf(tok) === 0) { hitTag = true; break; }
        }
        if (!hitTag) { ok = false; break; }
      }
      if (!ok) continue;
      var nm = KPD.norm(item.entry.name);
      var en = KPD.norm(item.entry.en || '');
      var score = 3;
      if (nm === q || en === q) score = -2;
      else if (nm.indexOf(q) === 0 || en.indexOf(q) === 0) score = -1;
      else if (nm.indexOf(q) !== -1 || en.indexOf(q) !== -1) score = 0;
      scored.push({ id: item.id, score: score + item.id * 0.001 });
    }
    scored.sort(function (a, b) { return a.score - b.score; });
    var limited = scored.slice(0, 60).map(function (s2) { return { id: s2.id }; });
    return {
      items: limited,
      meta: scored.length ? (scored.length + (scored.length === 1 ? ' RESULTADO' : ' RESULTADOS')) : 'SIN RESULTADOS'
    };
  }

  function setActiveSearch(i, noScroll) {
    var n = searchState.items.length;
    if (!n) return;
    i = ((i % n) + n) % n;
    searchState.active = i;
    var nodes = el.searchResults.children;
    for (var k = 0; k < nodes.length; k++) {
      var on = k === i;
      nodes[k].classList.toggle('is-active', on);
      nodes[k].setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) {
        el.searchInput.setAttribute('aria-activedescendant', nodes[k].id);
        if (!noScroll && nodes[k].scrollIntoView) nodes[k].scrollIntoView({ block: 'nearest' });
      }
    }
    var activeItem = searchState.items[i];
    if (activeItem && activeItem.id) prefetchActive(activeItem.id);
  }

  function renderSearch(raw) {
    var res = runSearch(raw);
    searchState.items = res.items;
    searchState.active = 0;
    el.searchMeta.textContent = res.meta;
    if (!res.items.length) {
      el.searchResults.innerHTML = '';
      el.searchResults.hidden = true;
      el.searchEmpty.hidden = false;
      el.searchInput.removeAttribute('aria-activedescendant');
      return;
    }
    el.searchEmpty.hidden = true;
    el.searchResults.hidden = false;
    var qTokens = KPD.norm(raw).split(' ').filter(function (t) {
      return t && t !== 'tipo' && t !== 'pokemon' && t !== 'n';
    });
    var out = '';
    res.items.forEach(function (it, idx) {
      var active = idx === 0;
      if (it.missing) {
        out += '<li class="search__item' + (active ? ' is-active' : '') + '" id="sr-missing" role="option" aria-selected="' + active + '" data-missing="1">' +
          '<span class="search__num dot">???</span>' +
          '<span class="search__info"><span class="search__name">MissingNo.</span>' +
          '<span class="search__sub">Pokémon glitch · Nº 000 · Se coló en la colección</span></span>' +
          '<span class="search__type" style="--tc:#8f8b83"></span>' +
          '<span class="search__go" aria-hidden="true">↵</span></li>';
        return;
      }
      var d = state.liveData[it.id] || DATA[it.id - 1];
      var t0 = (d.types && d.types[0]) || 'normal';
      var sub = KPD.typeName(t0) + ' · ' + d.genus;
      /* Si la consulta coincide con una etiqueta, la mostramos para explicar el resultado */
      if (qTokens.length) {
        var tags = KPD.tagsFor ? KPD.tagsFor(d.id) : [];
        var shown = '';
        for (var tg = 0; tg < tags.length && !shown; tg++) {
          var ntg = KPD.norm(tags[tg]);
          for (var tk = 0; tk < qTokens.length; tk++) {
            if (ntg.indexOf(qTokens[tk]) === 0) { shown = KPD.tagLabel(tags[tg]); break; }
          }
        }
        if (shown && sub.indexOf(shown) === -1) sub += ' · ' + shown;
      }
      out += '<li class="search__item' + (active ? ' is-active' : '') + '" id="sr-' + d.id + '" role="option" aria-selected="' + active + '" data-id="' + d.id + '">' +
        '<span class="search__num dot">' + pad3(d.id) + '</span>' +
        '<span class="search__info"><span class="search__name">' + KPD.esc(d.name) + '</span>' +
        '<span class="search__sub">' + KPD.esc(sub) + '</span></span>' +
        '<span class="search__type" style="--tc:' + KPD.typeColor(t0) + '"></span>' +
        '<span class="search__go" aria-hidden="true">↵</span></li>';
    });
    el.searchResults.innerHTML = out;
    setActiveSearch(0, true);
  }

  function isMobileSearch() {
    return !!(window.matchMedia && window.matchMedia('(max-width: 900px)').matches);
  }

  function openSearch(focus, skipRender) {
    searchState.open = true;
    el.searchForm.classList.add('is-open');
    el.searchBackdrop.classList.add('is-open');
    el.searchPanel.setAttribute('aria-hidden', 'false');
    el.searchInput.setAttribute('aria-expanded', 'true');
    el.searchTrigger.setAttribute('aria-expanded', 'true');
    if (isMobileSearch()) document.body.classList.add('is-locked');
    if (!skipRender) renderSearch(el.searchInput.value);
    if (focus) {
      if (isMobileSearch()) {
        setTimeout(function () { try { el.searchInput.focus(); } catch (err) { /* noop */ } }, 50);
      } else {
        try { el.searchInput.focus(); el.searchInput.select(); } catch (err2) { /* noop */ }
      }
    }
  }

  function closeSearch(blurInput) {
    if (!searchState.open) return;
    var hadMobileFocus = isMobileSearch() && el.searchForm.contains(document.activeElement);
    searchState.open = false;
    clearTimeout(searchPrefetch.timer);
    searchPrefetch.timer = 0;
    el.searchForm.classList.remove('is-open');
    el.searchBackdrop.classList.remove('is-open');
    el.searchPanel.setAttribute('aria-hidden', 'true');
    el.searchInput.setAttribute('aria-expanded', 'false');
    el.searchTrigger.setAttribute('aria-expanded', 'false');
    el.searchInput.value = '';
    el.searchInput.removeAttribute('aria-activedescendant');
    document.body.classList.remove('is-locked');
    if (blurInput) {
      try { el.searchInput.blur(); } catch (err) { /* noop */ }
      /* En móvil devolvemos el foco al botón que abrió la búsqueda */
      if (hadMobileFocus) { try { el.searchTrigger.focus(); } catch (err2) { /* noop */ } }
    }
  }

  function chooseSearchItem(item) {
    if (!item) return;
    clearTimeout(searchPrefetch.timer);
    searchPrefetch.timer = 0;
    closeSearch(true);
    if (item.missing) {
      addMissingTile(false);
      var mnTile = el.monGrid ? el.monGrid.querySelector('.mon-tile--missing') : null;
      if (mnTile) {
        mnTile.classList.remove('is-glitching');
        void mnTile.offsetWidth;
        mnTile.classList.add('is-glitching');
      }
      selectMissing({ scroll: true });
      showToast('MISSINGNO. · Nº 000 · DATOS CORRUPTOS', 2800);
      return;
    }
    selectPokemon(item.id, { scroll: true });
  }

  function bindSearch() {
    /* El panel y el fondo se controlan con clases; ocultamos el atributo hidden inicial */
    el.searchPanel.hidden = false;
    el.searchBackdrop.hidden = false;
    el.searchPanel.setAttribute('aria-hidden', 'true');

    el.searchInput.addEventListener('focus', function () { openSearch(false); });
    el.searchInput.addEventListener('input', function () {
      if (!searchState.open) openSearch(false, true);
      renderSearch(el.searchInput.value);
    });
    el.searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!searchState.open) openSearch(false, false);
        setActiveSearch(searchState.active + 1, false);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!searchState.open) openSearch(false, false);
        setActiveSearch(searchState.active - 1, false);
      } else if (e.key === 'Home' && searchState.open) {
        e.preventDefault(); setActiveSearch(0, false);
      } else if (e.key === 'End' && searchState.open) {
        e.preventDefault(); setActiveSearch(searchState.items.length - 1, false);
      }
    });
    el.searchClear.addEventListener('click', function () {
      el.searchInput.value = '';
      renderSearch('');
      openSearch(true, true);
    });
    el.searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var item = searchState.items[searchState.active] || searchState.items[0];
      chooseSearchItem(item);
    });
    el.searchResults.addEventListener('click', function (e) {
      var li = e.target.closest ? e.target.closest('.search__item') : null;
      if (!li) return;
      var idx = Array.prototype.indexOf.call(el.searchResults.children, li);
      chooseSearchItem(searchState.items[idx]);
    });
    el.searchResults.addEventListener('mouseover', function (e) {
      var li = e.target.closest ? e.target.closest('.search__item') : null;
      if (!li) return;
      var idx = Array.prototype.indexOf.call(el.searchResults.children, li);
      if (idx !== -1 && idx !== searchState.active) setActiveSearch(idx, false);
    });
    el.searchTrigger.addEventListener('click', function () {
      if (searchState.open) closeSearch(true);
      else openSearch(true);
    });
    el.searchBackdrop.addEventListener('click', function () { closeSearch(true); });
    document.addEventListener('pointerdown', function (e) {
      if (!searchState.open) return;
      var t = e.target;
      if ((t && el.searchForm.contains(t)) || (t && el.searchTrigger.contains(t))) return;
      closeSearch(false);
    });

    document.addEventListener('keydown', function (e) {
      var t = e.target || {};
      var tag = (t.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || t.isContentEditable;
      var key = e.key;
      if ((e.metaKey || e.ctrlKey) && !e.altKey && (key === 'k' || key === 'K')) {
        e.preventDefault();
        if (searchState.open && document.activeElement === el.searchInput) closeSearch(true);
        else openSearch(true);
        return;
      }
      if (key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        openSearch(true);
        return;
      }
      if (key === 'Escape') {
        if (searchState.open) { e.preventDefault(); closeSearch(true); }
        return;
      }
      /* En la hoja de búsqueda móvil el tabulador no debe escaparse al fondo */
      if (key === 'Tab' && searchState.open && isMobileSearch()) {
        var ae = document.activeElement;
        if (ae !== el.searchInput && ae !== el.searchClear) {
          e.preventDefault();
          try { el.searchInput.focus(); } catch (errT) { /* noop */ }
        } else if (e.shiftKey && ae === el.searchInput) {
          e.preventDefault();
          try { el.searchClear.focus(); } catch (errT2) { /* noop */ }
        } else if (!e.shiftKey && ae === el.searchClear) {
          e.preventDefault();
          try { el.searchInput.focus(); } catch (errT3) { /* noop */ }
        }
        return;
      }
      if (typing || searchState.open || e.metaKey || e.ctrlKey || e.altKey) return;
      if (state.zone === 'pokedex') {
        if (key === 'ArrowLeft') { e.preventDefault(); stepPokemon(-1); }
        else if (key === 'ArrowRight') { e.preventDefault(); stepPokemon(1); }
        else if (key === 'r' || key === 'R') { e.preventDefault(); randomPokemon(); }
      }
    });
  }

  /* ───────────── Nubes y escena ───────────── */
  function cacheCloud(id, cloud) {
    if (!cloudCache[id]) cacheOrder.push(id);
    cloudCache[id] = cloud;
    if (cacheOrder.length > 56) {
      var old = cacheOrder.shift();
      if (old !== state.selectedId) delete cloudCache[old];
    }
  }

  function loadArtOnce(id, cb) {
    if (cloudCache[id]) { cb(cloudCache[id]); return; }
    if (artWaiters[id]) { artWaiters[id].push(cb); return; }
    artWaiters[id] = [cb];
    KPD.clouds.loadArtCloud(id, CLOUD_N, 1000 + id * 7919, function (cloud) {
      var waiters = artWaiters[id] || [];
      delete artWaiters[id];
      if (cloud) cacheCloud(id, cloud);
      for (var i = 0; i < waiters.length; i++) {
        try { waiters[i](cloud); } catch (err) { /* noop */ }
      }
    });
  }

  function getTextCloud() {
    if (!textCloud) {
      textCloud = KPD.clouds.sampleText('151', CLOUD_N, { seed: 151151, weight: 650, size: 344, fill: 1.05 });
      if (!textCloud) textCloud = KPD.clouds.thumbCloud(151, CLOUD_N, 151);
    }
    return textCloud;
  }

  /* Morfismo con respaldo inmediato: pinta la nube local y, si llega el arte
     oficial en vivo, la refina con un pequeño reajuste */
  function morphMonWithLive(id, key, opts, isAlive, onSettled) {
    if (!engine) { if (onSettled) onSettled(false); return; }
    opts = opts || {};
    var stagger = opts.stagger == null ? 0.46 : opts.stagger;
    var energy = opts.energy == null ? 1.5 : opts.energy;
    var scatter = !!opts.scatter;
    var resetDust = opts.resetDust !== false;
    var live = cloudCache[id];
    if (live) {
      engine.morphTo(live, { stagger: stagger, energy: energy, scatter: scatter, resetDust: resetDust, key: key });
      if (onSettled) onSettled(true);
      return;
    }
    var fb = KPD.clouds.thumbCloud(id, CLOUD_N, id * 131 + 7);
    if (fb) {
      engine.morphTo(fb, { stagger: stagger, energy: energy, scatter: scatter, resetDust: resetDust, key: key });
    }
    loadArtOnce(id, function (cloud) {
      if (!isAlive()) return;
      if (cloud) {
        engine.morphTo(cloud, { stagger: 0.15, energy: 0.22, soft: true, key: key });
        if (onSettled) onSettled(true);
      } else if (onSettled) onSettled(false);
    });
  }

  function showDexCloud(id, opts) {
    if (!engine) return;
    opts = opts || {};
    var token = ++dexCloudToken;
    if (id === 0) {
      clearTimeout(loaderTimer);
      setDexLoader(false);
      var glitchCloud = getMissingCloud();
      if (glitchCloud) {
        engine.morphTo(glitchCloud, {
          stagger: opts.stagger == null ? 0.5 : opts.stagger,
          energy: 2.05,
          scatter: !!opts.scatter,
          resetDust: true,
          key: 'missingno'
        });
      }
      return;
    }
    setDexLoader(!cloudCache[id] && apiOnline !== false);
    clearTimeout(loaderTimer);
    morphMonWithLive(id, KPD.monKey(id), {
      stagger: opts.stagger == null ? 0.44 : opts.stagger,
      energy: opts.energy == null ? 1.5 : opts.energy,
      scatter: !!opts.scatter,
      resetDust: true
    }, function () {
      return token === dexCloudToken && state.zone === 'pokedex' && state.selectedId === id;
    }, function () {
      if (token !== dexCloudToken) return;
      clearTimeout(loaderTimer);
      setDexLoader(false);
    });
    if (!cloudCache[id]) {
      loaderTimer = setTimeout(function () {
        if (token === dexCloudToken) setDexLoader(false);
      }, 3600);
    }
  }

  function applyZoneScene(zone, prev) {
    var wasHidden = prev === 'coleccion' || prev === null || prev === undefined;
    if (zone === 'hero') {
      if (engine) {
        engine.setVisible(true);
        engine.setStars(false);
        engine.setAnchor(el.heroStage, wasHidden);
        engine.setDark(state.theme === 'dark');
        engine.setDust(0);
      }
      if (el.canvas) el.canvas.classList.remove('is-hidden');
      setDexLoader(false);
      showHeroIndex(state.heroIndex, { scatter: false, instant: prev === null });
      if (!REDUCED) scheduleHero(prev === null ? 2700 : 5200);
      refreshFallbackHero();
    } else if (zone === 'pokedex') {
      clearTimeout(heroTimer);
      heroTimer = 0;
      if (engine) {
        engine.setVisible(true);
        engine.setStars(false);
        engine.setAnchor(el.dexStage, wasHidden);
        engine.setDark(state.theme === 'dark');
        engine.setDust(0);
        showDexCloud(state.selectedId, { stagger: 0.46, energy: 1.5, scatter: wasHidden });
      }
      if (el.canvas) el.canvas.classList.remove('is-hidden');
      refreshFallbackHero();
    } else if (zone === 'coleccion') {
      if (engine) { engine.setVisible(false); engine.setStars(false); engine.setDust(0); }
      if (el.canvas) el.canvas.classList.add('is-hidden');
      setDexLoader(false);
      clearTimeout(heroTimer);
    } else if (zone === 'final') {
      if (engine) {
        engine.setVisible(true);
        engine.setStars(true);
        engine.setAnchor(el.finalStage, wasHidden);
        engine.setDark(true);
      }
      if (el.canvas) el.canvas.classList.remove('is-hidden');
      clearTimeout(heroTimer);
      showFinalCloud(state.finalId, { scatter: wasHidden });
      refreshFallbackFinal();
    }
  }

  /* ───────────── Héroe ───────────── */
  function setHeroView(num, name) {
    el.heroViewNum.textContent = num;
    el.heroViewName.textContent = String(name || '').toUpperCase();
    if (!REDUCED && el.heroView && el.heroView.animate) {
      try {
        el.heroView.animate(
          [{ opacity: 0.35, transform: 'translateX(-50%) scale(0.95)' }, { opacity: 1, transform: 'translateX(-50%) scale(1)' }],
          { duration: 360, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
      } catch (err) { /* noop */ }
    }
  }

  function updateHeroCycle() {
    if (!el.heroCycle) return;
    el.heroCycle.setAttribute('aria-pressed', state.heroPaused ? 'true' : 'false');
    var label = state.heroPaused ? 'Reanudar cambio automático' : 'Pausar cambio automático';
    el.heroCycle.setAttribute('aria-label', label);
    el.heroCycle.title = state.heroPaused ? 'Reanudar el cambio automático' : 'Pausar el cambio automático';
  }

  function scheduleHero(delay) {
    clearTimeout(heroTimer);
    heroTimer = 0;
    if (REDUCED || state.heroPaused) return;
    heroTimer = setTimeout(heroTick, delay);
  }

  function restartHeroCountdown() {
    if (state.zone !== 'hero' || state.heroPaused || REDUCED || !heroTimer) return;
    scheduleHero(5400);
  }

  function heroTick() {
    heroTimer = 0;
    if (state.heroPaused) return;
    if (document.hidden || state.zone !== 'hero') {
      /* Si la pestaña estaba oculta, retomamos al volver */
      if (document.hidden && state.zone === 'hero') scheduleHero(1800);
      return;
    }
    state.heroIndex = (state.heroIndex + 1) % (KPD.FEATURED.length + 1);
    showHeroIndex(state.heroIndex, {});
    scheduleHero(5400);
  }

  function showHeroIndex(idx, opts) {
    opts = opts || {};
    var seqLen = KPD.FEATURED.length + 1;
    idx = ((idx % seqLen) + seqLen) % seqLen;
    /* Sin WebGL no hay glifo de texto: el respaldo arranca directamente con Pikachu */
    if (!engine && idx === 0) idx = 1;
    state.heroIndex = idx;
    var token = ++heroToken;
    if (idx === 0) {
      setHeroView('151', 'KANTO');
    } else {
      var id0 = KPD.FEATURED[idx - 1];
      var entry = DATA[id0 - 1];
      setHeroView(pad3(id0), entry ? entry.name : '');
    }
    refreshFallbackHero();
    if (!engine) return;
    if (idx === 0) {
      var cloud = getTextCloud();
      if (!cloud) return;
      engine.morphTo(cloud, {
        stagger: 0.44, energy: 1.45, instant: !!opts.instant, key: 'text-151', resetDust: true
      });
      return;
    }
    var monId = KPD.FEATURED[idx - 1];
    morphMonWithLive(monId, KPD.monKey(monId), {
      stagger: opts.instant ? 0.4 : 0.5, energy: 1.55, scatter: false, resetDust: true
    }, function () {
      return token === heroToken && state.zone === 'hero' && state.heroIndex === idx;
    }, null);
  }

  function prefetchFeatured() {
    var ids = [25, 6, 94, 150, 151, 1];
    var i = 0;
    (function next() {
      if (i >= ids.length) return;
      var id = ids[i++];
      if (cloudCache[id]) { setTimeout(next, 60); return; }
      loadArtOnce(id, function () { setTimeout(next, 220); });
    })();
  }

  /* ───────────── Finale: Mew / Mewtwo ───────────── */
  function renderFinalUI(id, opts) {
    opts = opts || {};
    var entry = DATA[id - 1];
    if (!entry) return;
    KPD.scramble(el.finalNum, pad3(id), { duration: 0 });
    KPD.scramble(el.finalName, entry.name, { duration: opts.instant ? 0 : 280 });
    KPD.scramble(el.finalGenus, entry.genus.toUpperCase(), { duration: opts.instant ? 0 : 360 });
    KPD.scramble(el.finalLeadName, entry.name, { duration: opts.instant ? 0 : 280 });
    if (el.finalGlyphLabel) el.finalGlyphLabel.textContent = 'GLIFO ' + pad3(id);
    if (el.finalLeadRest) {
      var rest = id === 150
        ? ', el experimento nacido del código genético de Mew,'
        : ', guardián del código genético de todos los Pokémon,';
      if (el.finalLeadRest.textContent !== rest) el.finalLeadRest.textContent = rest;
    }
    var btns = document.querySelectorAll('.segmented__btn[data-final-id]');
    for (var i = 0; i < btns.length; i++) {
      var on = Number(btns[i].dataset.finalId) === id;
      btns[i].classList.toggle('is-active', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function showFinalCloud(id, opts) {
    opts = opts || {};
    var token = ++finalCloudToken;
    renderFinalUI(id, { instant: false });
    if (!engine) { refreshFallbackFinal(); return; }
    morphMonWithLive(id, KPD.monKey(id), {
      stagger: opts.stagger == null ? 0.52 : opts.stagger,
      energy: opts.energy == null ? (opts.scatter ? 0.85 : 1.25) : opts.energy,
      scatter: !!opts.scatter,
      resetDust: true
    }, function () {
      return token === finalCloudToken && state.zone === 'final' && state.finalId === id;
    }, null);
  }

  /* ───────────── Finale: desintegración ───────────── */
  function setFinalStatus(prefix, span) {
    el.finalStatus.innerHTML = KPD.esc(prefix) + ' · <span>' + KPD.esc(span) + '</span>';
  }

  function resetHoldUI() {
    el.holdBtn.classList.remove('is-holding', 'is-full');
    if (el.finalPanel) el.finalPanel.classList.remove('is-holding', 'is-dust');
    html.removeAttribute('data-dust');
    el.holdFill.style.width = '0%';
    el.holdLabel.textContent = 'Mantén pulsado para desintegrar';
    state.holdP = 0;
    el.finalStage.classList.remove('is-dissolving');
    setFinalStatus('MATERIA ESTABLE', 'MANTÉN PULSADO O TOCA LAS PARTÍCULAS');
  }

  function holdFrame(now) {
    if (!state.holding) return;
    var p = KPD.clamp((now - holdStart) / HOLD_MS, 0, 1);
    state.holdP = p;
    if (engine) engine.setDust(p);
    el.holdFill.style.width = (p * 100).toFixed(1) + '%';
    var full = p >= 0.9995;
    if (el.finalPanel) el.finalPanel.classList.toggle('is-dust', full);
    el.holdBtn.classList.toggle('is-full', full);
    if (p > 0.6) html.setAttribute('data-dust', 'on');
    else html.removeAttribute('data-dust');
    if (p > 0.25) el.finalStage.classList.add('is-dissolving');
    else el.finalStage.classList.remove('is-dissolving');
    if (full) {
      el.holdLabel.textContent = 'Polvo de estrellas';
      setFinalStatus('MATERIA DISPERSA', '100% · SUELTA PARA REFORMAR');
      holdRaf = 0;
      return;
    }
    var pct = Math.round(p * 100);
    el.holdLabel.textContent = p < 0.45 ? 'Mantén pulsado para desintegrar' : 'Desintegrando… ' + pct + '%';
    if (p < 0.12) setFinalStatus('MATERIA INESTABLE', pct + '% · MANTÉN PULSADO');
    else setFinalStatus('DESINTEGRANDO', pct + '% · NO SUELTES');
    holdRaf = requestAnimationFrame(holdFrame);
  }

  function startHold() {
    if (state.holding || state.zone !== 'final') return;
    state.holding = true;
    holdStart = performance.now() - state.holdP * HOLD_MS;
    el.holdBtn.classList.add('is-holding');
    if (el.finalPanel) {
      el.finalPanel.classList.add('is-holding');
      el.finalPanel.classList.remove('is-dust');
    }
    clearTimeout(reformTimer);
    cancelAnimationFrame(holdRaf);
    holdRaf = requestAnimationFrame(holdFrame);
  }

  function endHold(silent) {
    if (!state.holding) return;
    state.holding = false;
    cancelAnimationFrame(holdRaf);
    holdRaf = 0;
    var wasDusty = state.holdP > 0.03;
    state.holdP = 0;
    if (engine) engine.setDust(0);
    el.holdBtn.classList.remove('is-holding', 'is-full');
    if (el.finalPanel) el.finalPanel.classList.remove('is-holding', 'is-dust');
    html.removeAttribute('data-dust');
    el.holdFill.style.width = '0%';
    el.holdLabel.textContent = 'Mantén pulsado para desintegrar';
    el.finalStage.classList.remove('is-dissolving');
    clearTimeout(reformTimer);
    if (silent) {
      setFinalStatus('MATERIA ESTABLE', 'MANTÉN PULSADO O TOCA LAS PARTÍCULAS');
      return;
    }
    if (wasDusty) {
      setFinalStatus('RECOMPONIENDO', 'LAS PARTÍCULAS REGRESAN A SU FORMA');
      reformTimer = setTimeout(function () {
        if (!state.holding && state.zone === 'final') {
          setFinalStatus('MATERIA ESTABLE', 'MANTÉN PULSADO O TOCA LAS PARTÍCULAS');
        }
      }, 950);
    } else {
      setFinalStatus('MATERIA ESTABLE', 'MANTÉN PULSADO O TOCA LAS PARTÍCULAS');
    }
  }

  function selectFinal(id) {
    if (id !== 150 && id !== 151) return;
    if (id === state.finalId) return;
    endHold(true);
    state.finalId = id;
    resetHoldUI();
    showFinalCloud(id, { scatter: false, energy: 1.2, stagger: 0.42 });
  }

  /* ───────────── Respaldo sin WebGL ───────────── */
  function setupFallback() {
    if (fallbackImgs) return;
    if (el.canvas) el.canvas.style.display = 'none';
    fallbackImgs = {};
    ['heroStage', 'dexStage', 'finalStage'].forEach(function (key) {
      var stage = el[key];
      if (!stage) return;
      var img = document.createElement('img');
      img.className = 'stage-fallback__img';
      img.alt = '';
      img.decoding = 'async';
      stage.appendChild(img);
      fallbackImgs[key] = img;
    });
    document.body.classList.add('is-fallback');
    refreshFallbackHero();
    if (typeof updateFallbackStage === 'function') updateFallbackStage();
    refreshFallbackFinal();
  }

  function refreshFallbackHero() {
    if (!fallbackImgs || !fallbackImgs.heroStage) return;
    var id = state.heroIndex === 0 ? 25 : KPD.FEATURED[state.heroIndex - 1];
    var entry = DATA[id - 1];
    if (entry) fallbackImgs.heroStage.src = entry.art;
  }

  function refreshFallbackFinal() {
    if (!fallbackImgs || !fallbackImgs.finalStage) return;
    var entry = DATA[state.finalId - 1];
    if (entry) fallbackImgs.finalStage.src = entry.art;
  }

  /* ───────────── Eventos ───────────── */
  function bindHold(elm, preventDefault) {
    if (!elm) return;
    elm.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (state.zone !== 'final') return;
      if (preventDefault) e.preventDefault();
      try { elm.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      startHold();
    });
    var stop = function () { if (state.holding) endHold(false); };
    elm.addEventListener('pointerup', stop);
    elm.addEventListener('pointercancel', stop);
    elm.addEventListener('lostpointercapture', stop);
    elm.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }

  function bindEvents() {
    el.modeToggle.addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      /* El finale siempre es oscuro: confirmamos el cambio con un aviso */
      if (state.zone === 'final') {
        showToast(state.theme === 'dark' ? 'MODO OSCURO ACTIVADO' : 'MODO CLARO ACTIVADO', 1800);
      }
    });

    el.prevBtn.addEventListener('click', function () { stepPokemon(-1); });
    el.nextBtn.addEventListener('click', function () { stepPokemon(1); });
    el.randomBtn.addEventListener('click', function () { randomPokemon(); });
    el.cryBtn.addEventListener('click', playCry);

    if (el.heroCycle) {
      if (REDUCED) el.heroCycle.hidden = true;
      el.heroCycle.addEventListener('click', function () {
        state.heroPaused = !state.heroPaused;
        updateHeroCycle();
        if (state.heroPaused) {
          clearTimeout(heroTimer);
          heroTimer = 0;
          showToast('CAMBIO AUTOMÁTICO EN PAUSA', 1600);
        } else if (state.zone === 'hero') {
          scheduleHero(900);
        }
      });
    }

    /* Deslizar horizontalmente sobre el dibujo cambia de Pokémon (táctil) */
    var dexSwipe = null;
    var dexSwipeAt = 0;
    el.dexStage.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' || state.zone !== 'pokedex') { dexSwipe = null; return; }
      dexSwipe = { id: e.pointerId, x: e.clientX, y: e.clientY, fired: false };
    });
    el.dexStage.addEventListener('pointermove', function (e) {
      if (!dexSwipe || e.pointerId !== dexSwipe.id || dexSwipe.fired) return;
      var dx = e.clientX - dexSwipe.x;
      var dy = e.clientY - dexSwipe.y;
      if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
      dexSwipe.fired = true;
      dexSwipeAt = performance.now();
      stepPokemon(dx < 0 ? 1 : -1);
    });
    var endDexSwipe = function (e) {
      if (dexSwipe && (!e || e.pointerId === dexSwipe.id)) dexSwipe = null;
    };
    el.dexStage.addEventListener('pointerup', endDexSwipe);
    el.dexStage.addEventListener('pointercancel', endDexSwipe);

    el.dexStage.addEventListener('click', function (e) {
      if (performance.now() - dexSwipeAt < 450) return;
      if (engine && state.zone === 'pokedex') engine.burst(e.clientX, e.clientY, 7.4);
    });
    el.heroStage.addEventListener('click', function (e) {
      if (engine && state.zone === 'hero') engine.burst(e.clientX, e.clientY, 7.6);
      restartHeroCountdown();
    });
    el.heroBurstBtn.addEventListener('click', function () {
      if (!engine || state.zone !== 'hero') return;
      var r = el.heroStage.getBoundingClientRect();
      engine.burst(r.left + r.width / 2, r.top + r.height / 2, 8.2);
      restartHeroCountdown();
    });

    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      if (a.classList.contains('skip-link')) return;
      var id = a.getAttribute('href').slice(1);
      var target = (el.sections && el.sections[id]) || document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      closeSearch(false);
      scrollToSection(id);
    });

    el.monGrid.addEventListener('click', function (e) {
      var tile = e.target.closest ? e.target.closest('.mon-tile') : null;
      if (!tile) return;
      var id = Number(tile.dataset.id);
      if (!id) return;
      setRovingTile(tile);
      selectPokemon(id, { scroll: true });
      focusDexStage();
    });

    /* Flechas, Inicio y Fin recorren la cuadrícula de la colección */
    el.monGrid.addEventListener('keydown', function (e) {
      var tile = e.target && e.target.closest ? e.target.closest('.mon-tile') : null;
      if (!tile) return;
      var key = e.key;
      if (key !== 'ArrowLeft' && key !== 'ArrowRight' && key !== 'ArrowUp' && key !== 'ArrowDown' && key !== 'Home' && key !== 'End') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var vis = visibleTiles();
      var n = vis.length;
      var idx = vis.indexOf(tile);
      if (!n || idx === -1) return;
      e.preventDefault();
      e.stopPropagation();
      var cols = 1;
      if (n > 1) {
        var top0 = vis[0].offsetTop;
        cols = 0;
        for (var c = 0; c < n; c++) {
          if (Math.abs(vis[c].offsetTop - top0) <= 4) cols++;
          else break;
        }
        if (cols < 1) cols = 1;
      }
      var next = idx;
      if (key === 'ArrowRight') next = Math.min(n - 1, idx + 1);
      else if (key === 'ArrowLeft') next = Math.max(0, idx - 1);
      else if (key === 'Home') next = 0;
      else if (key === 'End') next = n - 1;
      else {
        var rows = Math.ceil(n / cols);
        var row = Math.floor(idx / cols), col = idx % cols;
        if (key === 'ArrowDown' && row < rows - 1) next = Math.min(n - 1, (row + 1) * cols + col);
        else if (key === 'ArrowUp' && row > 0) next = (row - 1) * cols + col;
      }
      if (next === idx) return;
      setRovingTile(vis[next]);
      try { vis[next].focus({ preventScroll: true }); } catch (errF) { try { vis[next].focus(); } catch (errF2) { /* noop */ } }
      if (vis[next].scrollIntoView) {
        try { vis[next].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' }); }
        catch (errS) { vis[next].scrollIntoView(false); }
      }
    });

    /* Precarga de datos en vivo al posar el puntero o enfocar una ficha (con intención de permanencia) */
    el.monGrid.addEventListener('pointerover', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      var tile = e.target.closest ? e.target.closest('.mon-tile') : null;
      if (tile && tile.dataset.id) prefetchLive(Number(tile.dataset.id));
    });
    el.monGrid.addEventListener('pointerout', function (e) {
      var tile = e.target.closest ? e.target.closest('.mon-tile') : null;
      if (!tile || !tile.dataset.id) return;
      if (e.relatedTarget && tile.contains(e.relatedTarget)) return;
      cancelPrefetch(Number(tile.dataset.id));
    });
    el.monGrid.addEventListener('focusin', function (e) {
      var tile = e.target.closest ? e.target.closest('.mon-tile') : null;
      if (tile && tile.dataset.id) prefetchLive(Number(tile.dataset.id));
    });
    el.monGrid.addEventListener('focusout', function (e) {
      var tile = e.target.closest ? e.target.closest('.mon-tile') : null;
      if (!tile || !tile.dataset.id) return;
      if (e.relatedTarget && tile.contains(e.relatedTarget)) return;
      cancelPrefetch(Number(tile.dataset.id));
    });

    el.filters.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('.filter-chip') : null;
      if (!chip) return;
      applyFilter(chip.dataset.filter || 'all');
    });

    /* «¿Falta alguno? Casi.»: se asegura de que la ficha se vea (aunque haya filtro),
       la hace glitchar y abre directamente la ficha corrupta en la Pokédex */
    el.missingBtn.addEventListener('click', function () {
      if (state.filter !== 'all') applyFilter('all');
      addMissingTile(false, true);
      var tile = el.monGrid ? el.monGrid.querySelector('.mon-tile--missing') : null;
      if (tile) {
        tile.classList.remove('is-glitching');
        void tile.offsetWidth;
        tile.classList.add('is-glitching');
        setRovingTile(tile);
      }
      showToast('MISSINGNO. · Nº 000 · DATOS CORRUPTOS', 3200);
      selectMissing({ scroll: true });
      focusDexStage();
    });

    var segBtns = document.querySelectorAll('.segmented__btn[data-final-id]');
    for (var s = 0; s < segBtns.length; s++) {
      (function (btn) {
        btn.addEventListener('click', function () { selectFinal(Number(btn.dataset.finalId)); });
      })(segBtns[s]);
    }

    bindHold(el.holdBtn, true);
    bindHold(el.finalStage, false);
    window.addEventListener('pointerup', function () { if (state.holding) endHold(false); });
    window.addEventListener('pointercancel', function () { if (state.holding) endHold(false); });
    window.addEventListener('blur', function () { if (state.holding) endHold(false); });

    el.holdBtn.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!e.repeat && state.zone === 'final' && !state.holding) startHold();
      }
    });
    el.holdBtn.addEventListener('keyup', function (e) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (state.holding) endHold(false);
      }
    });

    var onResize = KPD.debounce(function () {
      if (engine) {
        engine.resize(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1);
        engine.setCount(KPD.particleBudget());
      }
      if (KPD.thumbs && KPD.thumbs.resizeAll) KPD.thumbs.resizeAll();
      if (typeof missingCanvasDraw === 'function') missingCanvasDraw();
      refreshFallbackHero();
      refreshFallbackFinal();
      updateProgress();
      setZone(computeZone());
    }, 140);
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && state.zone === 'hero' && !state.heroPaused && !REDUCED && !heroTimer) scheduleHero(1600);
    });
    window.addEventListener('online', function () { if (KPD.api) KPD.api.ping(); });
    window.addEventListener('offline', function () { if (KPD.api && KPD.api.markOffline) KPD.api.markOffline(); });
  }

  /* ───────────── Enlaces profundos (?p=25, #p=25, ?p=pikachu) y última especie vista ───────────── */
  var nameLookup = null;
  function findIdByName(raw) {
    if (!nameLookup) {
      nameLookup = {};
      DATA.forEach(function (d) {
        var k1 = KPD.norm(d.name).replace(/[^a-z0-9]/g, '');
        var k2 = KPD.norm(d.en || '').replace(/[^a-z0-9]/g, '');
        if (k1) nameLookup[k1] = d.id;
        if (k2) nameLookup[k2] = d.id;
      });
    }
    var key = KPD.norm(raw).replace(/[^a-z0-9]/g, '');
    return key && nameLookup[key] ? nameLookup[key] : null;
  }

  function parseRef(raw) {
    if (raw == null) return null;
    var v = String(raw).trim().toLowerCase();
    if (!v) return null;
    if (isMissingQuery(v)) return 0;
    v = v.replace(/^n[ºo°.]*\s*/, '').replace(/^#/, '').replace(/^0+(?=\d)/, '');
    if (/^\d+$/.test(v)) {
      var n = Number(v);
      if (n === 0) return 0;
      if (n >= 1 && n <= KPD.TOTAL) return n;
      return null;
    }
    return findIdByName(v);
  }

  function parseDeepLink() {
    var raw = null;
    try {
      var qs = window.URLSearchParams ? new URLSearchParams(window.location.search || '') : null;
      if (qs) raw = qs.get('p') != null ? qs.get('p') : qs.get('pokemon');
    } catch (err) { raw = null; }
    if (raw == null) {
      var m = /[?&](?:p|pokemon)=([^&#]*)/.exec(window.location.search || '');
      if (m) { try { raw = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { raw = m[1]; } }
    }
    if (raw == null || raw === '') {
      /* También aceptamos enlaces con hash: #p=25, #p/25, #pokemon/25, #pokedex/25, #missingno */
      var h = String(window.location.hash || '').replace(/^#\/?/, '');
      var hm = /^(?:p=|p\/|pokemon\/|pokedex\/)(.+)$/i.exec(h);
      if (hm) raw = hm[1];
      else if (/^missingno\.?$/i.test(h)) raw = 'missingno';
    }
    return parseRef(raw);
  }

  function urlWithHash(hash) {
    var q = urlSync ? '?p=' + (state.selectedId === 0 ? 'missingno' : String(state.selectedId)) : '';
    return q + (hash || '');
  }

  function loadLast() {
    try {
      var v = window.localStorage.getItem('kpd-last');
      if (v == null) return null;
      if (v === 'missingno' || v === '0') return 0;
      var n = Number(v);
      if (n >= 1 && n <= KPD.TOTAL) return Math.round(n);
    } catch (err) { /* almacenamiento no disponible */ }
    return null;
  }

  function saveLast() {
    try { window.localStorage.setItem('kpd-last', state.selectedId === 0 ? 'missingno' : String(state.selectedId)); } catch (err) { /* noop */ }
  }

  /* Refleja la especie elegida en la URL (?p=25) para poder compartirla */
  function syncShareUrl(enable, hash) {
    if (enable) urlSync = true;
    if (!urlSync) return;
    var q = '?p=' + (state.selectedId === 0 ? 'missingno' : String(state.selectedId));
    try {
      window.history.replaceState(null, '', q + (hash !== undefined ? hash : (window.location.hash || '')));
    } catch (err) { /* algunos navegadores bloquean history en file:// */ }
  }

  function resolveInitialSelection() {
    var link = parseDeepLink();
    var stored = loadLast();
    var id = link != null ? link : (stored != null ? stored : 1);
    urlSync = link != null;
    if (id === 0) {
      addMissingTile(false, true);
      selectMissing({ initial: true, instant: true, restore: link == null });
    } else {
      selectPokemon(id, { initial: true, instant: true, restore: link == null });
    }
    bootLink = link != null;
    if (link != null) syncShareUrl(false, '#pokedex');
  }

  /* ───────────── Arranque ───────────── */
  function waitFonts() {
    return new Promise(function (resolve) {
      var done = false;
      function fin() { if (done) return; done = true; resolve(); }
      setTimeout(fin, 900);
      try {
        if (document.fonts && document.fonts.load) {
          Promise.all([
            document.fonts.load('650 344px "Instrument Sans"'),
            document.fonts.load('600 20px "Instrument Sans"'),
            document.fonts.load('400 14px "Instrument Sans"')
          ]).then(fin).catch(fin);
        } else fin();
      } catch (err) { fin(); }
    });
  }

  function initStatic() {
    applyTheme();
    buildCollection();
    buildSearchIndex();
    updateApiPill();
    resolveInitialSelection();
    bindSearch();
    bindEvents();
    setFinalStatus('MATERIA ESTABLE', 'MANTÉN PULSADO O TOCA LAS PARTÍCULAS');
  }

  function boot() {
    if (!DATA.length) {
      showToast('NO SE PUDIERON CARGAR LOS DATOS DE LOS POKÉMON');
      return;
    }
    initStatic();
    updateHeroCycle();
    if (KPD.api && KPD.api.onStatus) {
      KPD.api.onStatus(function (online) {
        apiOnline = online;
        updateApiPill();
      });
    }
    waitFonts().then(function () {
      engine = KPD.createEngine(el.canvas);
      if (engine) {
        engine.setDark(state.theme === 'dark');
        engine.start();
      } else {
        setupFallback();
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      if (bootLink) {
        /* Un enlace ?p=25 aterriza directamente en la Pokédex (salto instantáneo, sin scroll suave) */
        var pTop = Math.round(absTop(el.sections.pokedex));
        var rootStyle = document.documentElement.style;
        var prevSB = rootStyle.scrollBehavior;
        rootStyle.scrollBehavior = 'auto';
        try { window.scrollTo(0, pTop); } catch (errScroll) { /* noop */ }
        rootStyle.scrollBehavior = prevSB;
        try { window.history.replaceState(null, '', urlWithHash('#pokedex')); } catch (errHash) { /* noop */ }
        bootLink = false;
      }
      updateProgress();
      setZone(computeZone(), true);
      setTimeout(function () {
        if (KPD.api && KPD.api.ping) KPD.api.ping();
        if (state.selectedId > 0 && !state.liveData[state.selectedId]) refreshLive(state.selectedId);
      }, 350);
      setTimeout(prefetchFeatured, 2000);
    });
  }

  boot();
})();
