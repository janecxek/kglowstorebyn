/* motion-kit.js — Framer-style motion for static HTML mockups. No dependencies (Lenis optional via CDN).
   Defaults are tuned to what Framer Marketplace templates actually ship (see playbook).

   Usage: <script src="motion-kit.js" defer></script>  then mark up elements:

   data-appear="up|down|left|right|fade|blur|scale|clip"   reveal when scrolled into view
     data-delay="0.1"  data-dur="0.8"  data-dist="40"  data-blur="10"  data-once="false"
   data-stagger="0.08"            on a parent: children with data-appear get incremental delays
   data-split="words|chars|lines" text reveal, each piece slides up from a mask (data-delay works)
   data-parallax="0.2"            moves at a fraction of scroll speed (negative = opposite)
   data-scroll-scale="0.9"        scales from value → 1 while entering (hero images, video cards)
   data-ticker="40"               infinite marquee, px/second; data-ticker-dir="-1" reverses; pauses on hover
   data-count="1200"              counts up when visible (data-suffix="+", data-decimals="0")
   data-magnetic="0.3"            element drifts toward the cursor on hover
   data-sticky-stack              on a list: children stick and scale down as the next one covers them
   data-nav-hide                  on the nav: hides on scroll down, shows on scroll up
   data-cursor                    on <body>: custom dot cursor that grows over links (data-cursor-label on targets)
   data-hover="lift|tilt"         card hover micro-interactions
   data-scrub-text="0.18"         paragraph whose words light up from faint to full while you scroll (inline <img> allowed)
   data-expand="5"                on a row: children are cards; hovered/clicked card grows to 5x (adds .is-open)
   window.MK_SMOOTH = true        before load: enables Lenis smooth scroll if window.Lenis is present
*/
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';          // expo-out feel, closest to Framer appear springs
  const EASE_IO = 'cubic-bezier(0.44, 0, 0.56, 1)';       // Framer default tween ease
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- smooth scroll (Lenis) ---------- */
  let lenis = null;
  function initSmooth() {
    if (!window.MK_SMOOTH || !window.Lenis || reduce) return;
    lenis = new window.Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = document.querySelector(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -80 }); } }));
  }

  /* ---------- split text ---------- */
  function split(el) {
    const mode = el.dataset.split;
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    let i = 0;
    const piece = txt => { const m = document.createElement('span'); m.className = 'mk-m'; m.setAttribute('aria-hidden', 'true'); m.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding:.16em .14em .24em 0;margin:-.16em -.14em -.24em 0'; const p = document.createElement('span'); p.className = 'mk-p'; p.style.cssText = 'display:inline-block;transform:translateY(105%);will-change:transform'; p.dataset.i = i++; p.textContent = txt; m.appendChild(p); return m; };
    // walk text nodes, keep inline elements such as <em>, <strong>, <br>
    const walk = node => [...node.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
          if (mode === 'chars') { const word = document.createElement('span'); word.style.cssText = 'display:inline-block;white-space:nowrap'; [...w].forEach(ch => word.appendChild(piece(ch))); f.appendChild(word); }
          else f.appendChild(piece(w));
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    });
    walk(el);
    {
      if (mode === 'lines') {
        const ps = $$('.mk-p', el); let top = null, line = -1;
        ps.forEach(p => { const y = Math.round(p.parentElement.getBoundingClientRect().top); if (top === null || Math.abs(y - top) > 4) { top = y; line++; } p.dataset.i = line; });
      }
    }
  }
  function playSplit(el) {
    const base = parseFloat(el.dataset.delay || 0);
    const step = el.dataset.split === 'chars' ? 0.025 : el.dataset.split === 'lines' ? 0.12 : 0.06;
    const dur = parseFloat(el.dataset.dur || (el.dataset.split === 'chars' ? 0.7 : 0.9));
    $$('.mk-p', el).forEach(p => { const a = p.animate([{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }], { duration: dur * 1000, delay: (base + p.dataset.i * step) * 1000, easing: EASE, fill: 'forwards' }); a.finished.then(() => { p.style.transform = 'none'; a.cancel(); p.parentElement.style.overflow = 'visible'; }).catch(() => {}); });
  }

  /* ---------- appear ---------- */
  function fromFrame(el) {
    const kind = el.dataset.appear || 'up';
    const d = parseFloat(el.dataset.dist || 40), b = parseFloat(el.dataset.blur || 0);
    const f = { opacity: 0 };
    if (kind === 'up') f.transform = `translateY(${d}px)`;
    if (kind === 'down') f.transform = `translateY(${-d}px)`;
    if (kind === 'left') f.transform = `translateX(${d}px)`;
    if (kind === 'right') f.transform = `translateX(${-d}px)`;
    if (kind === 'scale') f.transform = 'scale(.92)';
    if (kind === 'blur') { f.filter = `blur(${b || 10}px)`; f.transform = `translateY(${d / 2}px)`; }
    else if (b) f.filter = `blur(${b}px)`;
    if (kind === 'clip') { f.opacity = 1; f.clipPath = 'inset(100% 0 0 0)'; f.transform = 'scale(1.08)'; }
    return f;
  }
  function toFrame(el) { const k = el.dataset.appear; const t = { opacity: 1, transform: 'none' }; if (k === 'blur' || el.dataset.blur) t.filter = 'blur(0px)'; if (k === 'clip') t.clipPath = 'inset(0% 0 0 0)'; return t; }
  // 'clip' animates the first child (e.g. the <img>) so the observed wrapper is never clipped itself
  const tgt = el => (el.dataset.appear === 'clip' && el.firstElementChild) ? el.firstElementChild : el;
  function prepAppear(el) { const f = fromFrame(el); Object.assign(tgt(el).style, f); }
  function playAppear(el) {
    const dur = parseFloat(el.dataset.dur || (el.dataset.appear === 'clip' ? 1.2 : 0.8));
    const t = tgt(el);
    t.animate([fromFrame(el), toFrame(el)], { duration: dur * 1000, delay: parseFloat(el.dataset.delay || 0) * 1000, easing: EASE, fill: 'forwards' })
      .finished.then(() => { if (el.dataset.once !== 'false') { t.style.opacity = 1; t.style.transform = ''; t.style.filter = ''; t.style.clipPath = ''; } }).catch(() => {});
  }

  function initReveal() {
    $$('[data-stagger]').forEach(p => { const s = parseFloat(p.dataset.stagger) || 0.08; const b = parseFloat(p.dataset.delay || 0); $$('[data-appear],[data-split]', p).forEach((c, i) => { if (!c.dataset.delay) c.dataset.delay = (b + i * s).toFixed(3); }); });
    $$('[data-split]').forEach(split);
    if (reduce) { $$('[data-appear]').forEach(e => { e.style.opacity = 1; tgt(e).style.clipPath = ''; }); $$('.mk-p').forEach(p => p.style.transform = 'none'); return; }
    $$('[data-appear]').forEach(prepAppear);
    const io = new IntersectionObserver(es => es.forEach(e => {
      const el = e.target;
      if (e.isIntersecting) { if (window.__mkPending) { if (!window.__mkPending.has(el) && el.dataset.once !== 'false') return; window.__mkPending.delete(el); } el.dataset.split ? playSplit(el) : playAppear(el); if (el.dataset.once !== 'false') io.unobserve(el); }
      else if (el.dataset.once === 'false' && !el.dataset.split) prepAppear(el);
    }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    $$('[data-appear],[data-split]').forEach(el => io.observe(el));
    // safety net: anything already scrolled into (or past) view gets revealed even if the observer never fired
    const pending = new Set($$('[data-appear],[data-split]'));
    const play = el => { if (!pending.has(el)) return; pending.delete(el); io.unobserve(el); el.dataset.split ? playSplit(el) : playAppear(el); };
    const sweep = () => { const vh = innerHeight; pending.forEach(el => { if (el.dataset.once === 'false') return; const r = el.getBoundingClientRect(); if (r.top < vh * 0.92 && (r.bottom > 0 || r.top < 0)) play(el); }); };
    addEventListener('scroll', () => requestAnimationFrame(sweep), { passive: true });
    setTimeout(sweep, 1800); addEventListener('load', () => setTimeout(sweep, 600));
    window.__mkPending = pending;
  }

  /* ---------- scroll-linked: parallax, scroll-scale, sticky stack, nav ---------- */
  function initScroll() {
    const par = $$('[data-parallax]'), sc = $$('[data-scroll-scale]'), stacks = $$('[data-sticky-stack]'), nav = document.querySelector('[data-nav-hide]');
    let lastY = scrollY;
    stacks.forEach(st => [...st.children].forEach((c, i) => { c.style.position = 'sticky'; c.style.top = `calc(${st.dataset.top || '12vh'} + ${i * (parseFloat(st.dataset.offset) || 18)}px)`; c.style.transformOrigin = 'center top'; }));
    if (nav) nav.style.transition = 'translate .5s ' + EASE;
    const tick = () => {
      const vh = innerHeight, y = scrollY;
      if (!reduce) {
        par.forEach(el => { const r = el.getBoundingClientRect(); const c = r.top + r.height / 2 - vh / 2; el.style.transform = `translate3d(0, ${(-c * parseFloat(el.dataset.parallax)).toFixed(1)}px, 0)`; });
        sc.forEach(el => { const r = el.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9))); const s0 = parseFloat(el.dataset.scrollScale); el.style.transform = `scale(${(s0 + (1 - s0) * p).toFixed(4)})`; });
        stacks.forEach(st => { const kids = [...st.children]; kids.forEach((c, i) => { const next = kids[i + 1]; if (!next) return; const r = next.getBoundingClientRect(), cr = c.getBoundingClientRect(); const p = Math.min(1, Math.max(0, 1 - (r.top - cr.top) / cr.height)); c.style.transform = `scale(${(1 - p * 0.06).toFixed(4)})`; c.style.filter = `brightness(${(1 - p * 0.25).toFixed(3)})`; }); });
      }
      if (nav && Math.abs(y - lastY) > 3) { if (y > lastY && y > 120) nav.style.translate = '0 calc(-100% - 80px)'; else nav.style.translate = '0 0'; }
      lastY = y;
    };
    addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true }); tick();
  }

  /* ---------- ticker ---------- */
  function initTicker() {
    $$('[data-ticker]').forEach(t => {
      const speed = parseFloat(t.dataset.ticker) || 40, dir = parseFloat(t.dataset.tickerDir || 1);
      t.style.overflow = 'hidden'; t.style.display = 'flex';
      const track = document.createElement('div'); track.style.cssText = 'display:flex;flex:none;gap:inherit;will-change:transform';
      while (t.firstChild) track.appendChild(t.firstChild);
      t.appendChild(track);
      const fill = () => { let g = 0; while (track.scrollWidth < t.clientWidth * 2.2 && g++ < 12) [...track.children].slice(0, track.children.length).forEach(c => track.appendChild(c.cloneNode(true))); };
      fill();
      let x = 0, last = performance.now(), paused = false, half = track.scrollWidth / 2;
      t.addEventListener('mouseenter', () => paused = t.dataset.tickerHover !== 'none'); t.addEventListener('mouseleave', () => paused = false);
      const loop = now => { const dt = (now - last) / 1000; last = now; if (!paused && !reduce) { x -= speed * dt * dir; if (x <= -half) x += half; if (x > 0) x -= half; track.style.transform = `translate3d(${x}px,0,0)`; } requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
      addEventListener('resize', () => { half = track.scrollWidth / 2; });
    });
  }

  /* ---------- counters ---------- */
  function initCount() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target, end = parseFloat(el.dataset.count); if (isNaN(end)) return; const dec = +(el.dataset.decimals || 0), suf = el.dataset.suffix || '', pre = el.dataset.prefix || ''; const t0 = performance.now(), D = 1600; const step = n => { const p = Math.min(1, (n - t0) / D), v = end * (1 - Math.pow(1 - p, 4)); el.textContent = pre + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }), { threshold: .5 });
    $$('[data-count]').forEach(el => io.observe(el));
  }

  /* ---------- hover: magnetic, lift, tilt ---------- */
  function initHover() {
    if (matchMedia('(hover: none)').matches) return;
    $$('[data-magnetic]').forEach(el => { const k = parseFloat(el.dataset.magnetic) || .3; el.style.transition = `transform .5s ${EASE}`; el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * k}px, ${(e.clientY - r.top - r.height / 2) * k}px)`; }); el.addEventListener('mouseleave', () => el.style.transform = ''); });
    $$('[data-hover="lift"]').forEach(el => { el.style.transition = `transform .4s ${EASE}, box-shadow .4s ${EASE}`; el.addEventListener('mouseenter', () => el.style.transform = 'translateY(-6px)'); el.addEventListener('mouseleave', () => el.style.transform = ''); });
    $$('[data-hover="tilt"]').forEach(el => { el.style.transition = `transform .6s ${EASE}`; el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`; }); el.addEventListener('mouseleave', () => el.style.transform = ''); });
  }

  /* ---------- custom cursor ---------- */
  function initCursor() {
    if (!document.body.hasAttribute('data-cursor') || matchMedia('(hover: none)').matches) return;
    const c = document.createElement('div');
    c.style.cssText = `position:fixed;left:0;top:0;width:10px;height:10px;border-radius:50%;background:${document.body.dataset.cursor || '#111'};pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:width .35s ${EASE},height .35s ${EASE},background .35s;display:grid;place-items:center;font:500 11px/1 system-ui;color:#fff;mix-blend-mode:${document.body.dataset.cursorBlend || 'normal'}`;
    document.body.appendChild(c);
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
    const loop = () => { cx += (x - cx) * .18; cy += (y - cy) * .18; c.style.left = cx + 'px'; c.style.top = cy + 'px'; requestAnimationFrame(loop); }; loop();
    $$('a,button,[data-cursor-label]').forEach(el => { el.addEventListener('mouseenter', () => { const l = el.dataset.cursorLabel; c.style.width = c.style.height = l ? '84px' : '36px'; c.textContent = l || ''; }); el.addEventListener('mouseleave', () => { c.style.width = c.style.height = '10px'; c.textContent = ''; }); });
  }

  /* ---------- scroll-scrubbed text: words go from faint to full as the paragraph passes ---------- */
  function initScrub() {
    const els = $$('[data-scrub-text]'); if (!els.length) return;
    els.forEach(el => {
      const min = parseFloat(el.dataset.scrubText) || 0.18;
      // wrap words, keep inline elements (e.g. inline images) intact
      const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.appendChild(document.createTextNode(w)); else { const s = document.createElement('span'); s.className = 'mk-w'; s.textContent = w; s.style.opacity = min; s.style.transition = 'opacity .25s linear'; f.appendChild(s); } }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'IMG') walk(c); }); };
      walk(el);
      el._words = $$('.mk-w,img', el); el._min = min;
    });
    const tick = () => els.forEach(el => { const r = el.getBoundingClientRect(), vh = innerHeight; const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35))); const n = el._words.length, lit = p * n; el._words.forEach((w, i) => w.style.opacity = reduce ? 1 : Math.max(el._min, Math.min(1, lit - i + 1))); });
    addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true }); tick();
  }

  /* ---------- expanding cards: [data-expand] parent, children grow on hover/click (flex) ---------- */
  function initExpand() {
    $$('[data-expand]').forEach(row => {
      const kids = [...row.children]; row.style.display = 'flex'; row.style.gap = row.style.gap || '10px';
      const set = a => kids.forEach(k => { k.style.flex = k === a ? (row.dataset.expand || '5') + ' 1 0' : '1 1 0'; k.classList.toggle('is-open', k === a); });
      kids.forEach(k => { k.style.transition = `flex .7s ${EASE}`; k.style.minWidth = '0'; k.addEventListener('mouseenter', () => set(k)); k.addEventListener('click', () => set(k)); });
      set(kids[0]);
    });
  }

  const start = () => { initSmooth(); initReveal(); initScroll(); initTicker(); initCount(); initHover(); initCursor(); initScrub(); initExpand(); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
  window.MotionKit = { get lenis() { return lenis; } };
})();
