/* KGLOW STOREBYN · keyboard + screen-reader support for overlays.
   Adds, without touching the visuals or main.js logic:
   - focus trap while the mobile menu, cart drawer, checkout modal, info modal or reel lightbox is open;
   - background made inert for assistive tech while an overlay is open;
   - focus returns to the control that opened the overlay (without scrolling the page);
   - search: aria-expanded + Esc returns focus to the search button;
   - quiz: focus follows the new question for keyboard users;
   - gallery zoom: Enter / Space toggles zoom, Esc zooms out. */
(() => {
  const $ = s => document.querySelector(s);
  const T = {
    it: { zoom: 'Ingrandisci l’immagine', zoomOut: 'Riduci l’immagine' },
    en: { zoom: 'Zoom into the image', zoomOut: 'Zoom out of the image' }
  };
  const L = () => (document.documentElement.lang === 'en' ? T.en : T.it);
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';
  const shown = el => {
    if (el.hidden || el.closest('[hidden]')) return false;
    if (!el.getClientRects().length) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none';
  };

  // topmost first
  const OVERLAYS = [
    { id: 'lb', isOpen: el => el.classList.contains('on'), scope: () => [$('#lb')] },
    { id: 'infoModal', isOpen: el => el.classList.contains('on'), scope: () => [$('#infoModal')], first: '.modal-x' },
    { id: 'modal', isOpen: el => el.classList.contains('on'), scope: () => [$('#modal')], first: '#modalClose' },
    { id: 'drawer', isOpen: el => el.classList.contains('on'), scope: () => [$('#drawer')] },
    { id: 'mmenu', isOpen: el => el.classList.contains('is-open'), scope: () => [$('#burger'), $('#mmenu')], keepHeader: true }
  ].filter(o => document.getElementById(o.id));

  const state = new Map(); // id -> { open, opener }
  const topOpen = () => OVERLAYS.find(o => o.isOpen(document.getElementById(o.id)));

  let inerted = [];
  function setInert(o) {
    inerted.forEach(el => { el.inert = false; });
    inerted = [];
    if (!o) return;
    const roots = o.scope().filter(Boolean).map(el => { let n = el; while (n.parentElement && n.parentElement !== document.body) n = n.parentElement; return n; });
    // an overlay opened on top of another one (checkout modal over the cart) keeps the lower one inert too
    Array.from(document.body.children).forEach(el => {
      if (roots.includes(el) || el.tagName === 'SCRIPT' || el.classList.contains('toast') || el.classList.contains('scrim')) return;
      if (o.keepHeader && el.id === 'hdr') return;
      if (!el.inert) { el.inert = true; inerted.push(el); }
    });
  }

  function sync() {
    OVERLAYS.forEach(o => {
      const el = document.getElementById(o.id);
      const st = state.get(o.id) || { open: false, opener: null };
      const now = o.isOpen(el);
      if (now && !st.open) {
        const a = document.activeElement;
        st.opener = a && a !== document.body && !el.contains(a) ? a : st.opener;
        if (o.first) setTimeout(() => { const f = el.querySelector(o.first); if (f && o.isOpen(el) && !el.contains(document.activeElement)) f.focus({ preventScroll: true }); }, 60);
      } else if (!now && st.open) {
        const back = st.opener; st.opener = null;
        // only pull focus back if it was inside the overlay (or lost to <body>)
        const a = document.activeElement;
        if (back && back.isConnected && (!a || a === document.body || el.contains(a) || (o.id === 'mmenu' && a === $('#burger')))) {
          requestAnimationFrame(() => { if (shown(back)) back.focus({ preventScroll: true }); });
        }
      }
      st.open = now; state.set(o.id, st);
    });
    setInert(topOpen());
  }
  const mo = new MutationObserver(sync);
  OVERLAYS.forEach(o => mo.observe(document.getElementById(o.id), { attributes: true, attributeFilter: ['class', 'aria-hidden'] }));

  // focus without moving the (locked) page; scroll only the overlay's own scroll box if needed
  function focusInPlace(el) {
    el.focus({ preventScroll: true });
    let box = el.parentElement;
    while (box && box !== document.body) {
      const oy = getComputedStyle(box).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && box.scrollHeight > box.clientHeight) break;
      box = box.parentElement;
    }
    if (!box || box === document.body) return;
    const r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (r.top < b.top) box.scrollTop -= b.top - r.top + 12;
    else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom + 12;
  }

  // focus trap
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const o = topOpen(); if (!o) return;
    const items = o.scope().filter(Boolean).flatMap(root => [root].concat(Array.from(root.querySelectorAll(FOCUSABLE)))).filter(el => el.matches(FOCUSABLE) && shown(el));
    if (!items.length) return;
    // move focus ourselves: the scope can be split across the DOM (burger in the header + menu panel)
    e.preventDefault();
    const i = items.indexOf(document.activeElement), n = items.length;
    const next = i === -1 ? (e.shiftKey ? n - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + n) % n;
    focusInPlace(items[next]);
  }, true);

  // search panel
  const sBtn = $('#searchBtn'), sPanel = $('#search');
  if (sBtn && sPanel) {
    sBtn.setAttribute('aria-controls', 'search'); sBtn.setAttribute('aria-expanded', 'false');
    let wasOpen = false;
    new MutationObserver(() => {
      const open = !sPanel.hidden; sBtn.setAttribute('aria-expanded', String(open));
      if (wasOpen && !open && (sPanel.contains(document.activeElement) || document.activeElement === document.body)) sBtn.focus({ preventScroll: true });
      wasOpen = open;
    }).observe(sPanel, { attributes: true, attributeFilter: ['hidden'] });
    const inp = $('#searchInput'); if (inp) { inp.setAttribute('aria-controls', 'searchRes'); }
    const res = $('#searchRes'); if (res) { res.setAttribute('aria-live', 'polite'); }
  }

  // quiz: keep keyboard focus inside the card when it re-renders
  const card = $('#quizCard');
  if (card) {
    let focusWasIn = false;
    card.addEventListener('focusin', () => { focusWasIn = true; });
    card.addEventListener('focusout', e => { if (e.relatedTarget && !card.contains(e.relatedTarget)) focusWasIn = false; });
    new MutationObserver(() => {
      if (!focusWasIn) return;
      const a = document.activeElement;
      if (a && a !== document.body && card.contains(a)) return;
      if (a && a !== document.body && !card.contains(a)) { focusWasIn = false; return; }
      const h = card.querySelector('.q-title'); if (!h) return;
      h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
    }).observe(card, { childList: true });
  }

  // gallery zoom from the keyboard
  const g = $('#gMain');
  if (g) {
    g.tabIndex = 0; g.setAttribute('role', 'button');
    const label = () => { const z = g.classList.contains('zoom'); g.setAttribute('aria-pressed', String(z)); g.setAttribute('aria-label', z ? L().zoomOut : L().zoom); };
    const setZoom = z => {
      const im = $('#gMainImg'); g.classList.toggle('zoom', z);
      if (im) { im.style.transformOrigin = '50% 50%'; im.style.transform = z ? '' : `scale(${g.dataset.z || 1})`; }
      label();
    };
    g.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoom(!g.classList.contains('zoom')); }
      else if (e.key === 'Escape' && g.classList.contains('zoom')) { e.stopPropagation(); setZoom(false); }
    });
    new MutationObserver(label).observe(g, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    label();
  }

  sync();
})();
