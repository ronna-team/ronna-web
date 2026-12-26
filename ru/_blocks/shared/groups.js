/* Ronna shared category helpers, used by the deck, ring and list blocks (one implementation for all three).
   TWO LEVELS (BLOCKS-BRIEF): blocks show level 1 (broad categories); level 2 is the shared category view
   (./category-view.js + .css, window.RonnaCategory), loaded on demand by enter() or by a #yonalish/<id> deep link.
   window.RonnaGroups = {
     plan(opts)            -> { chapter:null, main:[g], rest:[g], seq:[g], all:[g] }   seq = RonnaCatalog.landing.main (or opts.order/main)
                              opts: catalog, order (custom sequence), main ([ids]), rest (false hides the closing card)
     stops(plan)           -> [{ g, gi, k:-1 }]  one scroll stop per category
     short(g) / word(g)    -> short label for tabs and menus / one large word for decorative backgrounds
     pic(key), picKey(g)   -> window.RonnaPics[key] ({src, src800, w, h, alt}) or null / the picture key of a group
     media(host, o)        -> { show({pic, scene, label}, animate), play(), pause(), destroy() }
                              a picture if RonnaPics has one (and it loads), else the live scene; never a broken image
     enter(id, o)          -> opens level 2: RonnaCategory.open(id, { theme, item, from })   (loads the view if needed)
     overview(host, groups, o) -> the whole list of categories at the start of a block (INFORMATION FIRST); a name jumps to its card
     closing(host, groups) -> the small closing card(s) ("Boshqa g'oya") with "Ariza qoldirish"; returns the element or null
     jump(sec, o)          -> { el, destroy() }   "O'tkazib yuborish" (skip past the block), shown only while the block is pinned
     themeOf(el), tagOf(g, it), esc(s); grid(host, o) is kept for old pages but no block uses it now
   }
   Pictures: pages load ../_blocks/pics/pics.js (window.RonnaPics). If it arrives later, dispatch 'ronna:pics-ready' and every media upgrades.
   Scenes: window.RonnaScenes (../scenes/scenes.js); media mounted before it loads upgrade on 'ronna:scenes-ready'.
   CTA: <a href="#aloqa" data-xizmat="<tag>" data-note="<solution>"> -> window.prefillAriza(tag, note) (shared contract). */
