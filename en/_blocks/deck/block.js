/* Ronna block: deck — the catalog's categories as panels that stack like cards while scrolling.
   API: RonnaBlocks.deck.mount(rootEl, opts) -> {destroy, goTo(i | groupId)}
   rootEl may be <section class="rb-deck"> or a slot <div data-block="deck">; its content is replaced.
   Data: window.RonnaCatalog (../catalog/catalog.js). If the page has not loaded it, the block loads it itself.
   Shared parts: ../shared/groups.js + .css (plan, pictures/scenes, closing card, skip button, category view); loaded if missing.
   TWO LEVELS (BLOCKS-BRIEF): level 1 here: one calm panel per broad category (landing.main): large picture, large title,
   one sentence and "Ichiga kirish", which opens the category's own view (../shared/category-view.js, RonnaCategory).
   The remaining groups ("Boshqa g'oya") close the block as a small card with a direct order button.
   Pictures: window.RonnaPics[group.id] (../pics/pics.js); without one the panel shows the first project's live scene.
   CTA: [data-xizmat] (+ data-note) -> window.prefillAriza(tag, note).
   opts: theme ('light'|'dark', else inherits), intro (false hides the heading), static (true = no scroll motion),
         order (custom sequence), main ([ids]), rest (false hides the closing card), step (svh per panel, default 38), overview (false hides the list of all categories at the start),
         allHref (a URL shows 'Hamma yechimlar'; none by default), jump (false hides the skip button). */
