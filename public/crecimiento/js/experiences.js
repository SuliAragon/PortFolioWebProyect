/* ═══════════════════════════════════════════════════════════
   CRECER LAB · experiences.js
   Mapa vivo · Método · Sistema · Ritual Builder · Ciencia · Historias
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const smoothstep = (t) => t * t * (3 - 2 * t);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const fmt1 = (v) => Number(v).toFixed(1).replace('.', ',');
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const START_ANGLE = -Math.PI / 2;

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) Object.keys(attrs).forEach(k => el.setAttribute(k, attrs[k]));
    return el;
  }

  function animateNumber(el, to, duration, suffix) {
    if (!el) return;
    const from = parseFloat(el.dataset.val);
    const startVal = isNaN(from) ? to : from;
    el.dataset.val = String(to);
    if (reduceMotion.matches || Math.abs(startVal - to) < 0.05) {
      el.textContent = fmt1(to) + (suffix || '');
      return;
    }
    const t0 = performance.now();
    const dur = duration || 420;
    cancelAnimationFrame(el.__numRaf || 0);
    function frame(now) {
      const t = clamp((now - t0) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt1(startVal + (to - startVal) * eased) + (suffix || '');
      if (t < 1) el.__numRaf = requestAnimationFrame(frame);
    }
    el.__numRaf = requestAnimationFrame(frame);
  }

  /* ═══════════════════════════════════════════════════════════
     1 · MAPA VIVO (rueda de 8 dimensiones)
     ═══════════════════════════════════════════════════════════ */
  function initMap() {
    const wheel = $('#mapWheel');
    const nodesWrap = $('#mapNodes');
    const spokesG = $('#mapSpokes');
    const radar = $('#mapRadar');
    const dotsG = $('#mapRadarDots');
    const dotsNav = $('#mapDotsNav');
    if (!wheel || !nodesWrap || !spokesG || !radar) return;

    const DIMS = [
      {
        name: 'Propósito', index: '05', score: 8.4, kicker: 'Dirección',
        desc: 'Sabes hacia dónde mirar incluso cuando el camino no está del todo claro. Tu brújula funciona; solo necesita menos ruido y más citas contigo.',
        step: 'Escribe una frase: «Esta semana merece la pena si…». Déjala donde la veas cada mañana.',
        signal: '4 de 7 mañanas con intención', trend: '+0,6',
        icon: '<circle cx="16" cy="16" r="10"/><path d="m19.8 12.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z"/>'
      },
      {
        name: 'Ocio', index: '08', score: 7.8, kicker: 'Disfrute',
        desc: 'Sabes descansar, aunque a veces lo haces con el piloto automático. Cambia dos horas de scroll por algo que después puedas contar con una sonrisa.',
        step: 'Elige una afición de dos minutos: dibuja, riega una planta, toca un instrumento. Sin objetivo.',
        signal: '5 de 7 días con un rato sin pantalla', trend: '+0,7',
        icon: '<circle cx="16" cy="16" r="5"/><path d="M16 4.5v3M16 24.5v3M4.5 16h3M24.5 16h3M7.9 7.9l2.1 2.1M22 22l2.1 2.1M24.1 7.9 22 10M10 22l-2.1 2.1"/>'
      },
      {
        name: 'Carrera', index: '06', score: 7.0, kicker: 'Contribución',
        desc: 'Sabes hacer tu trabajo y aun así dudas de si es tu sitio. La energía no se gasta trabajando: se gasta trabajando en lo que no sientes tuyo.',
        step: 'Antes de abrir el correo, elige la única tarea que haría que el día mereciera la pena.',
        signal: '4 de 7 mañanas con prioridad clara', trend: '+0,3',
        icon: '<rect x="6" y="11" width="20" height="14" rx="2"/><path d="M12 11V8.5h8V11M6 17h20M14 17v2h4v-2"/>'
      },
      {
        name: 'Vínculos', index: '04', score: 7.6, kicker: 'Pertenencia',
        desc: 'Tienes gente que te quiere y agendas que no se cruzan. Un mensaje de verdad vale más que diez planes que se quedan en «ya veremos».',
        step: 'Manda un mensaje sin pedir nada a alguien que llevas tiempo sin escribir.',
        signal: '3 de 7 días con contacto real', trend: '+0,5',
        icon: '<circle cx="12" cy="16" r="6"/><circle cx="20" cy="16" r="6"/>'
      },
      {
        name: 'Emoción', index: '03', score: 6.8, kicker: 'Calma',
        desc: 'Sientes mucho y lo nombras poco. No necesitas controlar lo que aparece, solo escucharlo antes de que decida por ti.',
        step: 'Nombra en voz baja lo que sientes y respira tres veces antes de responder.',
        signal: '4 de 7 días con pausa consciente', trend: '+0,9',
        icon: '<path d="M4.5 17c3.2-7 6.3-7 9.5 0s6.3 7 11.5 0M4.5 23c3.2-5 6.3-5 9.5 0s6.3 5 11.5 0"/>'
      },
      {
        name: 'Finanzas', index: '07', score: 6.4, kicker: 'Tranquilidad',
        desc: 'No es cuánto entra: es cuánta calma te da saber dónde está. Un número mirado sin miedo vale más que una hoja de cálculo perfecta.',
        step: 'Reserva 15 minutos este domingo y revisa tus gastos sin juicio.',
        signal: '2 de 4 semanas con revisión', trend: '+0,2',
        icon: '<circle cx="16" cy="16" r="10"/><path d="M16 8.5v15M12 13.5h5.3a2.2 2.2 0 0 1 0 4.4H12M12 17.9h5.3"/>'
      },
      {
        name: 'Mente', index: '02', score: 8.1, kicker: 'Claridad',
        desc: 'Tu cabeza está despierta y curiosa, pero vive con demasiadas pestañas abiertas. Te sobra estímulo y te falta un lugar donde terminarlo.',
        step: 'Escribe tres líneas en tu diario antes de dormir. Sin revisar ni corregir.',
        signal: '6 de 7 noches con diario', trend: '+0,4',
        icon: '<path d="M11.5 20.5a6.5 6.5 0 1 1 9 0v2h-9v-2ZM13.5 26h5M16 8v4M12.5 9.5l1.8 2.4M19.5 9.5l-1.8 2.4"/>'
      },
      {
        name: 'Cuerpo', index: '01', score: 7.2, kicker: 'Energía física',
        desc: 'Tu cuerpo sostiene todo lo demás. Últimamente le pides mucho y le das poco: menos cafeína después de las cuatro, más movimiento sin pantalla y una hora digna de sueño.',
        step: 'Camina 12 minutos sin auriculares antes de comer. Solo eso, y observa cómo cambia la tarde.',
        signal: '5 de 7 días con movimiento', trend: '+0,8',
        icon: '<circle cx="16" cy="10" r="4"/><path d="M8 27c0-5.2 3.4-8.5 8-8.5s8 3.3 8 8.5"/>'
      }
    ];

    const ANGLE0 = -Math.PI / 2;
    const STEP = (Math.PI * 2) / DIMS.length;
    const CENTER = 320;
    const SPOKE_R = 268;
    const RADAR_R = 252;
    const RADAR_MIN = 34;

    const spokes = [];
    const radarDots = [];
    const nodes = [];
    let active = 0;
    let switchTimer = 0;

    // spokes + radar dots
    DIMS.forEach((d, i) => {
      const a = ANGLE0 + i * STEP;
      const line = svgEl('line', {
        x1: CENTER, y1: CENTER,
        x2: (CENTER + Math.cos(a) * SPOKE_R).toFixed(1),
        y2: (CENTER + Math.sin(a) * SPOKE_R).toFixed(1),
        class: 'spoke'
      });
      spokesG.appendChild(line);
      spokes.push(line);

      const dot = svgEl('circle', { r: 5, fill: '#F7F4ED', stroke: '#FF4A17', 'stroke-width': 1.6 });
      dotsG.appendChild(dot);
      radarDots.push(dot);
    });

    // nodes
    DIMS.forEach((d, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dim-node';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', 'false');
      btn.dataset.dim = String(i);
      btn.style.setProperty('--delay', (140 + i * 55) + 'ms');
      btn.setAttribute('aria-label', d.name + ', ' + fmt1(d.score) + ' sobre 10');
      btn.innerHTML =
        '<span class="dim-node__orb"><svg viewBox="0 0 32 32" aria-hidden="true">' + d.icon + '</svg></span>' +
        '<span class="dim-node__label"><b>' + d.name + '</b><i>' + fmt1(d.score) + '</i></span>';
      nodesWrap.appendChild(btn);
      nodes.push(btn);
      btn.addEventListener('click', () => select(i));
      btn.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % DIMS.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + DIMS.length) % DIMS.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = DIMS.length - 1;
        if (next !== null) {
          e.preventDefault();
          select(next);
          nodes[next].focus({ preventScroll: true });
        }
      });
    });

    // dots nav
    if (dotsNav) {
      DIMS.forEach((d, i) => {
        const s = document.createElement('span');
        if (i === 0) s.classList.add('is-on');
        dotsNav.appendChild(s);
      });
    }

    function layoutNodes() {
      const w = window.innerWidth;
      const radius = w < 560 ? 41.2 : (w < 900 ? 43.6 : 44.2);
      nodes.forEach((btn, i) => {
        const a = ANGLE0 + i * STEP;
        btn.style.left = (50 + Math.cos(a) * radius).toFixed(2) + '%';
        btn.style.top = (50 + Math.sin(a) * radius).toFixed(2) + '%';
      });
    }

    function updateRadar() {
      const pts = DIMS.map((d, i) => {
        const a = ANGLE0 + i * STEP;
        const rr = RADAR_MIN + (d.score / 10) * (RADAR_R - RADAR_MIN);
        return [CENTER + Math.cos(a) * rr, CENTER + Math.sin(a) * rr];
      });
      radar.setAttribute('points', pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '));
      radarDots.forEach((dot, i) => {
        dot.setAttribute('cx', pts[i][0].toFixed(1));
        dot.setAttribute('cy', pts[i][1].toFixed(1));
        const on = i === active;
        dot.setAttribute('r', on ? 7.5 : 4.5);
        dot.setAttribute('fill', on ? '#FF4A17' : '#F7F4ED');
        dot.setAttribute('stroke', on ? '#F7F4ED' : '#FF4A17');
      });
      spokes.forEach((line, i) => line.classList.toggle('is-active', i === active));
    }

    function paintPanel(d) {
      const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      set('dimIndex', d.index);
      set('dimKicker', d.kicker);
      set('dimName', d.name);
      set('dimDesc', d.desc);
      set('dimStep', d.step);
      set('dimSignal', d.signal);
      const scoreEl = $('#dimScore');
      if (scoreEl) {
        scoreEl.dataset.val = '';
        animateNumber(scoreEl, d.score, 520);
      }
      const trend = $('#dimTrend');
      if (trend) trend.innerHTML = '<i>↗</i> ' + d.trend;
    }

    function select(i, instant) {
      const n = DIMS.length;
      i = ((i % n) + n) % n;
      active = i;
      const d = DIMS[i];
      nodes.forEach((btn, j) => {
        btn.classList.toggle('is-active', j === i);
        btn.setAttribute('aria-selected', j === i ? 'true' : 'false');
      });
      const dots = dotsNav ? Array.from(dotsNav.children) : [];
      dots.forEach((s, j) => s.classList.toggle('is-on', j === i));

      updateRadar();

      const label = $('#mapCenterLabel');
      const centerScore = $('#mapCenterScore');
      if (label) label.textContent = d.name;
      animateNumber(centerScore, d.score, 480);

      const body = $('#dimBody');
      if (instant || reduceMotion.matches || !body) {
        paintPanel(d);
        return;
      }
      body.classList.add('is-switching');
      clearTimeout(switchTimer);
      switchTimer = setTimeout(() => {
        paintPanel(d);
        body.classList.remove('is-switching');
      }, 200);
    }

    const prev = $('#dimPrev');
    const next = $('#dimNext');
    if (prev) prev.addEventListener('click', () => select(active - 1));
    if (next) next.addEventListener('click', () => select(active + 1));

    layoutNodes();
    select(0, true);
    window.Crecer.onResize(layoutNodes);
  }

  /* ═══════════════════════════════════════════════════════════
     2 · MÉTODO (escena oscura con scroll)
     ═══════════════════════════════════════════════════════════ */
  function initMethod() {
    const section = $('#metodo');
    if (!section) return;
    const phases = $$('.phase', section);
    const steps = $$('.mstep', section);
    const sats = $$('.sat', section);
    const arc = $('#orbitArc');
    const railFill = $('#methodRailFill');
    const stepsWrap = $('#methodSteps');
    const orbit = $('#orbit');
    const pin = $('.method__pin', section);
    if (!phases.length) return;

    const CIRC = 2 * Math.PI * 188;
    let active = -1;
    let orbitSize = orbit ? orbit.clientWidth : 360;

    function setActive(idx) {
      active = idx;
      phases.forEach((p, i) => {
        p.classList.toggle('is-active', i === idx);
        p.classList.toggle('is-before', i < idx);
      });
      steps.forEach((s, i) => {
        s.classList.toggle('is-active', i === idx);
        s.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });
      sats.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    }

    function update(y, vh) {
      const r = section.getBoundingClientRect();
      const total = Math.max(1, section.offsetHeight - vh);
      const p = clamp(-r.top / total, 0, 1);
      const idx = Math.min(phases.length - 1, Math.floor(p * phases.length));
      if (idx !== active) setActive(idx);

      if (arc) arc.style.strokeDashoffset = (CIRC * (1 - p)).toFixed(2);
      if (railFill) railFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (stepsWrap) stepsWrap.style.setProperty('--p', p.toFixed(4));

      if (orbit && sats.length) {
        const size = orbitSize || 360;
        const rad = size * (192 / 720);
        const rot = p * Math.PI * 2;
        for (let i = 0; i < sats.length; i++) {
          const a = START_ANGLE + i * (Math.PI / 2) + rot;
          const x = Math.cos(a) * rad;
          const yy = Math.sin(a) * rad;
          sats[i].style.transform = 'translate(-50%,-50%) translate(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px)';
        }
      }
    }

    function goToPhase(i) {
      const vh = window.innerHeight;
      const total = section.offsetHeight - vh;
      const absTop = section.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
      const target = absTop + ((i + 0.32) / phases.length) * total;
      window.scrollTo({ top: Math.max(0, target), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }

    steps.forEach((step, i) => {
      step.addEventListener('click', () => goToPhase(i));
    });
    if (stepsWrap) {
      stepsWrap.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const cur = steps.findIndex(s => s.classList.contains('is-active'));
        const nextIdx = (cur + (e.key === 'ArrowRight' ? 1 : -1) + steps.length) % steps.length;
        steps[nextIdx].focus({ preventScroll: true });
        goToPhase(nextIdx);
      });
    }

    function measure() {
      if (orbit) orbitSize = orbit.clientWidth || orbitSize;
    }

    // subtle pointer tilt on the orbit
    if (orbit && pin) {
      let raf = 0, tx = 0, ty = 0;
      pin.addEventListener('pointermove', (e) => {
        if (!finePointer.matches || reduceMotion.matches) return;
        const r = orbit.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        tx = clamp((e.clientX - cx) / (window.innerWidth / 2), -1, 1) * 5;
        ty = clamp((e.clientY - cy) / (window.innerHeight / 2), -1, 1) * 4;
        if (!raf) {
          raf = requestAnimationFrame(() => {
            raf = 0;
            orbit.style.transform = 'perspective(1100px) rotateY(' + tx.toFixed(2) + 'deg) rotateX(' + (-ty).toFixed(2) + 'deg)';
          });
        }
      });
      pin.addEventListener('pointerleave', () => {
        orbit.style.transform = '';
      });
    }

    window.Crecer.onResize(measure);
    window.Crecer.onScroll(update);
    setTimeout(measure, 200);
  }

  /* ═══════════════════════════════════════════════════════════
     3 · SISTEMA (ensamblaje en scroll + dashboard interactivo)
     ═══════════════════════════════════════════════════════════ */
  function initSystem() {
    const section = $('#sistema');
    if (!section) return;
    const rig = $('#rig');
    const rigInner = $('#rigInner');
    const rigFit = $('#rigFit');
    const stage = $('.system__stage', section);
    const hint = $('#systemHint');
    const hintText = $('#systemHintText');
    const layers = $$('.layer', section);
    if (!rig || !rigInner || !rigFit || !stage) return;

    const mobileMQ = window.matchMedia('(max-width: 900px)');
    let isLive = false;
    let lastE = -1;
    let fitAssembled = 1;
    let fitExploded = 1;

    function setLive(v) {
      if (v === isLive) return;
      isLive = v;
      rig.classList.toggle('is-live', v);
      if (hint) hint.classList.toggle('is-live', v);
      if (hintText) {
        hintText.textContent = v ? 'Sistema ensamblado · toca tus hábitos' : 'Desliza para ensamblar tu semana';
      }
    }

    function fitRig() {
      if (mobileMQ.matches) {
        rigFit.style.setProperty('--fit', '1');
        return;
      }
      const sw = stage.clientWidth;
      const sh = stage.clientHeight;
      if (!sw || !sh) return;
      // escala de la vista ensamblada (1120 × 600) y de la pila isométrica desplegada (~730 px de alto)
      fitAssembled = clamp(Math.min((sw - 20) / 1120, (sh - 8) / 600), 0.42, 1);
      fitExploded = clamp(Math.min((sw - 28) / 1120, (sh - 14) / 730), 0.3, 1);
      rigFit.style.setProperty('--fit', fitExploded.toFixed(4));
    }

    function update(y, vh) {
      if (mobileMQ.matches) {
        rigInner.style.transform = '';
        layers.forEach(l => { l.style.transform = ''; });
        setLive(true);
        lastE = -1;
        return;
      }

      const r = section.getBoundingClientRect();
      const total = Math.max(1, section.offsetHeight - vh);
      const p = clamp(-r.top / total, 0, 1);
      // arranca desplegado (x = 1) y se ensambla en paneles planos al final (x = 0)
      const raw = clamp((p - 0.05) / 0.72, 0, 1);
      const assembled = smoothstep(raw);
      const x = 1 - assembled;

      const fitNow = fitExploded + (fitAssembled - fitExploded) * assembled;
      rigFit.style.setProperty('--fit', fitNow.toFixed(4));

      if (Math.abs(x - lastE) > 0.0004 || (raw === 0 && lastE !== 1) || (raw === 1 && lastE !== 0)) {
        lastE = x;
        rig.style.setProperty('--e', x.toFixed(4));
        if (x < 0.002) {
          rigInner.style.transform = '';
          layers.forEach(l => { l.style.transform = ''; });
        } else {
          const lift = -14 * x;
          rigInner.style.transform =
            'translate3d(0,' + lift.toFixed(2) + 'px,0) rotateX(' + (56 * x).toFixed(2) + 'deg) rotateZ(' +
            (-34 * x).toFixed(2) + 'deg) scale(' + (1 - 0.19 * x).toFixed(4) + ')';
          layers.forEach((l, i) => {
            const k = i - 1.5;
            const dx = k * 34 * x;
            const dy = k * 12 * x;
            const dz = k * 118 * x;
            l.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,' + dz.toFixed(2) + 'px)';
          });
        }
      }
      setLive(assembled > 0.985);
    }

    // dashboard: rituales de hoy
    const habitBtns = $$('.habit', section);
    const ring = $('#todayRing');
    const pct = $('#todayPct');
    const count = $('#habitCount');
    const msg = $('#habitMsg');
    const RING_C = 2 * Math.PI * 24;
    const MSGS = {
      0: 'Aún no hay señales. Elige un gesto mínimo y empieza.',
      1: 'Un gesto hecho. La intención ya es acción.',
      2: 'Dos gestos hechos. El día ya cuenta.',
      3: 'Tres de cuatro. Tu yo de mañana lo va a notar.',
      4: 'Día completo. Así se siente crecer.'
    };

    function refreshHabits() {
      const done = habitBtns.filter(b => b.classList.contains('is-done')).length;
      const totalH = Math.max(1, habitBtns.length);
      habitBtns.forEach(b => b.setAttribute('aria-pressed', b.classList.contains('is-done') ? 'true' : 'false'));
      if (count) count.textContent = done + ' de ' + totalH;
      if (pct) pct.textContent = Math.round((done / totalH) * 100) + '%';
      if (ring) ring.style.strokeDashoffset = (RING_C * (1 - done / totalH)).toFixed(2);
      if (msg) msg.textContent = MSGS[done] || '';
    }

    habitBtns.forEach((b) => {
      b.addEventListener('click', () => {
        if (!rig.classList.contains('is-live')) return;
        b.classList.toggle('is-done');
        refreshHabits();
        if (habitBtns.length && habitBtns.every(x => x.classList.contains('is-done'))) {
          window.Crecer.toast('Cuatro de cuatro. Tu semana ya está en verde.');
        }
      });
    });
    refreshHabits();

    function handleResize() {
      fitRig();
      update(window.scrollY || 0, window.innerHeight || 0);
    }

    window.Crecer.onResize(handleResize);
    window.Crecer.onScroll(update);
    update(window.scrollY || 0, window.innerHeight || 800);
    setTimeout(handleResize, 260);
  }

  /* ═══════════════════════════════════════════════════════════
     4 · RITUAL BUILDER (asistente de 2 pasos + plan)
     ═══════════════════════════════════════════════════════════ */
  function initBuilder() {
    const card = $('#builderCard');
    if (!card) return;
    const steps = $$('.bstep', card);
    const stepLabel = $('#builderStepLabel');
    const progress = $('#builderProgress');
    const goalsWrap = $('#bGoals');
    const momentsWrap = $('#bMoments');
    const momentTitle = $('#bMomentTitle');
    const momentNote = $('#bMomentNote');
    const backBtn = $('#bBack');
    const result = $('#bResult');
    const done = $('#bDone');
    const doneText = $('#bDoneText');
    const addBtn = $('#bAdd');
    const resetBtn = $('#bReset');
    const resetBtn2 = $('#bReset2');

    const GOAL_NAMES = { calma: 'Calma', foco: 'Foco', energia: 'Energía', vinculos: 'Vínculos' };
    const MOMENT_NAMES = { wake: 'Al despertar', pause: 'En una pausa', night: 'Antes de dormir' };

    const PLANS = {
      calma: {
        wake: {
          title: 'Tres respiraciones 4-6 antes del móvil',
          desc: 'Tu primer pensamiento del día marca el tono de los siguientes. Un minuto de pausa evita que el ruido de fuera decida tu atención antes de que termines de despertar.',
          steps: [
            'Justo al abrir los ojos, antes de tocar el móvil: déjalo boca abajo.',
            'Inhala contando hasta 4 y exhala hasta 6. Tres rondas, sin forzar.',
            'Si tienes prisa, haz solo una ronda. La señal importa más que la duración.'
          ]
        },
        pause: {
          title: 'Caminata consciente de 5 minutos sin auriculares',
          desc: 'La calma no aparece por pensar menos, sino por volver a los sentidos. Cinco minutos de calle sin estímulo reinician tu atención mejor que otro café.',
          steps: [
            'Después de comer o entre dos tareas, sal a la calle sin auriculares.',
            'Camina despacio y nombra tres cosas que ves, dos que oyes y una que hueles.',
            'Si no puedes salir, abre la ventana y haz el mismo paseo con la mirada.'
          ]
        },
        night: {
          title: 'Vaciar la mente en tres líneas',
          desc: 'Lo que no cierras durante el día se queda dando vueltas en la cama. Pasarlo al papel le dice a tu cabeza que ya está guardado.',
          steps: [
            'Antes de dormir, deja el móvil fuera de la mesilla.',
            'Escribe tres líneas: qué ha pasado, qué sientes y qué sueltas por hoy.',
            'No leas lo de ayer. Cierra el cuaderno y apaga la luz.'
          ]
        }
      },
      foco: {
        wake: {
          title: 'Elige UNA prioridad antes del correo',
          desc: 'Si empiezas el día reaccionando, tu atención pertenece a quien te escribe. Elegir una sola cosa importante antes de abrir la bandeja recupera la dirección.',
          steps: [
            'Antes de abrir el correo o las redes, escribe la única tarea que haría que el día valga la pena.',
            'Dedícale los primeros 25 minutos con las notificaciones silenciadas.',
            'Si te desvías, vuelve sin castigarte: tu prioridad sigue escrita.'
          ]
        },
        pause: {
          title: 'Bloque de 25 minutos sin notificaciones',
          desc: 'El foco no es fuerza de voluntad: es proteger un intervalo. Un solo bloque de 25 minutos vale más que una tarde entera con el móvil al lado.',
          steps: [
            'Elige una tarea concreta y un lugar. Pon el móvil en otra habitación o en modo avión.',
            'Trabaja 25 minutos con un temporizador. Si aparece una idea, apúntala y sigue.',
            'Si te interrumpen, no alargues: retoma otro bloque cuando puedas.'
          ]
        },
        night: {
          title: 'Prepara tu mesa y aparca el móvil',
          desc: 'La primera hora de mañana se decide esta noche. Dejar listo el entorno reduce la fricción y le ahorra energía a tu yo de la mañana.',
          steps: [
            'Antes de dormir, dedica tres minutos a dejar en tu escritorio solo lo necesario para empezar.',
            'Escribe en un pósit la primera tarea del día y déjalo encima.',
            'Deja el móvil fuera de la habitación o lejos de la cama. Si fallas, vuelve al día siguiente.'
          ]
        }
      },
      energia: {
        wake: {
          title: 'Luz natural + un vaso de agua antes del café',
          desc: 'Tu energía no empieza en el café: empieza en la luz y en la hidratación. Dos minutos bien anclados le dicen al cuerpo que el día ya ha empezado.',
          steps: [
            'Al levantarte, abre la persiana o sal al balcón y bebe un vaso grande de agua.',
            'Espera 20 o 30 minutos antes del primer café, si te apetece.',
            'Si un día no puedes más, haz solo el vaso de agua. La señal continúa.'
          ]
        },
        pause: {
          title: 'Dos minutos de movimiento',
          desc: 'El cansancio no siempre se arregla descansando. Un movimiento breve activa la circulación y despeja la cabeza entre tareas.',
          steps: [
            'A media mañana o a media tarde, deja lo que haces y ponte de pie.',
            'Haz 10 sentadillas suaves, estira los brazos y sube y baja los talones 30 segundos.',
            'Si estás fuera de casa, camina dos minutos y sube unas escaleras.'
          ]
        },
        night: {
          title: 'Pantallas fuera 20 minutos antes',
          desc: 'La luz de las pantallas y el torrente de información retrasan el sueño y le roban calidad al descanso. Bajar el ritmo antes de dormir es entrenar tu energía de mañana.',
          steps: [
            'Veinte minutos antes de acostarte, activa el modo noche y deja el móvil cargando fuera de la cama.',
            'Baja las luces y haz algo lento: ducha caliente, estiramientos o leer en papel.',
            'Si usas el móvil como despertador, déjalo en la mesilla boca abajo y en modo avión.'
          ]
        }
      },
      vinculos: {
        wake: {
          title: 'Un mensaje de verdad a alguien que aprecias',
          desc: 'Las relaciones no se cuidan con grandes gestos, sino con señales pequeñas y frecuentes. Un mensaje enviado antes de que el día te arrastre vale el doble.',
          steps: [
            'Antes de entrar en el correo, elige a una persona con la que lleves tiempo sin hablar.',
            'Escríbele tres líneas: me acordé de ti, un recuerdo y una pregunta abierta.',
            'No esperes respuesta para repetir mañana con otra persona.'
          ]
        },
        pause: {
          title: 'Llama 5 minutos en vez de mandar audios',
          desc: 'La voz sostiene lo que el texto no alcanza. Una llamada breve y sin agenda transmite presencia de una forma que veinte mensajes no consiguen.',
          steps: [
            'En la pausa de la comida o de camino a casa, elige a alguien y pulsa llamar.',
            'Empieza diciendo: «Solo tengo cinco minutos, pero quería oírte».',
            'Si te da reparo llamar de improviso, acordad una hora fija esta semana.'
          ]
        },
        night: {
          title: 'Agradece algo de alguien, por escrito',
          desc: 'Nombrar lo bueno que otra persona hace por ti fortalece el vínculo y entrena tu mirada. Hacerlo por escrito lo convierte en un pequeño regalo.',
          steps: [
            'Antes de dormir, elige a una persona del día y algo concreto que haya hecho.',
            'Escríbele una nota o mensaje: «Gracias por…, me ayudó a…».',
            'Si vive contigo, dilo en voz alta. No hace falta que quede perfecto.'
          ]
        }
      }
    };

    let goal = null;
    let moment = null;

    function setProgress(step) {
      const map = { 1: [0.14, 'PASO 1 DE 2'], 2: [0.5, 'PASO 2 DE 2'], 3: [1, 'TU RITUAL LISTO'] };
      const conf = map[step];
      if (progress) progress.style.transform = 'scaleX(' + conf[0] + ')';
      if (stepLabel) stepLabel.textContent = conf[1];
    }

    function showStep(n) {
      steps.forEach(s => s.classList.toggle('is-active', Number(s.dataset.step) === n));
      setProgress(n);
      if (window.innerWidth <= 960) {
        const r = card.getBoundingClientRect();
        if (r.top < 76 || r.bottom > window.innerHeight) {
          card.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
        }
      }
    }

    function resetWizard() {
      goal = null;
      moment = null;
      if (result) result.hidden = false;
      if (done) done.hidden = true;
      showStep(1);
      if (window.innerWidth <= 960) {
        card.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
      }
    }

    function renderDays() {
      const el = $('#bPlanDays');
      if (!el) return;
      const days = [['L', 'is-start', '1'], ['M', '', '2'], ['X', '', '3'], ['J', 'is-mid', '4'], ['V', '', '5'], ['S', '', '6'], ['D', 'is-end', '7']];
      el.innerHTML = days.map(d =>
        '<span class="bday ' + d[1] + '"><i>' + d[2] + '</i>' + d[0] + '</span>'
      ).join('');
    }

    function renderPlan() {
      const g = PLANS[goal] || PLANS.calma;
      const plan = g[moment] || g.wake;
      const meta = $('#bPlanMeta');
      const title = $('#bPlanTitle');
      const desc = $('#bPlanDesc');
      const list = $('#bPlanSteps');
      if (meta) meta.textContent = (GOAL_NAMES[goal] || 'Calma') + ' · ' + (MOMENT_NAMES[moment] || 'Al despertar');
      if (title) title.textContent = plan.title;
      if (desc) desc.textContent = plan.desc;
      if (list) {
        const labels = ['Cuándo', 'Cómo', 'Si fallas'];
        list.innerHTML = plan.steps.map((s, i) =>
          '<li><span>' + labels[i] + '</span><b>' + s + '</b></li>'
        ).join('');
      }
      renderDays();
      if (result) result.hidden = false;
      if (done) done.hidden = true;
    }

    $$('.bgoal', goalsWrap).forEach(btn => {
      btn.addEventListener('click', () => {
        goal = btn.dataset.goal;
        const gname = (GOAL_NAMES[goal] || 'Calma').toLowerCase();
        if (momentTitle) momentTitle.textContent = '¿Cuándo encaja mejor tu ritual de ' + gname + '?';
        if (momentNote) momentNote.textContent = 'Elige el momento que ya ocurre todos los días. Ahí vivirá tu señal.';
        showStep(2);
      });
    });

    if (backBtn) backBtn.addEventListener('click', () => showStep(1));

    $$('.bmoment', momentsWrap).forEach(btn => {
      btn.addEventListener('click', () => {
        if (!goal) goal = 'calma';
        moment = btn.dataset.moment;
        renderPlan();
        showStep(3);
      });
    });

    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const g = PLANS[goal] || PLANS.calma;
        const plan = g[moment] || g.wake;
        try { localStorage.setItem('crecerlab_ritual', JSON.stringify({ goal, moment, title: plan.title })); } catch (err) {}
        if (doneText) {
          doneText.textContent = '«' + plan.title + '» ya está guardado en tu mapa. Crea tu cuenta para acompañarlo día a día y ver cómo crece.';
        }
        if (result) result.hidden = true;
        if (done) done.hidden = false;
        setProgress(3);
        window.Crecer.toast('Ritual guardado en tu mapa.');
        if (window.innerWidth <= 960) {
          card.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
        }
      });
    }
    if (resetBtn) resetBtn.addEventListener('click', resetWizard);
    if (resetBtn2) resetBtn2.addEventListener('click', resetWizard);

    setProgress(1);
  }

  /* ═══════════════════════════════════════════════════════════
     5 · CIENCIA (visualizaciones + acordeón de evidencia)
     ═══════════════════════════════════════════════════════════ */
  function initScience() {
    const list = $('#evidenceList');
    if (!list) return;

    // 365 dots · interés compuesto
    const compound = $('[data-vis="compound"]', list);
    if (compound) {
      let cells = '';
      for (let i = 0; i < 365; i++) {
        const val = Math.pow(1.01, i + 1);
        const cls = i >= 356 ? ' is-hot' : (val >= 13 ? ' is-warm' : '');
        cells += '<i class="vc-cell' + cls + '" style="--i:' + (i * 0.55).toFixed(2) + '"></i>';
      }
      compound.innerHTML =
        '<div class="vis-compound">' +
          '<div class="vis-compound__readout">' +
            '<div class="vc-stat"><span>Día 1</span><b>1,01</b></div>' +
            '<span class="vc-arrow">→</span>' +
            '<div class="vc-stat vc-stat--hot"><span>Día 365</span><b>37,8×</b></div>' +
          '</div>' +
          '<div class="vc-grid" aria-hidden="true">' + cells + '</div>' +
        '</div>';
    }

    // 66 ticks · formación de hábitos
    const days = $('[data-vis="days"]', list);
    if (days) {
      let ticks = '';
      for (let i = 0; i < 66; i++) {
        const noise = Math.sin(i * 1.63) * 5 + Math.cos(i * 0.71) * 3;
        let h = 24 + 58 * (1 - Math.exp(-(i + 1) / 26)) + noise;
        let cls = '';
        if (i >= 44 && i < 65) cls = ' is-automatic';
        if (i === 65) { cls = ' is-median'; h = 100; }
        ticks += '<i class="' + cls.trim() + '" style="--i:' + i + ';height:' + clamp(h, 18, 100).toFixed(1) + '%"></i>';
      }
      days.innerHTML =
        '<div class="vis-days">' +
          '<div class="vd__top"><b>La automaticidad llega en meseta, no en línea recta.</b><span>Mediana 66 días · rango 18–254</span></div>' +
          '<div class="vd__ticks" aria-hidden="true">' + ticks + '</div>' +
          '<div class="vd__scale" aria-hidden="true"><span>Día 18 · los más rápidos</span><span>Día 66 · mediana</span><span>Día 254 · los más lentos</span></div>' +
        '</div>';
    }

    // intención vs plan
    const intent = $('[data-vis="intent"]', list);
    if (intent) {
      intent.innerHTML =
        '<div class="vis-intent">' +
          '<div class="vi__col">' +
            '<div class="vi__label"><span>Intención sola</span><b>×1</b></div>' +
            '<div class="vi__track"><i style="--w:36%"></i></div>' +
          '</div>' +
          '<div class="vi__col vi__col--hot">' +
            '<div class="vi__label"><span>Intención + plan «cuándo, dónde, cómo»</span><b>×2 más probable</b></div>' +
            '<div class="vi__track"><i style="--w:72%"></i></div>' +
          '</div>' +
          '<div class="vi__note"><span>Representación esquemática del efecto medio</span><span><b>d = 0,65</b> · 94 estudios</span></div>' +
        '</div>';
    }

    // 100 dots · mente divagando (47 naranjas)
    const mind = $('[data-vis="mind"]', list);
    if (mind) {
      // deterministic shuffle so the orange dots spread naturally
      const order = Array.from({ length: 100 }, (_, i) => i);
      let seed = 20260316;
      for (let i = order.length - 1; i > 0; i--) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const j = seed % (i + 1);
        const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
      }
      const wander = new Set(order.slice(0, 47));
      let cells = '';
      for (let i = 0; i < 100; i++) {
        cells += '<i class="' + (wander.has(i) ? 'is-wander' : '') + '" style="--i:' + i + '"></i>';
      }
      mind.innerHTML =
        '<div class="vis-mind">' +
          '<div class="vm__grid" aria-hidden="true">' + cells + '</div>' +
          '<div class="vm__legend">' +
            '<div><i></i><span>Mente divagando</span><b>47%</b></div>' +
            '<div><i></i><span>Presente en lo que hace</span><b>53%</b></div>' +
          '</div>' +
        '</div>';
    }

    // accordion
    const items = $$('.ev', list);
    function setOpen(item, open) {
      item.classList.toggle('is-open', open);
      const head = $('.ev__head', item);
      if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    items.forEach((item) => {
      const head = $('.ev__head', item);
      if (!head) return;
      head.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        if (isOpen) {
          setOpen(item, false);
        } else {
          items.forEach(other => setOpen(other, false));
          setOpen(item, true);
        }
        setTimeout(() => window.Crecer.refresh(), 40);
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     6 · HISTORIAS (carrusel con autoplay, swipe y progreso)
     ═══════════════════════════════════════════════════════════ */
  function initStories() {
    const section = $('#historias');
    if (!section) return;
    const viewport = $('#storiesViewport');
    const track = $('#storiesTrack');
    const slides = $$('.story', track);
    const bars = $$('.story-bar', section);
    const cur = $('#storyCur');
    const prev = $('#storyPrev');
    const next = $('#storyNext');
    const stage = $('.stories__stage', section);
    const controls = $('.stories__controls', section);
    const total = slides.length;
    if (!viewport || !track || !total) return;

    const DURATION = 8000;
    let index = 0;
    let elapsed = 0;
    let last = null;
    let inView = false;
    let hovering = false;
    let focusPaused = false;
    let dragging = false, dragStartX = 0, dragStartY = 0, dragX = 0, dragLocked = false, activePointer = null;

    bars.forEach((bar, i) => {
      bar.setAttribute('role', 'tab');
      bar.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      bar.addEventListener('click', () => goTo(i));
    });

    function paint() {
      track.style.transform = 'translate3d(-' + (index * 100) + '%,0,0)';
      slides.forEach((s, i) => {
        const on = i === index;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
      bars.forEach((b, i) => {
        b.classList.toggle('is-active', i === index);
        b.classList.toggle('is-done', i < index);
        b.setAttribute('aria-selected', i === index ? 'true' : 'false');
        b.style.setProperty('--sp', i < index ? '1' : '0');
      });
      if (cur) cur.textContent = String(index + 1).padStart(2, '0');
    }

    function goTo(i, keepElapsed) {
      index = ((i % total) + total) % total;
      if (!keepElapsed) elapsed = 0;
      last = null;
      paint();
    }

    function tick(ts) {
      if (last === null) last = ts;
      const dt = Math.min(100, ts - last);
      last = ts;
      const playing = inView && !hovering && !focusPaused && !dragging && !reduceMotion.matches && !document.hidden;
      if (playing) {
        elapsed += dt;
        if (elapsed >= DURATION) {
          elapsed = 0;
          goTo(index + 1, true);
        }
      }
      const activeBar = bars[index];
      if (activeBar && !activeBar.classList.contains('is-done')) {
        activeBar.style.setProperty('--sp', clamp(elapsed / DURATION, 0, 1).toFixed(4));
      }
      requestAnimationFrame(tick);
    }

    if (prev) prev.addEventListener('click', () => goTo(index - 1));
    if (next) next.addEventListener('click', () => goTo(index + 1));

    // pause on hover / focus / offscreen
    [stage, controls].forEach(el => {
      if (!el) return;
      el.addEventListener('pointerenter', () => { hovering = true; });
      el.addEventListener('pointerleave', () => { hovering = false; });
      el.addEventListener('focusin', () => { focusPaused = true; });
      el.addEventListener('focusout', () => { focusPaused = false; });
    });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { inView = entry.isIntersecting; });
      }, { threshold: 0.25 });
      io.observe(section);
    } else {
      inView = true;
    }

    // keyboard arrows when focus is inside the stories section
    section.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.target && e.target.tagName === 'A') return;
      e.preventDefault();
      goTo(index + (e.key === 'ArrowRight' ? 1 : -1));
    });

    // touch swipe
    viewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      dragging = true;
      dragLocked = false;
      activePointer = e.pointerId;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragX = 0;
      try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
    });
    viewport.addEventListener('pointermove', (e) => {
      if (!dragging || e.pointerId !== activePointer) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (!dragLocked) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          dragging = false;
          return;
        }
        if (Math.abs(dx) > 9 && Math.abs(dx) > Math.abs(dy)) dragLocked = true;
      }
      if (!dragLocked) return;
      dragX = dx;
      track.style.transition = 'none';
      track.style.transform = 'translate3d(calc(' + (-index * 100) + '% + ' + dragX.toFixed(1) + 'px),0,0)';
    });
    function endDrag(e) {
      if (!dragging || (e && e.pointerId !== activePointer)) return;
      dragging = false;
      track.style.transition = '';
      if (dragLocked && Math.abs(dragX) > 52) {
        goTo(index + (dragX < 0 ? 1 : -1));
      } else {
        paint();
      }
      dragLocked = false;
      dragX = 0;
      activePointer = null;
    }
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    paint();
    requestAnimationFrame(tick);
  }

  /* ─────────── boot ─────────── */
  function boot() {
    initMap();
    initMethod();
    initSystem();
    initBuilder();
    initScience();
    initStories();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