(function () {
  'use strict';
  if (window.RonnaGroups) return;

  var reduceMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function reduced() { return reduceMQ.matches; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var DOWN = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>';
  var seq = 0;

  /* ---------------- data ---------------- */
  function plan(opts) {
    opts = opts || {};
    var C = opts.catalog || window.RonnaCatalog;
    if (!C || !C.groups) return { chapter: null, main: [], rest: [], seq: [], all: [] };
    var by = {}; C.groups.forEach(function (g) { by[g.id] = g; });
    var order = (opts.order || C.order || C.groups.map(function (g) { return g.id; })).filter(function (id) { return by[id]; });
    C.groups.forEach(function (g) { if (order.indexOf(g.id) < 0 && !opts.order) order.push(g.id); });
    var L = C.landing || {};
    var chId = null;   // TWO LEVELS: no chapter stops on a landing page (one calm stop per category)
    if (chId && order.indexOf(chId) < 0) chId = null;
    var mainIds = opts.main || (opts.order ? order : L.main) || order;
    mainIds = mainIds.filter(function (id) { return by[id] && id !== chId; });
    // keep catalog order for the main groups unless the page gave its own list
    if (!opts.main && !opts.order) mainIds = order.filter(function (id) { return mainIds.indexOf(id) >= 0; });
    var used = {}; if (chId) used[chId] = 1; mainIds.forEach(function (id) { used[id] = 1; });
    // the closing card holds only what no landing list shows (e.g. "Boshqa g'oya"); landing.more and landing.sectors have their own sections
    var shown = {}; (L.more || []).concat(L.sectors || []).forEach(function (id) { shown[id] = 1; });
    var restIds = opts.rest === false ? [] : order.filter(function (id) { return !used[id] && (opts.order || opts.main || !shown[id]); });
    var p = { chapter: chId ? by[chId] : null, main: mainIds.map(function (id) { return by[id]; }), rest: restIds.map(function (id) { return by[id]; }) };
    p.seq = (p.chapter ? [p.chapter] : []).concat(p.main);
    p.all = p.seq.concat(p.rest);
    return p;
  }
  function stops(p) {
    var out = [];
    p.seq.forEach(function (g, gi) {
      if (g === p.chapter) g.items.forEach(function (it, k) { out.push({ g: g, gi: gi, k: k }); });
      else out.push({ g: g, gi: gi, k: -1 });
    });
    return out;
  }
  function short(g) {
    if (g.short) return g.short;
    var t = g.title, k = t.indexOf(' va ');
    if (k > 0) return t.slice(0, k);
    return t;
  }
  function word(g) {
    if (g.word) return g.word;
    if (g.tag === 'AI' && g.id === (window.RonnaCatalog && RonnaCatalog.landing && RonnaCatalog.landing.chapter)) return 'AI';
    return short(g).split(' ')[0].toUpperCase();
  }
  function tagOf(g, it) { return (it && it.tag) || g.tag; }

  /* ---------------- pictures ---------------- */
  // owner, 22 Dec: services show the live screens again, not the robot pictures. window.RonnaUsePics = true brings pictures back.
  function pic(key) {
    if (!window.RonnaUsePics) return null;
    var P = window.RonnaPics;
    var e = P && key && P[key];
    return e && (e.src || e.src800) ? e : null;
  }
  // the picture for a group (k < 0) or for one direction of the chapter (ai-<item>)
  function picKey(g, it) { return it ? g.id + '-' + it.id : g.id; }

  /* light/dark pictures: srcLight / src800Light when the nearest [data-theme] is light, else the dark set.
     Switches live with the theme button: the new file is decoded first, then swapped, so there is no flash. */
  function themeAt(el) { var t = el && el.closest && el.closest('[data-theme]'); return t && t.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function picSet(P, th) {
    var L = th === 'light' && (P.srcLight || P.src800Light);
    return L ? { a: P.src800Light || P.srcLight, b: P.srcLight && P.src800Light ? P.srcLight : null, th: 'light' } : { a: P.src800 || P.src, b: P.src800 && P.src ? P.src : null, th: 'dark' };
  }
  function setSrc(img, P, th) {
    var S = picSet(P, th);
    if (S.b) img.srcset = S.a + ' 800w, ' + S.b + ' 1600w'; else img.removeAttribute('srcset');
    img.src = S.a; img.setAttribute('data-th', S.th);
  }
  function retheme() {
    [].forEach.call(document.querySelectorAll('img.rg-img[data-pk]'), function (img) {
      var P = pic(img.getAttribute('data-pk')); if (!P) return;
      var th = themeAt(img), S = picSet(P, th);
      if (S.th === img.getAttribute('data-th')) return;
      if (img.loading === 'lazy' && !img.complete) { setSrc(img, P, th); return; }
      var pre = new Image(); pre.sizes = img.sizes; if (S.b) pre.srcset = S.a + ' 800w, ' + S.b + ' 1600w'; pre.src = S.a;
      var go = function () { if (themeAt(img) === th) setSrc(img, P, th); };
      (pre.decode ? pre.decode() : Promise.resolve()).then(go, go);
    });
  }
  if (window.MutationObserver) new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].attributeName === 'data-theme') { retheme(); return; } })
    .observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-theme'] });

  /* ---------------- media: picture first, live scene as fallback ---------------- */
  var liveMedia = [];
  function sceneOk(n) { return window.RonnaScenes && RonnaScenes.names.indexOf(n) >= 0; }
  function sceneName(n) { return sceneOk(n) ? n : (sceneOk('veb') ? 'veb' : null); }

  function media(host, o) {
    o = o || {};
    var m = { host: host, cur: null, want: false, spec: null, dead: false };
    host.classList.add('rg-media');

    function layer() { var d = document.createElement('div'); d.className = 'rg-layer'; host.appendChild(d); return d; }
    function fill(L, spec) {
      L.innerHTML = ''; L.scene = null; L.kind = null;
      if (spec.ekran && window.RonnaEkran) { L.kind = 'ekran'; L.classList.add('rg-ekran'); L.scene = RonnaEkran.mount(L, { scene: RonnaEkran.id(spec.ekran), orta: spec.orta, still: reduced() }); return; }   // a whole working product screen (../ekran), only where a page asks for it
      var P = spec.pic && pic(spec.pic);
      if (P && !spec.noPic) {
        L.kind = 'pic';
        var img = new Image();
        img.className = 'rg-img'; img.alt = P.alt || spec.label || ''; img.decoding = 'async';
        if (o.lazy !== false) img.loading = 'lazy';
        if (P.w && P.h) { img.width = P.w; img.height = P.h; }
        img.sizes = o.sizes || '(max-width: 760px) 100vw, 50vw';
        img.setAttribute('data-pk', spec.pic);
        setSrc(img, P, themeAt(host));
        img.onerror = function () { if (L.parentNode && !m.dead) { spec.noPic = true; fill(L, spec); if (L === m.cur && m.want) playL(L); } };
        L.appendChild(img);
        return;
      }
      L.kind = 'scene';
      var n = sceneName(spec.scene);
      var el = document.createElement('div'); el.className = 'rn-scene'; el.setAttribute('data-frame', 'none');
      el.setAttribute('aria-label', (spec.label || '') + (spec.label ? ': ' : '') + 'jonli namuna');
      L.appendChild(el);
      if (!n) { L.pending = true; return; }   // library not loaded yet: upgraded on 'ronna:scenes-ready'
      L.pending = false;
      L.sceneName = n;
      L.scene = RonnaScenes.mount(el, { scene: n, controls: false, autoplay: false, start: o.start != null ? o.start : .45 }) || null;
    }
    function playL(L) { if (L && L.scene && !reduced()) L.scene.play(); }
    function pauseL(L) { if (L && L.scene) L.scene.pause(); }
    function kill(L) { if (!L) return; if (L.scene) L.scene.destroy(); L.remove(); }

    m.show = function (spec, animate) {
      if (m.dead) return;
      var same = m.spec && m.cur && m.spec.pic === spec.pic && m.spec.scene === spec.scene;
      if (same) { m.spec.label = spec.label; return; }
      // a group with no picture showing the same scene: keep the running scene
      if (m.cur && m.cur.kind === 'scene' && !pic(spec.pic) && m.spec && sceneName(m.spec.scene) === sceneName(spec.scene) && !m.cur.pending) { m.spec = spec; return; }
      m.spec = { pic: spec.pic, scene: spec.scene, label: spec.label, ekran: spec.ekran, orta: spec.orta };
      var old = m.cur, L = layer();
      fill(L, m.spec);
      m.cur = L;
      if (m.want) playL(L);
      if (old) {
        pauseL(old);
        if (!animate || reduced() || !L.animate) { kill(old); return; }
        L.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
        var a = old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, easing: 'ease-out', fill: 'forwards' });
        a.onfinish = function () { kill(old); };
      }
    };
    m.play = function () { m.want = true; playL(m.cur); };
    m.pause = function () { m.want = false; pauseL(m.cur); };
    m.refresh = function () {     // pictures or scenes arrived late
      if (!m.cur || !m.spec) return;
      var needs = (m.cur.kind === 'scene' && (m.cur.pending || pic(m.spec.pic)));
      if (!needs) return;
      var s = m.spec; m.spec = null; var old = m.cur; m.cur = null; kill(old); m.show(s, false);
    };
    m.destroy = function () { m.dead = true; kill(m.cur); m.cur = null; var i = liveMedia.indexOf(m); if (i >= 0) liveMedia.splice(i, 1); host.classList.remove('rg-media'); };
    liveMedia.push(m);
    if (o.spec) m.show(o.spec, false);
    return m;
  }
  function refreshAll() { liveMedia.slice().forEach(function (m) { m.refresh(); }); }
  /* scene libraries: scenes.js + the AI pack (scenes-ai.js) next to this file, loaded once if a page has not included them */
  var BASE = (document.currentScript && document.currentScript.src) || (location.origin + '/_blocks/shared/groups.js');
  var VER = function (u) { var k = u.split('/_blocks/')[1], m = window.RonnaV; return m && m[k] ? u + '?v=' + m[k] : u; };   // the content mark that stamp.py writes into the page
  function addJS(rel, cb) {
    var u = VER(new URL(rel, BASE).href);
    if ([].some.call(document.scripts, function (s) { return s.src === u; })) { if (cb) cb(); return; }
    var s = document.createElement('script'); s.src = u; s.async = false; if (cb) s.onload = cb; document.head.appendChild(s);
  }
  function addCSS(rel) {
    var u = VER(new URL(rel, BASE).href);
    if ([].some.call(document.querySelectorAll('link[rel=stylesheet]'), function (l) { return l.href === u; })) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; document.head.appendChild(l);
  }
  function ensureScenes() {
    if (!window.RonnaScenes) { addCSS('../scenes/scenes.css'); addJS('../scenes/scenes.js'); }
    if (!window.RonnaPics) addJS('../pics/pics.js');   // category pictures (blender-r); media upgrades on 'ronna:pics-ready'
    if (!window.RonnaScenesAI) { addCSS('../scenes/scenes-ai.css'); addJS('../scenes/scenes-ai.js', function () { setTimeout(function () { liveMedia.forEach(function (m) { if (m.cur && m.cur.kind === 'scene' && m.spec && sceneOk(m.spec.scene) && m.cur.sceneName !== m.spec.scene) { var sp = m.spec; m.spec = null; var o = m.cur; m.cur = null; o.remove(); m.show(sp, false); if (m.want) m.play(); } }); }, 0); }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureScenes); else ensureScenes();
  window.addEventListener('ronna:scenes-ready', refreshAll);
  window.addEventListener('ronna:pics-ready', refreshAll);
  window.addEventListener('load', refreshAll);

  /* ---------------- "Yana xizmatlar": picture grid; a tile opens its solutions ---------------- */
  function grid(host, o) {
    o = o || {};
    var groups = o.groups || [];
    var uid = 'rgg' + (++seq);
    var el = document.createElement('section');
    el.className = 'rg-more'; el.setAttribute('aria-labelledby', uid + '-h');
    if (!groups.length) { el.hidden = true; host.appendChild(el); return { el: el, open: function () {}, close: function () {}, destroy: function () { el.remove(); } }; }
    el.innerHTML =
      '<header class="rg-more__head"><h3 class="rg-more__h" id="' + uid + '-h">' + esc(o.title || "Yana xizmatlar") + '</h3>' +
      '<p class="rg-more__p">' + esc(o.lead || "Xizmatni oching: yechimlari va namunasi shu yerda ko'rinadi.") + '</p></header>' +
      '<ul class="rg-tiles">' + groups.map(function (g, i) {
        return '<li class="rg-cell" data-i="' + i + '"><button type="button" class="rg-tile" data-g="' + esc(g.id) + '" aria-expanded="false" aria-controls="' + uid + '-open">' +
          '<span class="rg-tile__pic" aria-hidden="true"></span>' +
          '<span class="rg-tile__txt"><span class="rg-tile__t">' + esc(g.title) + '</span><span class="rg-tile__l">' + esc(g.lead || '') + '</span></span>' +
          '<span class="rg-tile__go" aria-hidden="true">' + ARROW + '</span></button></li>';
      }).join('') +
      '<li class="rg-open" id="' + uid + '-open" hidden></li></ul>';
    host.appendChild(el);

    var tiles = [].slice.call(el.querySelectorAll('.rg-tile')), cells = [].slice.call(el.querySelectorAll('.rg-cell'));
    var openEl = el.querySelector('.rg-open'), list = el.querySelector('.rg-tiles');
    var thumbs = [], openMedia = null, cur = -1, sel = 0;

    // thumbnails: mounted when the grid comes near (pictures, or a still frame of the first solution's scene)
    var near = new IntersectionObserver(function (es) {
      if (!es[es.length - 1].isIntersecting) return;
      near.disconnect();
      tiles.forEach(function (t, i) {
        var g = groups[i];
        thumbs[i] = media(t.querySelector('.rg-tile__pic'), { sizes: '(max-width: 760px) 50vw, 25vw', start: .8, spec: { pic: picKey(g), scene: g.scene || (g.items[0] && g.items[0].scene), label: g.title } });
      });
    }, { rootMargin: '600px 0px' });
    near.observe(el);

    // no empty hole at the end: the last tile widens over the free columns of the last row
    var lastCell = cells[cells.length - 1];
    function fitLast() {
      var cols = getComputedStyle(list).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
      var free = (cols - cells.length % cols) % cols;
      lastCell.style.gridColumn = free ? 'span ' + (free + 1) : '';
      lastCell.classList.toggle('is-wide', free > 0);
    }
    var ro = window.ResizeObserver ? new ResizeObserver(fitLast) : null;
    if (ro) ro.observe(list); else addEventListener('resize', fitLast);
    fitLast();

    function openHTML(g) {
      return '<div class="rg-open__in">' +
        '<div class="rg-open__media"></div>' +
        '<div class="rg-open__txt">' +
          '<div class="rg-open__top"><h4 class="rg-open__h">' + esc(g.title) + '</h4>' +
          "<button type=\"button\" class=\"rg-open__x\" aria-label=\"Закрыть\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M4 4l8 8M12 4l-8 8\"/></svg></button></div>" +
          '<p class="rg-open__lead">' + esc(g.lead || '') + '</p>' +
          '<ul class="rg-open__sols">' + g.items.map(function (it, k) {
            return '<li><button type="button" class="rg-sol" data-k="' + k + '" aria-pressed="' + (k === 0) + '">' + esc(it.title) + '</button></li>';
          }).join('') + '</ul>' +
          '<p class="rg-open__line" aria-live="polite"></p>' +
          '<a class="rn-btn rn-btn--primary rg-open__cta" href="' + esc(o.contactHref || '#aloqa') + '">Ariza qoldirish <span class="rn-ar">' + ARROW + '</span></a>' +
        '</div></div>';
    }
    function pick(k, animate) {
      var g = groups[cur], it = g.items[k]; if (!it) return;
      sel = k;
      [].forEach.call(openEl.querySelectorAll('.rg-sol'), function (b) { b.setAttribute('aria-pressed', String(+b.dataset.k === k)); });
      openEl.querySelector('.rg-open__line').textContent = it.line || '';
      var cta = openEl.querySelector('.rg-open__cta'); cta.setAttribute('data-xizmat', tagOf(g, it)); cta.setAttribute('data-note', it.title);
      // the group opens with its picture; choosing a solution shows its live scene
      openMedia.show({ pic: animate ? null : picKey(g), scene: it.scene, label: it.title }, animate);
      openMedia.play();
    }
    function open(i, focus) {
      if (i === cur) { close(); return; }
      close(true);
      cur = i; var g = groups[i];
      tiles[i].setAttribute('aria-expanded', 'true'); cells[i].classList.add('is-open');
      // the panel goes after the last tile of the opened tile's row (rows read once, on click)
      var top = cells[i].offsetTop, after = cells[i];
      cells.forEach(function (c) { if (c.offsetTop === top) after = c; });
      after.after(openEl);
      openEl.innerHTML = openHTML(g); openEl.hidden = false;
      openMedia = media(openEl.querySelector('.rg-open__media'), { sizes: '(max-width: 760px) 100vw, 40vw' });
      pick(0, false);
      if (!reduced() && openEl.animate) openEl.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
      var r = openEl.getBoundingClientRect();
      if (r.bottom > innerHeight || r.top < (o.top || 0)) openEl.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
      if (focus) { var b = openEl.querySelector('.rg-sol'); if (b) b.focus({ preventScroll: true }); }
      if (o.onOpen) o.onOpen(g);
    }
    function close(silent) {
      if (cur < 0) return;
      tiles[cur].setAttribute('aria-expanded', 'false'); cells[cur].classList.remove('is-open');
      if (openMedia) { openMedia.destroy(); openMedia = null; }
      openEl.hidden = true; openEl.innerHTML = '';
      var was = cur; cur = -1;
      if (!silent) tiles[was].focus({ preventScroll: true });
    }
    function onClick(e) {
      var t = e.target.closest('.rg-tile'); if (t && el.contains(t)) { open(tiles.indexOf(t), e.detail === 0); return; }
      var s = e.target.closest('.rg-sol'); if (s) { pick(+s.dataset.k, true); return; }
      if (e.target.closest('.rg-open__x')) { close(); return; }
    }
    function onKey(e) { if (e.key === 'Escape' && cur >= 0 && openEl.contains(e.target)) { e.preventDefault(); close(); } }
    el.addEventListener('click', onClick);
    el.addEventListener('keydown', onKey);
    return {
      el: el,
      open: function (id) { var i = groups.findIndex(function (g) { return g.id === id; }); if (i >= 0 && i !== cur) open(i); },
      close: function () { close(true); },
      pause: function () { if (openMedia) openMedia.pause(); },
      destroy: function () { near.disconnect(); if (ro) ro.disconnect(); close(true); thumbs.forEach(function (t) { t && t.destroy(); }); el.removeEventListener('click', onClick); el.removeEventListener('keydown', onKey); el.remove(); }
    };
  }

  /* ---------------- jump menu + skip: a small pill that floats at the bottom while the block is on screen ---------------- */
  function jump(sec, o) {
    o = o || {};
    var p = o.plan, uid = 'rgj' + (++seq);
    var wrap = document.createElement('div');
    wrap.className = 'rg-jump';
    function li(g) { return '<li><button type="button" data-g="' + esc(g.id) + '">' + esc(g.title) + '</button></li>'; }
    wrap.innerHTML =
      '<div class="rg-jump__bar">' +
        (o.menu ? '<button type="button" class="rg-jump__btn" aria-expanded="false" aria-controls="' + uid + '"><span class="rg-jump__ic" aria-hidden="true"><i></i><i></i><i></i></span><span>' + esc(o.label || "Услуги") + '</span></button>' : '') +
        '<button type="button" class="rg-jump__skip">' + esc(o.skipLabel || "Пропустить") + DOWN + '</button>' +
      '</div>' +
      '<div class="rg-jump__menu" id="' + uid + '" hidden>' +
        '<ul>' + p.seq.map(li).join('') + '</ul>' +
        (p.rest.length ? '<p class="rg-jump__sub">' + esc(o.restTitle || "Yana xizmatlar") + '</p><ul>' + p.rest.map(li).join('') + '</ul>' : '') +
      '</div>';
    sec.appendChild(wrap);
    var btn = wrap.querySelector('.rg-jump__btn') || document.createElement('button'), menu = wrap.querySelector('.rg-jump__menu');
    function setOpen(on) { menu.hidden = !on; btn.setAttribute('aria-expanded', String(on)); wrap.classList.toggle('is-open', on); if (on) { var f = menu.querySelector('button'); if (f) f.focus({ preventScroll: true }); } }
    function onClick(e) {
      if (e.target.closest('.rg-jump__btn')) { setOpen(menu.hidden); return; }
      if (e.target.closest('.rg-jump__skip')) {
        setOpen(false);
        var end = sec.getBoundingClientRect().bottom + scrollY - (o.top || 0);
        scrollTo({ top: end, behavior: reduced() ? 'auto' : 'smooth' });
        if (o.onSkip) o.onSkip();
        return;
      }
      var b = e.target.closest('[data-g]');
      if (b && menu.contains(b)) { setOpen(false); btn.focus({ preventScroll: true }); if (o.onGo) o.onGo(b.dataset.g); }
    }
    function onKey(e) { if (e.key === 'Escape' && !menu.hidden) { e.preventDefault(); setOpen(false); btn.focus({ preventScroll: true }); } }
    function onDoc(e) { if (!menu.hidden && !wrap.contains(e.target)) setOpen(false); }
    wrap.addEventListener('click', onClick);
    wrap.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDoc);
    // shown only while the block fills the lower part of the screen: never before it, never over the next section
    var on = null, raf = 0;
    function vis() {
      raf = 0;
      var r = sec.getBoundingClientRect(), H = innerHeight, v;
      if (o.track) {          // only while the block's stage is pinned: never over a panel that is still arriving
        var t = o.track.getBoundingClientRect();
        v = t.top <= (o.top || 0) + 2 && t.bottom >= H - 2;
      } else v = r.top < H * .45 && r.bottom > H + 8 && r.height > H * .5;
      if (v === on) return; on = v;
      wrap.classList.toggle('is-on', v);
      if (!v) { setOpen(false); if (wrap.contains(document.activeElement)) document.activeElement.blur(); }
    }
    function req() { if (!raf) raf = requestAnimationFrame(vis); }
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
    vis();
    return { el: wrap, destroy: function () { document.removeEventListener('pointerdown', onDoc); removeEventListener('scroll', req); removeEventListener('resize', req); if (raf) cancelAnimationFrame(raf); wrap.remove(); } };
  }

  /* ---------------- level 2: the category view (category-view.js, loaded on demand) ---------------- */
  function themeOf(el) {
    var t = el && el.closest && el.closest('[data-theme]');
    return (t && t.getAttribute('data-theme')) || document.documentElement.getAttribute('data-theme') || (document.body && document.body.getAttribute('data-theme')) || 'light';
  }
  var viewQ = null;
  function view(cb) {
    if (window.RonnaCategory) { cb(window.RonnaCategory); return; }
    if (!viewQ) {
      viewQ = [];
      addCSS('./category-view.css');
      var s = document.createElement('script'); s.src = new URL('./category-view.js', BASE).href;
      s.onload = function () { var q = viewQ; viewQ = null; if (window.RonnaCategory) q.forEach(function (f) { f(window.RonnaCategory); }); };
      document.head.appendChild(s);
    }
    viewQ.push(cb);
  }
  // open a category's own view: enter('fin', {from: buttonEl, item: 'kredit'})
  function enter(id, o) {
    o = o || {};
    // the block's exact scroll position for this card (o.y), else where we are; an instant scroll also stops a running smooth scroll
    var y = o.y != null ? Math.round(o.y) : window.scrollY;
    window.scrollTo({ top: y, behavior: 'instant' });
    view(function (V) { V.open(id, { theme: o.theme || themeOf(o.from), section: o.section, item: o.item, from: o.from, y: y }); });
  }
  // INFORMATION FIRST: the whole list of categories at once, at the start of a block. A name jumps to its card (o.onGo(i)).
  // o: { lead (true shows each one-sentence lead), eyebrow, heading (an optional heading above the list) }
  function overview(host, groups, o) {
    o = o || {};
    var el = document.createElement('div'); el.className = 'rg-ov';
    el.innerHTML = (o.heading ? '<div class="rg-ov__head">' + (o.eyebrow ? '<p class="rn-eyebrow">' + esc(o.eyebrow) + '</p>' : '') + '<h2 class="rg-ov__h">' + esc(o.heading) + '</h2></div>' : '') +
      '<nav aria-label="Xizmatlar ro\'yxati"><ol class="rg-ov__list">' + groups.map(function (g, i) {
        return '<li><button type="button" class="rg-ov__b" data-ov="' + i + '"><b>' + (i < 9 ? '0' : '') + (i + 1) + '</b><span class="rg-ov__t">' + esc(g.title).replace(/ va /g, ' va&nbsp;') + '</span>' +
          (o.lead !== false && g.lead ? '<span class="rg-ov__l">' + esc(g.lead) + '</span>' : '') + '</button></li>';
      }).join('') + '</ol></nav>';
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-ov]'); if (b && o.onGo) o.onGo(+b.getAttribute('data-ov')); });
    host.appendChild(el);
    return el;
  }
  // the small closing card(s) after the categories ("Boshqa g'oya"): one sentence and a direct order button
  function closing(host, groups) {
    if (!groups || !groups.length) return null;
    var el = document.createElement('div'); el.className = 'rg-close';
    el.innerHTML = groups.map(function (g) {
      var it = g.items[0] || {};
      return '<div class="rg-close__card"><div class="rg-close__t"><h3 class="rg-close__h">' + esc(g.title) + '</h3><p class="rg-close__p">' + esc(g.lead || '') + '</p></div>' +
        '<a class="rn-btn rn-btn--primary rg-close__cta" href="#aloqa" data-xizmat="' + esc(tagOf(g, it)) + '" data-note="' + esc(it.title || g.title) + '">Ariza qoldirish <span class="rn-ar">' + ARROW + '</span></a></div>';
    }).join('');
    host.appendChild(el);
    return el;
  }
  // a deep link (#yonalish/<id>) opens the view even before any block asks for it
  if (/^#yonalish\//.test(location.hash)) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { view(function () {}); }); else view(function () {}); }

  window.RonnaGroups = { plan: plan, stops: stops, short: short, word: word, pic: pic, picKey: picKey, tagOf: tagOf, media: media, grid: grid, jump: jump, enter: enter, closing: closing, overview: overview, themeOf: themeOf, esc: esc, version: '2.0.0' };
})();
