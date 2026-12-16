/* ═══════════════════════════════════════════════════════════
   CRECER LAB · core.js
   Preloader, nav, reveal, manifiesto, FAQ, CTA, legal, scroll engine
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let reduced = reduceMotion.matches;

  /* ─────────── shared scroll engine ─────────── */
  const scrollSubs = [];
  const resizeSubs = [];
  let ticking = false;

  function flushScroll() {
    ticking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    for (let i = 0; i < scrollSubs.length; i++) {
      try { scrollSubs[i](y, vh); } catch (err) { /* keep the page alive */ }
    }
  }
  function requestScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(flushScroll);
    }
  }

  window.Crecer = {
    onScroll(fn) {
      scrollSubs.push(fn);
      fn(window.scrollY || 0, window.innerHeight || 0);
    },
    onResize(fn) {
      resizeSubs.push(fn);
    },
    refresh() {
      for (let i = 0; i < resizeSubs.length; i++) {
        try { resizeSubs[i](); } catch (err) {}
      }
      requestScroll();
    },
    reduceMotion: () => reduced,
    clamp,
    toast(msg) {
      const el = $('#toast');
      if (!el) return;
      el.innerHTML = '<i>✦</i>' + msg;
      el.classList.add('is-on');
      clearTimeout(window.__crecerToast);
      window.__crecerToast = setTimeout(() => el.classList.remove('is-on'), 3000);
    }
  };

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', () => {
    for (let i = 0; i < resizeSubs.length; i++) {
      try { resizeSubs[i](); } catch (err) {}
    }
    requestScroll();
  }, { passive: true });

  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener('change', (e) => {
      reduced = e.matches;
      requestScroll();
    });
  }

  /* ─────────── preloader ─────────── */
  function initPreloader() {
    const pre = $('#preloader');
    const count = $('#preCount');
    const hero = $('.hero');
    const body = document.body;

    function finish(instant) {
      body.classList.remove('is-loading');
      if (hero) hero.classList.add('is-ready');
      if (pre) {
        pre.classList.add('is-done');
        if (instant) pre.parentNode && pre.parentNode.removeChild(pre);
        else setTimeout(() => { pre.parentNode && pre.parentNode.removeChild(pre); }, 200);
      }
      requestScroll();
    }

    if (!pre || reduced) {
      if (hero) hero.classList.add('is-ready');
      finish(true);
      document.dispatchEvent(new CustomEvent('crecer:hero'));
      return;
    }

    let start = null;
    const duration = 1020;

    function step(ts) {
      if (start === null) start = ts;
      const t = clamp((ts - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      if (count) count.textContent = String(Math.round(eased * 100)).padStart(2, '0');
      pre.style.setProperty('--p', eased.toFixed(4));
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        pre.style.setProperty('--p', '1');
        if (count) count.textContent = '100';
        setTimeout(open, 180);
      }
    }

    function open() {
      pre.classList.add('is-opening');
      if (hero) hero.classList.add('is-ready');
      document.dispatchEvent(new CustomEvent('crecer:hero'));
      setTimeout(() => finish(false), 760);
    }

    requestAnimationFrame(step);
    // safety net: never leave the page locked
    setTimeout(() => {
      if (body.classList.contains('is-loading')) finish(false);
    }, 4200);
  }

  /* ─────────── nav: theme, progress, active link, scrolled ─────────── */
  function initNav() {
    const nav = $('#nav');
    if (!nav) return;
    const markers = $$('[data-nav]');
    const progress = $('#navProgress');
    const links = $$('.nav__link');
    const sections = links.map(a => {
      const id = (a.getAttribute('href') || '').slice(1);
      return { link: a, el: document.getElementById(id) };
    }).filter(x => x.el);

    function update(y, vh) {
      const probe = 44;
      let theme = 'light';
      for (let i = 0; i < markers.length; i++) {
        const r = markers[i].getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) {
          theme = markers[i].getAttribute('data-nav') || 'light';
        }
      }
      nav.classList.toggle('nav--dark', theme === 'dark');
      nav.classList.toggle('nav--orange', theme === 'orange');
      nav.classList.toggle('nav--sage', theme === 'sage');
      nav.classList.toggle('is-scrolled', y > 22);

      if (progress) {
        const max = Math.max(1, document.documentElement.scrollHeight - vh);
        progress.style.transform = 'scaleX(' + clamp(y / max, 0, 1).toFixed(4) + ')';
      }

      const mid = y + vh * 0.42;
      let activeId = '';
      for (let i = 0; i < sections.length; i++) {
        const r = sections[i].el.getBoundingClientRect();
        const top = r.top + y;
        const bottom = top + sections[i].el.offsetHeight;
        if (mid >= top && mid < bottom) activeId = sections[i].el.id;
      }
      for (let i = 0; i < sections.length; i++) {
        sections[i].link.classList.toggle('is-active', sections[i].el.id === activeId);
      }
    }

    window.Crecer.onScroll(update);
  }

  /* ─────────── mobile menu ─────────── */
  function initMenu() {
    const burger = $('#navBurger');
    const menu = $('#mobileMenu');
    const nav = $('#nav');
    if (!burger || !menu) return;
    const links = $$('a', menu);
    links.forEach((a, i) => a.style.setProperty('--i', i));

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.classList.toggle('menu-open', open);
      if (open && nav) {
        nav.classList.remove('nav--dark', 'nav--orange');
        nav.classList.add('nav--sage');
      }
      if (open && links[0]) setTimeout(() => links[0].focus({ preventScroll: true }), 320);
    }

    burger.addEventListener('click', () => {
      const open = !menu.classList.contains('is-open');
      setOpen(open);
      if (!open) window.Crecer.refresh();
    });
    links.forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      const isOpen = menu.classList.contains('is-open');
      if (!isOpen) return;
      if (e.key === 'Escape') {
        setOpen(false);
        burger.focus({ preventScroll: true });
        return;
      }
      if (e.key === 'Tab' && links.length) {
        const first = links[0];
        const lastLink = links[links.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !menu.contains(active))) {
          e.preventDefault();
          lastLink.focus();
        } else if (!e.shiftKey && (active === lastLink || !menu.contains(active))) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1060 && menu.classList.contains('is-open')) setOpen(false);
    }, { passive: true });
  }

  /* ─────────── reveal on scroll ─────────── */
  function initReveal() {
    const items = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || reduced) {
      items.forEach(el => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    items.forEach(el => io.observe(el));
  }

  /* ─────────── magnetic buttons ─────────── */
  function initMagnetic() {
    if (!finePointer.matches || reduced) return;
    $$('.magnetic').forEach(el => {
      let raf = 0, tx = 0, ty = 0;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 12;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 9;
        if (!raf) raf = requestAnimationFrame(() => {
          raf = 0;
          if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
            el.style.translate = tx.toFixed(2) + 'px ' + ty.toFixed(2) + 'px';
          }
        });
      });
      el.addEventListener('pointerleave', () => {
        el.style.translate = '';
      });
    });
  }

  /* ─────────── manifiesto: palabra a palabra ─────────── */
  function initManifesto() {
    const section = $('#manifiesto');
    const text = $('#manifestoText');
    if (!section || !text) return;
    const words = [];

    function wrap(node) {
      const frag = document.createDocumentFragment();
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/);
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement('span');
              span.className = 'mw';
              span.textContent = part;
              words.push(span);
              frag.appendChild(span);
            }
          });
        } else if (child.nodeType === 1) {
          const clone = child.cloneNode(false);
          clone.appendChild(wrap(child));
          frag.appendChild(clone);
        }
      });
      return frag;
    }

    const fragment = wrap(text);
    text.textContent = '';
    text.appendChild(fragment);

    let wasComplete = false;
    function update(y, vh) {
      if (window.innerWidth <= 960) {
        words.forEach(w => w.classList.add('is-on'));
        section.classList.add('is-complete');
        section.style.setProperty('--mp', '1');
        return;
      }
      const r = section.getBoundingClientRect();
      const total = section.offsetHeight - vh;
      const p = clamp(total > 0 ? -r.top / total : 0, 0, 1);
      const reveal = clamp((p - 0.035) / 0.78, 0, 1);
      const count = Math.ceil(reveal * words.length - 0.001);
      for (let i = 0; i < words.length; i++) {
        words[i].classList.toggle('is-on', i < count);
      }
      section.style.setProperty('--mp', p.toFixed(4));
      const complete = count >= words.length;
      section.classList.toggle('is-complete', complete);
      wasComplete = complete;
    }
    window.Crecer.onScroll(update);
  }

  /* ─────────── FAQ acordeón ─────────── */
  function initFaq() {
    const items = $$('.faq-item');
    if (!items.length) return;
    items.forEach((item) => {
      const btn = $('.faq-q', item);
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        // If this item is already open, keep one item open at all times (cleaner reading)
        if (isOpen) return;
        items.forEach((other) => {
          other.classList.remove('is-open');
          const b = $('.faq-q', other);
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        requestScroll();
      });
    });
  }

  /* ─────────── CTA form + confetti ─────────── */
  function initCta() {
    const form = $('#ctaForm');
    const input = $('#ctaEmail');
    const note = $('#ctaNote');
    const success = $('#ctaSuccess');
    const confetti = $('#ctaConfetti');
    if (!form || !input || !note || !success) return;
    const defaultNote = note.textContent;
    const emailRe = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    function setError(msg) {
      form.classList.remove('is-error');
      // restart shake animation
      void form.offsetWidth;
      form.classList.add('is-error');
      input.setAttribute('aria-invalid', 'true');
      note.textContent = msg;
      note.setAttribute('role', 'alert');
    }
    function clearError() {
      if (!form.classList.contains('is-error')) return;
      form.classList.remove('is-error');
      input.removeAttribute('aria-invalid');
      note.textContent = defaultNote;
      note.removeAttribute('role');
    }

    input.addEventListener('input', clearError);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = input.value.trim();
      if (!value) {
        setError('Escribe tu email para reservar tu sitio.');
        input.focus();
        return;
      }
      if (!emailRe.test(value)) {
        setError('Casi: ese email no parece completo. Revísalo.');
        input.focus();
        return;
      }
      clearError();
      try { localStorage.setItem('crecerlab_beta_email', value); } catch (err) {}
      form.hidden = true;
      success.hidden = false;
      success.setAttribute('tabindex', '-1');
      burst(success);
      setTimeout(() => {
        try { success.focus({ preventScroll: true }); } catch (err) {}
      }, 120);
      window.Crecer.toast('Sitio reservado en la beta de Crecer Lab.');
    });

    function burst(origin) {
      if (!confetti || reduced) return;
      const colors = ['#FFFFFF', '#1D1C19', '#FFD2BF', '#FFE7A8', '#F7F4ED'];
      confetti.innerHTML = '';
      const r = origin.getBoundingClientRect();
      const host = confetti.getBoundingClientRect();
      const ox = clamp(r.left + r.width / 2 - host.left, 0, host.width);
      const oy = clamp(r.top + 10 - host.top, 0, host.height);
      const total = 74;
      for (let i = 0; i < total; i++) {
        const piece = document.createElement('i');
        const angle = (Math.PI * 2 * i) / total + Math.random() * 0.3;
        const dist = 120 + Math.random() * 420;
        const dx = Math.cos(angle) * dist * 0.9;
        const up = 60 + Math.random() * 140;
        piece.style.setProperty('--x', ox + 'px');
        piece.style.setProperty('--y', (oy - up) + 'px');
        piece.style.setProperty('--dx', dx.toFixed(1) + 'px');
        piece.style.setProperty('--s', (5 + Math.random() * 7).toFixed(1) + 'px');
        piece.style.setProperty('--c', colors[i % colors.length]);
        piece.style.setProperty('--r', i % 3 === 0 ? '50%' : (i % 3 === 1 ? '2px' : '1px'));
        piece.style.setProperty('--dur', (3.2 + Math.random() * 2.2).toFixed(2) + 's');
        piece.style.setProperty('--delay', (Math.random() * 0.35).toFixed(2) + 's');
        piece.style.setProperty('--rot', (360 + Math.random() * 900).toFixed(0) + 'deg');
        confetti.appendChild(piece);
      }
      setTimeout(() => { confetti.innerHTML = ''; }, 6200);
    }
  }

  /* ─────────── legal dialog ─────────── */
  const LEGAL = {
    privacidad: {
      title: 'Privacidad, en claro',
      body: [
        '<strong>Lo primero:</strong> tus datos son tuyos. En Crecer Lab recogemos solo lo imprescindible para darte acceso a la beta y acompañar tu mapa.',
        'Si dejas tu email en el formulario de acceso anticipado, lo usamos únicamente para enviarte tu invitación y las cartas dominicales que hayas aceptado. Nunca lo vendemos ni lo cedemos a terceros con fines publicitarios.',
        'Tus notas, check-ins y rituales se guardan cifrados y asociados a tu cuenta. Puedes exportarlos o borrar tu cuenta y toda tu información desde ajustes, sin preguntas incómodas.',
        'No usamos tus notas para entrenar modelos de inteligencia artificial. Este sitio no utiliza cookies publicitarias ni rastreadores de terceros.',
        '<strong>Contacto:</strong> hola@crecerlab.com — respondemos en un máximo de 5 días laborables. Este texto es una versión beta informativa y se completará con la política definitiva antes del lanzamiento.'
      ]
    },
    terminos: {
      title: 'Términos de la beta',
      body: [
        '<strong>Qué es Crecer Lab:</strong> una herramienta digital de crecimiento personal, organización y autoconocimiento basada en rituales pequeños, check-ins y revisión semanal.',
        '<strong>Qué no es:</strong> no es un servicio sanitario ni psicológico. No diagnostica, no trata trastornos y no sustituye la atención profesional. Si atraviesas una crisis, acude a un profesional o a los servicios de emergencia de tu zona.',
        'Durante la beta privada el acceso es gratuito y por invitación. Podemos introducir cambios en el producto y en estas condiciones; los anunciaremos con antelación razonable por email.',
        'Las historias de la web son ilustrativas y reproducen patrones de uso reales de nuestro programa piloto; los nombres acompañan a personas participantes que consintieron su publicación.',
        'Puedes dejar de usar el servicio y cancelar tu cuenta en cualquier momento desde ajustes o escribiendo a hola@crecerlab.com.'
      ]
    },
    cookies: {
      title: 'Cookies y almacenamiento',
      body: [
        'Crecer Lab no usa cookies publicitarias, píxeles de redes sociales ni rastreadores de terceros.',
        'Solo guardamos almacenamiento técnico local en tu navegador para recordar tus preferencias (por ejemplo, el ritual que has diseñado o si ya te has apuntado a la beta). Es información que permanece en tu dispositivo y puedes borrar desde los ajustes de tu navegador.',
        'Si en el futuro incorporamos analítica respetuosa para mejorar el producto, será opcional y anónima, y lo indicaremos con un aviso claro antes de activarla.',
        'Las fuentes y la librería de animaciones se sirven desde este mismo dominio, sin llamadas a servidores externos.'
      ]
    }
  };

  function initLegal() {
    const dialog = $('#legalDialog');
    if (!dialog) return;
    const title = $('#legalTitle');
    const body = $('#legalBody');
    const close = $('#legalClose');
    const openers = $$('[data-legal]');

    openers.forEach(btn => {
      btn.addEventListener('click', () => {
        const data = LEGAL[btn.getAttribute('data-legal')] || LEGAL.privacidad;
        title.textContent = data.title;
        body.innerHTML = data.body.map(p => '<p>' + p + '</p>').join('');
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      });
    });
    if (close) close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  /* ─────────── footer: reloj Madrid + volver arriba ─────────── */
  function initFooter() {
    const clock = $('#footerClock');
    if (clock) {
      const updateClock = () => {
        try {
          const fmt = new Intl.DateTimeFormat('es-ES', {
            timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
          });
          clock.textContent = fmt.format(new Date());
        } catch (err) {
          const d = new Date();
          clock.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
        }
      };
      updateClock();
      setInterval(updateClock, 20000);
    }
    const backTop = $('#backTop');
    if (backTop) {
      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      });
    }
  }

  /* ─────────── boot ─────────── */
  function boot() {
    if ('scrollRestoration' in history) {
      try { history.scrollRestoration = 'manual'; } catch (err) {}
    }
    window.scrollTo(0, 0);

    initNav();
    initMenu();
    initReveal();
    initMagnetic();
    initManifesto();
    initFaq();
    initCta();
    initLegal();
    initFooter();
    initPreloader();

    // refresh the scroll engine once everything is laid out
    window.addEventListener('load', () => {
      window.Crecer.refresh();
    });
    setTimeout(() => window.Crecer.refresh(), 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