(function () {
  'use strict';

  // display-only line breaks for the big headline: [strong, light]
  function headParts(g) {
    var t = g.title, k = t.indexOf(' va ');
    if (k > 0) return [t.slice(0, k), t.slice(k + 1)];   // 'Marketpleys' / 'va onlayn savdo': 'va' opens the second line
    if (t.length > 14 && t.indexOf(' ') < 0) return [t, ''];
    k = t.lastIndexOf(' ');
    return k > 0 ? [t.slice(0, k), t.slice(k + 1)] : [t, ''];
  }
  // panel looks cycle by position (no group ids): 0 light, 1 dark glow, 2 mirrored grid, 3 sunken
  var LOOKS = 4;

  // one small part flies from panel k to panel k+1 (stage %, [x,y]); dark = code-like. Cycles.
  var FLY = [   // plain words only (no code). a/b = % inside the outgoing / incoming panel's picture, so a chip never sits on text
    { t: '<i></i>Yangi ariza', a: [70, 72], b: [30, 30] },
    { t: '<i></i>Shartnoma imzolandi', a: [62, 28], b: [40, 70] },
    { t: "<i></i>To'lov qabul qilindi", a: [34, 30], b: [64, 72] },
    { t: '<i></i>Hisobot yuborildi', a: [30, 74], b: [62, 26], dark: 1 },
    { t: '<i></i>Testlar bajarildi', a: [68, 66], b: [36, 34] },
    { t: '<i></i>Yangi versiya ishga tushdi', a: [60, 34], b: [34, 66], dark: 1 }
  ];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var SELF = (document.currentScript && document.currentScript.src) || location.href;
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- markup ---------- */
  function longest(t) { return t.split(/\s+/).reduce(function (m, w) { return Math.max(m, w.length); }, 4); }
  function panelHTML(g, i, P) {
    var hp = headParts(g), look = 'v' + (i % LOOKS);
    var num = '<div class="rb-deck__num"><i></i>' + pad(i + 1) + (g.en ? '<span class="rb-deck__en">' + esc(g.en) + '</span>' : '') + '</div>';   // en: the professional name, small
    var head = '<h3 class="rb-deck__h">' + esc(hp[0]) + (hp[1] ? '<span style="--l2:' + hp[1].length + '">' + esc(hp[1]) + '</span>' : '') + '</h3>';
    var lead = '<p class="rb-deck__lead">' + esc(g.lead) + '</p>' + (g.eg ? '<p class="rb-deck__eg"><b>Masalan:</b> ' + esc(g.eg) + '</p>' : '') + (g.tur ? '<div class="xo-tur" aria-label="Xizmat turlari">' + g.tur.map(function (s) { return '<button type="button" data-enter="' + esc(g.id) + '" data-item="' + esc(s[0]) + '">' + esc(s[1]) + '</button>'; }).join('') + '</div>' : '');   // eg: examples in client words
    var cta = '<div class="rb-deck__cta"><button type="button" class="rn-btn rn-btn--primary rb-deck__in" data-enter="' + esc(g.id) + "\">Learn more <span class=\"rn-ar\">→</span></button></div>";
    var dark = look === 'v1' && P && P.forceDark;   // v1 follows the page theme unless opts.followTheme === false
    return '<article class="rb-deck__panel rb-deck__panel--' + look + '" data-i="' + i + '" data-g="' + esc(g.id) + '" aria-label="' + esc(g.title) + '" style="--lw:' + longest(g.title) + ';--tl:' + g.title.length + '"' + (dark ? ' data-theme="dark"' : '') + '>' +
      '<div class="rb-deck__card"><div class="rb-deck__light"></div></div>' +
      '<div class="rb-deck__body"><div class="rb-deck__text">' + num + head + lead + cta + '</div>' +
      '<button type="button" class="rb-deck__sw" data-enter="' + esc(g.id) + '" tabindex="-1" aria-hidden="true"></button></div>' +
      '<div class="rb-deck__shade"></div></article>';
  }

  /* ---------- catalog + shared loading ---------- */
  function load(src) {
    return new Promise(function (res) {
      var s = document.createElement('script'); s.src = src; s.onload = function () { res(true); };
      s.onerror = function () { console.warn('RonnaBlocks.deck: not found', src); res(false); };
      document.head.appendChild(s);
    });
  }
  var readyP = null;
  function ready() {
    if (readyP) return readyP;
    var jobs = [];
    if (!(window.RonnaCatalog && window.RonnaCatalog.groups)) jobs.push(load(new URL('../catalog/catalog.js', SELF).href));
    if (!window.RonnaGroups) {
      var css = new URL('../shared/groups.css', SELF).href;
      if (!document.querySelector('link[href="' + css + '"]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = css; document.head.appendChild(l); }
      jobs.push(load(new URL('../shared/groups.js', SELF).href));
    }
    readyP = Promise.all(jobs);
    return readyP;
  }

  function mount(root, opts) {
    opts = opts || {};
    var api = { destroy: function () { dead = true; }, goTo: function (i) { want = i; } }, dead = false, want = null;
    var go = function () { if (dead || !window.RonnaCatalog || !window.RonnaGroups) return; build(root, opts, api); if (want != null) api.goTo(want); };
    if (window.RonnaCatalog && window.RonnaCatalog.groups && window.RonnaGroups) go(); else ready().then(go);
    return api;
  }

  function build(root, opts, api) {
    var G = window.RonnaGroups;
    var P = opts.list ? { chapter: null, main: opts.list, rest: [], seq: opts.list } : G.plan({ order: opts.order, main: opts.main, rest: opts.rest }); P.forceDark = opts.followTheme === false;   // default: every panel follows the page theme
    var list = P.seq, N = list.length, STOPS = G.stops(P), S = STOPS.length;
    var sec = root;
    if (!root.classList.contains('rb-deck')) {
      root.innerHTML = '';
      sec = document.createElement('section');
      sec.className = 'rb-deck';
      root.appendChild(sec);
    }
    sec.classList.add('rn'); if (list[0].ekran) sec.classList.add('rb-deck--ek');
    if (opts.theme === 'light' || opts.theme === 'dark') sec.setAttribute('data-theme', opts.theme);
    var showIntro = opts.intro !== false;
    var allHref = opts.allHref || '';   // no link by default: the solutions page does not exist yet
    sec.innerHTML = (showIntro ? "<div class=\"rb-deck__intro\"><div><div class=\"rn-eyebrow\">Xizmatlarimiz</div><h2>Services</h2></div><p>Har bir xizmat ichida tayyor yechimlar bor. Pastga aylantiring va o'zingizga keragini tanlang.</p></div>" : '') +
      '<div class="rb-deck__ovw"></div>' +
      '<div class="rb-deck__track"><div class="rb-deck__stage">' +
      '<div class="rb-deck__panels">' + list.map(function (g, i) { return panelHTML(g, i, P); }).join('') + '</div>' +
      '<div class="rb-deck__fly" aria-hidden="true"></div>' +
      "<nav class=\"rb-deck__index\" aria-label=\"Services\">" + list.map(function (g, i) { return '<button type="button" data-go="' + i + '"><b>' + pad(i + 1) + '</b><span>' + esc(G.short(g)) + '</span></button>'; }).join('') +
        '</nav>' +
      '</div></div>' +
      '<div class="rb-deck__rest"></div>' +
      (allHref ? '<div class="rb-deck__end"><a class="rb-deck__all" href="' + esc(allHref) + '">Hamma yechimlar <span aria-hidden="true">→</span></a></div>' : '');

    var track = sec.querySelector('.rb-deck__track');
    var stage = sec.querySelector('.rb-deck__stage');
    var panels = [].slice.call(sec.querySelectorAll('.rb-deck__panel'));
    var sws = panels.map(function (p) { return p.querySelector('.rb-deck__sw'); });
    var shades = panels.map(function (p) { return p.querySelector('.rb-deck__shade'); });
    var idxBtns = [].slice.call(sec.querySelectorAll('.rb-deck__index [data-go]'));
    var fly = sec.querySelector('.rb-deck__fly');
    var reduce = RM || !!opts.static;

    /* media: picture first, live scene as fallback; created when a panel comes near */
    var sws = panels.map(function (p) { return p.querySelector('.rb-deck__sw'); });
    var medias = panels.map(function () { return null; });
    function spec(i) { var g = list[i], first = g.items[0] || {}; return { pic: G.picKey(g), scene: g.scene || first.scene, label: g.title, ekran: g.ekran, orta: 1 }; }
    function ensure(i) {
      if (i < 0 || i >= N || medias[i]) return;
      medias[i] = G.media(sws[i], { start: .45, lazy: false, sizes: '(max-width: 820px) 100vw, 60vw', spec: spec(i) });
    }

    // "Ichiga kirish" -> the category view; CTA -> prefill (shared contract); index jump
    function onClick(e) {
      if (jump && jump.el.contains(e.target)) return;
      var en = e.target.closest('[data-enter]');
      if (en && sec.contains(en)) { var pn = en.closest('.rb-deck__panel'); G.enter(en.getAttribute('data-enter'), { item: en.getAttribute('data-item') || undefined, from: en.classList.contains('rb-deck__sw') ? pn.querySelector('.rb-deck__in') : en, y: yOf ? yOf(+pn.getAttribute('data-i')) : null }); return; }
      var b = e.target.closest('[data-xizmat]');
      if (b && sec.contains(b)) {
        e.preventDefault();
        var tag = b.getAttribute('data-xizmat'), note = b.getAttribute('data-note') || '';
        if (typeof window.prefillAriza === 'function') window.prefillAriza(tag, note);
        sec.dispatchEvent(new CustomEvent('ronna:ariza', { bubbles: true, detail: { xizmat: tag, note: note } }));
        return;
      }
      var g = e.target.closest('[data-go]');
      if (g && sec.contains(g)) goTo(+g.getAttribute('data-go'));
    }
    sec.addEventListener('click', onClick);
    var yOf = null;   // the exact scroll position of a panel (set below when the deck scrolls)
    // INFORMATION FIRST: all category names at once before the deck
    var ovw = opts.overview === false ? null : G.overview(sec.querySelector('.rb-deck__ovw'), list, { onGo: function (i) { api.goTo(i); } });

    /* the closing card ("Boshqa g'oya") + the skip button */
    var close = opts.rest === false ? null : G.closing(sec.querySelector('.rb-deck__rest'), P.rest);
    function toRest() {
      if (!close) return;
      var r = close.getBoundingClientRect();
      window.scrollTo({ top: r.top + window.scrollY - 80, behavior: reduce ? 'auto' : 'smooth' });
    }
    var jump = opts.jump === false ? null : G.jump(sec, { plan: P, track: track });

    function off() {
      sec.removeEventListener('click', onClick);
      medias.forEach(function (m) { m && m.destroy(); });
      if (close) close.remove(); if (jump) jump.destroy();
    }

    var active = -1, a = 0, settled = true, inView = false, playing = panels.map(function () { return false; });
    function syncPlay() {
      for (var m = 0; m < N; m++) {
        var vis = !reduce && inView && m === a && settled;
        if (vis !== playing[m] && medias[m]) { playing[m] = vis; vis ? medias[m].play() : medias[m].pause(); }
      }
    }

    if (reduce) {
      sec.classList.add('is-static');
      panels.forEach(function (p, i) { ensure(i); });
      api.destroy = function () { off(); sec.innerHTML = ''; sec.classList.remove('is-static'); };
      api.goTo = function (i) { if (typeof i === 'string') { var k = list.findIndex(function (g) { return g.id === i; }); if (k < 0) return toRest(i); i = k; } if (panels[i]) panels[i].scrollIntoView({ behavior: 'auto', block: 'start' }); };
      return;
    }

    /* scroll → stops: one full stop per category. Geometry is read on resize / document size change, never in scroll. */
    var pos = STOPS.map(function (s) { return s.gi; });            // panel position of each stop
    var trackTop = 0, offs = [0], W = 1, H = 1, vh = 1, total = 1;
    var MST = (opts.step || 38) / 100;   // ~38svh per category: all ten pass in about four screens
    function measure() {
      vh = window.innerHeight;
      offs = [0];
      for (var s = 1; s < S; s++) offs.push(offs[s - 1] + vh * MST);
      total = offs[S - 1] || 1;
      track.style.height = (stage.offsetHeight || vh) + total + 'px';
      var r = track.getBoundingClientRect();
      trackTop = r.top + window.scrollY;
      W = stage.clientWidth; H = stage.clientHeight;
      target = readU();
    }
    function readU() {        // scroll -> stop units (fractional)
      var y = clamp(window.scrollY - trackTop, 0, total);
      for (var s = 0; s < S - 1; s++) if (y < offs[s + 1]) return s + (y - offs[s]) / ((offs[s + 1] - offs[s]) || 1);
      return S - 1;
    }
    function goTo(i) {
      if (typeof i === 'string') { var k = list.findIndex(function (g) { return g.id === i; }); if (k < 0) return toRest(i); i = k; }
      var s = STOPS.findIndex(function (t) { return t.gi === i; }); if (s < 0) return;
      window.scrollTo({ top: trackTop + offs[s] + 2, behavior: 'smooth' });
    }
    yOf = function (i) { var s = STOPS.findIndex(function (t) { return t.gi === i; }); return s < 0 ? null : trackTop + offs[s] + 2; };

    var target = 0, cur = 0, raf = 0, last = 0;
    function onScroll() { target = readU(); kick(); }
    function kick() { if (!raf && inView) { last = performance.now(); raf = requestAnimationFrame(tick); } }

    // stop units -> panel position (eased between panels)
    function panelPos(u) {
      var s = Math.floor(u), f = u - s;
      if (s >= S - 1) return pos[S - 1];
      var a0 = pos[s], a1 = pos[s + 1];
      if (a0 === a1) return a0;
      return a0 + (ease(f) * .55 + f * .45) * (a1 - a0);
    }
    function render(u) {
      var pe = panelPos(u);
      for (var i = 0; i < N; i++) {
        var t = pe - i, el = panels[i], tr, op = 1, sh = 0;
        if (t < -1 || t > 2.2) { if (el.classList.contains('is-on')) el.classList.remove('is-on'); continue; }
        if (Math.abs(t) < 1.2) ensure(i);
        if (t < 0) { // rising in from below
          var w = -t;
          tr = 'translate3d(0,' + (w * (H * 1.02)).toFixed(1) + 'px,' + (w * 60).toFixed(1) + 'px) rotateX(' + (-w * 10).toFixed(2) + 'deg)';
        } else if (t <= 1) { // going back
          tr = 'translate3d(0,' + (-t * H * .06).toFixed(1) + 'px,' + (-t * 300).toFixed(1) + 'px) rotateX(' + (t * 13).toFixed(2) + 'deg)';
          sh = t * .5;
        } else { // deeper in the stack, fading
          var v = t - 1;
          tr = 'translate3d(0,' + (-(H * .06) - v * H * .05).toFixed(1) + 'px,' + (-300 - v * 220).toFixed(1) + 'px) rotateX(' + (13 + v * 4).toFixed(2) + 'deg)';
          sh = .5 + v * .3; op = clamp(1 - v / 1.2, 0, 1);
        }
        if (!el.classList.contains('is-on')) el.classList.add('is-on');
        el.style.transform = tr; el.style.opacity = op; el.style.zIndex = i + 1;
        shades[i].style.opacity = sh.toFixed(3);
      }
      // one flying part between panel k and k+1 (cycles)
      var k = Math.floor(pe), f = pe - k;
      for (var s = 0; s < chips.length; s++) {
        var o = chips[s], c = o.c, el2 = o.el;
        if (s !== k % chips.length || f <= 0.001 || k >= N - 1) { if (el2.style.opacity !== '0') el2.style.opacity = '0'; continue; }
        var q = clamp((f - .1) / .7, 0, 1), qe = ease(q);
        if (W < 820 || !sws[k] || !sws[k + 1]) { if (el2.style.opacity !== '0') el2.style.opacity = '0'; continue; }   // phones: stacked layout, no flying parts
        var so = stage.getBoundingClientRect(), ra = sws[k].getBoundingClientRect(), rb = sws[k + 1].getBoundingClientRect();
        var xa = ra.left - so.left + ra.width * c.a[0] / 100, ya = ra.top - so.top + ra.height * c.a[1] / 100;
        var xb = rb.left - so.left + rb.width * c.b[0] / 100, yb = rb.top - so.top + rb.height * c.b[1] / 100;
        var x = xa + (xb - xa) * qe;
        var y = ya + (yb - ya) * qe - Math.sin(qe * Math.PI) * H * .06;
        var sc = 1 + Math.sin(qe * Math.PI) * .12, rot = Math.sin(qe * Math.PI) * (c.dark ? -5 : 5);
        el2.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%) rotate(' + rot.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
        el2.style.opacity = (q <= 0 || q >= 1) ? '0' : Math.min(1, Math.sin(q * Math.PI) * 2.2).toFixed(3);
      }
      // index + active panel
      a = clamp(Math.round(pe), 0, N - 1);
      idxBtns.forEach(function (b, i) { b.style.setProperty('--f', clamp(pe - i + 1, 0, 1).toFixed(3)); });
      if (a !== active) {
        active = a;
        idxBtns.forEach(function (b, i) { b.setAttribute('aria-current', i === a ? 'true' : 'false'); });
        panels.forEach(function (el, i) { if (i === a) el.removeAttribute('inert'); else el.setAttribute('inert', ''); });
      }
      // only the top panel's scene runs, and only once it has (nearly) settled
      settled = Math.abs(pe - a) < .1;
      syncPlay();
    }
    var chips = FLY.slice(0, Math.max(0, Math.min(FLY.length, N - 1))).map(function (c) {
      var el = document.createElement('div');
      el.className = 'rb-deck__chip' + (c.dark ? ' rb-deck__chip--dark' : '');
      el.innerHTML = c.t; fly.appendChild(el);
      return { el: el, c: c };
    });

    function tick(now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      cur += (target - cur) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - cur) < .0004) cur = target;
      render(cur);
      raf = inView && cur !== target ? requestAnimationFrame(tick) : 0;
    }

    var io = new IntersectionObserver(function (es) {
      inView = es[0].isIntersecting;
      if (inView) { measure(); target = readU(); kick(); }   // re-measure: content above may have moved the block
      syncPlay();
    }, { threshold: 0 });
    io.observe(track);
    var ro = new ResizeObserver(function () { measure(); render(cur); });
    ro.observe(document.documentElement);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    measure(); cur = target; render(cur);

    api.goTo = goTo;
    api.destroy = function () {
      cancelAnimationFrame(raf); raf = 0;
      io.disconnect(); ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      off();
      sec.innerHTML = ''; sec.classList.remove('is-static');
    };
  }

  window.RonnaBlocks = window.RonnaBlocks || {};
  window.RonnaBlocks.deck = { mount: mount };
})();
