/* Ronna block: search — "Sizga nima kerak?" (owner ronna-b)
   API: RonnaBlocks.search.mount(el, { theme:'dark'|'light', big:true|false, placeholder, chips:[...] })
        -> { destroy(), search(text), clear(), focus(), results(text) }   (results() = ranked list, for tests)
   Data: window.RonnaCatalog (items, groups with sections, synonyms, landing). Everything runs in the browser.
   Matching: Uzbek Latin and Cyrillic, Russian and English words; apostrophe variants (o' oʻ o’ o`), x/h and q/k mixups,
   doubled letters, Uzbek/Russian word endings, one or two typing mistakes. catalog `term` and `synonyms` are searched but
   never shown; the result shows the plain title, one line and where it lives.
   Open: Enter / click -> RonnaCategory.open(group, { item, theme, from }) (shared/category-view.js); if it is not loaded yet,
         RonnaGroups.enter() (shared/groups.js) loads it; without either -> location.hash '#yonalish/<group>/<item>'.
   Page needs: catalog.js, shared/groups.js (+ groups.css, scenes) for the category view; pics.js for result pictures.
   No match: "Topilmadi, lekin yozib qoldiring" -> window.prefillAriza(tag, typed sentence).
   A11y: WAI-ARIA combobox + listbox (aria-activedescendant), arrow keys, Home/End, Enter, Esc; polite live region. */
(function () {
  'use strict';
  var RB = window.RonnaBlocks = window.RonnaBlocks || {};
  if (RB.search) return;

  /* ---------------- text normalisation ---------------- */
  var CYR = { 'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'j', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'x', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sh', 'ъ': '', 'ы': 'i', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya', 'ў': 'o', 'қ': 'q', 'ғ': 'g', 'ҳ': 'h' };
  function norm(s) {
    s = String(s == null ? '' : s).toLowerCase();
    s = s.replace(/[а-яёўқғҳ]/g, function (c) { return CYR[c]; });
    s = s.replace(/[ʻʼ’‘`´'ʹ′]/g, '');               // o' oʻ o’ -> o ; do'kon = dokon
    s = s.replace(/[^a-z0-9]+/g, ' ');
    s = s.replace(/x/g, 'h').replace(/q/g, 'k').replace(/w/g, 'v').replace(/c(?!h)/g, 'k');   // xodim/hodim, qarz/karz
    s = s.replace(/([a-z])\1+/g, '$1');                 // kassa = kasa
    return s.replace(/\s+/g, ' ').trim();
  }
  // words that say nothing about the need (normalised on load)
  var STOP = {};
  ('uchun kerak kerakli menga bizga mening meni bizning sizning sizga bor nima ham va yoki bilan qilish kilish qilmoqchiman qilib ' +
   'yasash yasab yaratish yaratib ochish istayman xohlayman hohlayman mumkin qanday bitta ozimizning oz shu bu biz men siz ' +
   'kak chto mne nam nuzhen nuzhna nuzhno nado hochu hotim sdelat dlya moy moya moye nash nasha i v na s po ili ' +
   'need want for my our a an the to of and or with make build create some please dastur dasturi programma sistema tizim tizimi kompaniya firma biznes biznesim').split(' ')
    .forEach(function (w) { STOP[norm(w)] = 1; });

  // Client words (klinika, do'kon, kassa, ...) live in RonnaCatalog.synonyms.


  /* ---------------- fuzzy word match ---------------- */
  function lev(a, b, max) {            // Damerau-Levenshtein (adjacent swap counts as one), stops early above max
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var r2 = null, r1 = [], cur, i, j;
    for (j = 0; j <= b.length; j++) r1[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i]; var low = i;
      for (j = 1; j <= b.length; j++) {
        var v = Math.min(r1[j] + 1, cur[j - 1] + 1, r1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (r2 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, r2[j - 2] + 1);
        cur[j] = v; if (v < low) low = v;
      }
      if (low > max) return max + 1;
      r2 = r1; r1 = cur;
    }
    return r1[b.length];
  }
  // how well a query word t fits an index word w (0..1)
  function fit(t, w) {
    if (t === w) return 1;
    var tl = t.length, wl = w.length;
    if (wl >= 3 && tl > wl && t.indexOf(w) === 0 && tl - wl <= 6) return wl >= 4 ? .92 : .8;     // ending: dokonim -> dokon
    if (tl >= 3 && wl > tl && w.indexOf(t) === 0) return tl >= 5 || tl / wl >= .6 ? .8 : .55;      // still typing: klini -> klinika
    if (tl < 4 || wl < 4) return 0;
    var k = tl >= 8 ? 2 : 1;
    if (lev(t, w, k) <= k) return .66;                                                            // typo: klinka -> klinika
    if (tl > wl && wl >= 5) for (var L = wl - 1; L <= wl + 1 && L <= tl; L++) if (lev(t.slice(0, L), w, 1) <= 1) return .58;   // typo + ending
    if (wl > tl && tl >= 5 && lev(t, w.slice(0, tl), 1) <= 1) return .5;                           // typo while typing
    return 0;
  }

  /* ---------------- index ---------------- */
  var IDX = null, IDX_FOR = null;
  function words(s) { return norm(s).split(' ').filter(function (w) { return w && !STOP[w]; }); }
  function build(C) {
    var entries = [], df = {};
    var order = [].concat(C.landing && C.landing.main || [], C.landing && C.landing.more || []);
    C.groups.forEach(function (g) { if (order.indexOf(g.id) < 0) order.push(g.id); });
    var G = {}; C.groups.forEach(function (g) { G[g.id] = g; });
    var memb = {};    // item id -> [{g, s}]
    order.forEach(function (gid) {
      var g = G[gid]; if (!g) return;
      (g.sections || []).forEach(function (s) { (s.items || []).forEach(function (id) { (memb[id] = memb[id] || []).push({ g: g, s: s }); }); });
      (g.items || []).forEach(function (it) { var id = typeof it === 'string' ? it : it.id; if (!memb[id]) memb[id] = [{ g: g, s: null }]; });
    });
    var items = C.items || {};
    function add(e, fields) {
      var W = {}, P = [];
      fields.forEach(function (f) {
        [].concat(f[0] || []).forEach(function (txt) {
          var ws = words(txt);
          ws.forEach(function (w) { if (!W[w] || W[w] < f[1]) W[w] = f[1]; });
          if (ws.length > 1 && f[1] >= 8) P.push(ws.join(' '));
        });
      });
      e.w = Object.keys(W).map(function (w) { return [w, W[w]]; });
      e.p = P;
      e.w.forEach(function (x) { df[x[0]] = (df[x[0]] || 0) + 1; });
      entries.push(e);
    }
    Object.keys(items).forEach(function (id) {
      var it = items[id], m = memb[id]; if (!m) return;
      var home = m[0].g;
      add({ kind: 'item', id: id, it: it, g: home }, [
        [it.title, 10], [it.term, 9], [(C.synonyms || {})[id], 9],
        [it.line, 4], [it.ex, 3],
        [m.map(function (x) { return x.s && x.s.title; }), 3], [m.map(function (x) { return x.g.title; }), 2]
      ]);
    });
    C.groups.forEach(function (g) {
      add({ kind: 'group', id: g.id, g: g }, [
        [g.title, 10], [g.short, 8], [g.en, 8], [g.term, 8], [g.eg ? String(g.eg).split(/\s*,\s*/) : null, 6], [g.lead, 3],
        [(g.sections || []).map(function (s) { return s.title; }), 5], [(g.sections || []).map(function (s) { return s.line; }), 2]
      ]);
    });
    entries.forEach(function (e) { e.w.forEach(function (x) { x[2] = x[1] / (1 + .45 * Math.log(df[x[0]])); }); });
    return entries;
  }
  function index() {
    var C = window.RonnaCatalog;
    if (!C) return [];
    if (IDX_FOR !== C) { IDX = build(C); IDX_FOR = C; }
    return IDX;
  }

  function rank(text) {
    var q = norm(text), toks = q.split(' ').filter(function (w) { return w && !STOP[w]; });
    if (!toks.length) return [];
    var out = [];
    index().forEach(function (e) {
      var sum = 0, hit = 0, strong = 0;
      toks.forEach(function (t) {
        var best = 0, bf = 0;
        for (var i = 0; i < e.w.length; i++) { var f = fit(t, e.w[i][0]); if (f) { var v = f * e.w[i][2]; if (v > best) { best = v; bf = f; } } }
        if (best) { hit++; sum += best; if (bf >= .8) strong++; }
      });
      if (!hit) return;
      // only typo-level matches on a minority of the words: too weak to show (kosmik raketa uchirish -> nothing)
      if (!strong && hit * 2 < toks.length + 1 && toks.length > 1) return;
      var bonus = 0; e.p.forEach(function (p) { if ((' ' + toks.join(' ') + ' ').indexOf(' ' + p + ' ') >= 0) bonus += 4; });
      var s = (sum + bonus) * (.35 + .65 * hit / toks.length) * (e.kind === 'group' ? 1.05 : 1);
      out.push({ e: e, s: s, hit: hit });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    if (!out.length) return [];
    var top = out[0].s;
    if (top < 2.2) return [];
    return out.filter(function (r) { return r.s >= Math.max(2.2, top * .34); }).slice(0, 6).map(function (r) { return r.e; });
  }

  /* ---------------- UI ---------------- */
  var ICO = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    item: '<path d="M5 12h13"/><path d="M13 6l6 6-6 6"/>',
    xizmat: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
    pen: '<path d="M4 20l4.5-1 10-10-3.5-3.5-10 10z"/><path d="M13.5 7.5l3 3"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[k] + '</svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function picOf(e) {
    var P = window.RonnaPics || {}, k = e.kind === 'item' ? [e.g.id + '-' + e.id, 'ai-' + e.id, e.g.id] : [e.g.id];
    for (var i = 0; i < k.length; i++) { var p = P[k[i]]; if (p && (p.src800 || p.src)) return p; }
    return null;
  }
  var DEF_CHIPS = ["Do'konim uchun ilova", "Klinikaga onlayn navbat", "Qo'ng'iroqlarga AI javob bersin", "Ombor hisobini yuritish", "Kuryerlarni xaritada ko'rish", "Telegram bot"];
  var uid = 0;

  function mount(root, o) {
    o = o || {};
    var n = ++uid, id = 'rbs' + n;
    root.classList.add('rb-search');
    if (o.big) root.classList.add('rb-search--big');
    if (o.theme) root.setAttribute('data-theme', o.theme);
    var chips = o.chips || DEF_CHIPS;
    root.innerHTML =
      '<form class="rbs-form" role="search" action="#">' +
        '<label class="rbs-label" for="' + id + "-in\">What do you need?</label>" +
        '<div class="rbs-box">' + svg('search') +
          '<input id="' + id + '-in" class="rbs-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" ' +
            'role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="' + id + '-list" aria-describedby="' + id + '-hint" ' +
            'placeholder="' + esc(o.placeholder || "Masalan: do'konim uchun ilova") + '">' +
          '<button type="button" class="rbs-clear" aria-label="Tozalash" hidden>' + svg('x') + '</button>' +
        '</div>' +
        '<span class="rbs-sr" id="' + id + '-hint">O\'z so\'zlaringiz bilan yozing. Natijalar orasida strelka tugmalari bilan yuring, Enter bilan oching.</span>' +
        '<div class="rbs-pop" hidden><ul class="rbs-list" id="' + id + '-list" role="listbox" aria-label="Mos xizmatlar"></ul></div>' +
      '</form>' +
      '<div class="rbs-chips" role="group" aria-label="Misollar">' + chips.map(function (c) { return '<button type="button" class="rbs-chip">' + esc(c) + '</button>'; }).join('') + '</div>' +
      '<p class="rbs-sr" aria-live="polite" aria-atomic="true"></p>';
    var form = root.querySelector('.rbs-form'), inp = root.querySelector('.rbs-in'), clr = root.querySelector('.rbs-clear'),
      pop = root.querySelector('.rbs-pop'), list = root.querySelector('.rbs-list'), live = root.querySelector('p.rbs-sr');
    var opts = [], act = -1, lastQ = null, liveT = 0;

    function theme() { return root.getAttribute('data-theme') || (root.closest('[data-theme]') || document.documentElement).getAttribute('data-theme') || 'light'; }
    function show(on) { pop.hidden = !on; inp.setAttribute('aria-expanded', on ? 'true' : 'false'); root.classList.toggle('is-open', on); if (!on) setAct(-1); }
    function setAct(i) {
      act = i;
      var els = list.children;
      for (var k = 0; k < els.length; k++) els[k].setAttribute('aria-selected', k === i ? 'true' : 'false');
      if (i >= 0 && els[i]) { inp.setAttribute('aria-activedescendant', els[i].id); var el = els[i]; if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }
      else inp.removeAttribute('aria-activedescendant');
    }
    function say(s) { clearTimeout(liveT); liveT = setTimeout(function () { live.textContent = s; }, 450); }
    function render(text) {
      var q = String(text || '').trim();
      clr.hidden = !q;
      if (q === lastQ) return; lastQ = q;
      if (!q) { list.innerHTML = ''; opts = []; show(false); say(''); return; }
      var r = rank(q), h = '';
      opts = r.map(function (e) { return { e: e }; });
      r.forEach(function (e, i) {
        var P = picOf(e), meta = e.kind === 'item' ? e.g.title : "Xizmat yo'nalishi";
        var title = e.kind === 'item' ? e.it.title : e.g.title, line = e.kind === 'item' ? e.it.line : e.g.lead;
        var ic = P ? '<img src="' + esc(P.src800 || P.src) + '" alt="" loading="lazy" decoding="async">' : svg(e.kind === 'item' ? 'item' : 'xizmat');
        h += '<li class="rbs-opt" role="option" id="' + id + '-o' + i + '" aria-selected="false">' +
          '<span class="rbs-ic' + (P ? ' has-pic' : '') + '">' + ic + '</span>' +
          '<span class="rbs-tx"><b>' + esc(title) + '</b><small>' + esc(line || '') + '</small></span>' +
          '<span class="rbs-meta">' + esc(meta) + '</span></li>';
      });
      var none = !r.length;
      h += '<li class="rbs-opt rbs-write' + (none ? ' is-none' : '') + '" role="option" id="' + id + '-ow" aria-selected="false">' +
        '<span class="rbs-ic">' + svg('pen') + '</span><span class="rbs-tx"><b>' + (none ? 'Topilmadi, lekin yozib qoldiring' : 'Topmadingizmi? Yozib qoldiring') + '</b>' +
        '<small>«' + esc(q) + '» — buyurtma formasiga o\'tadi</small></span></li>';
      opts.push({ write: true });
      list.innerHTML = h;
      // broken picture -> icon
      Array.prototype.forEach.call(list.querySelectorAll('img'), function (im) { im.onerror = function () { var s = im.parentNode; s.classList.remove('has-pic'); s.innerHTML = svg('item'); }; });
      show(true); setAct(-1);
      say(none ? 'Mos xizmat topilmadi. Yozib qoldirish mumkin.' : r.length + ' ta mos natija. Strelka bilan tanlang.');
    }
    function choose(i) {
      var o = opts[i]; if (!o) return;
      var q = inp.value.trim();
      show(false);
      if (o.write) {
        var tag = opts[0] && opts[0].e ? (opts[0].e.kind === 'item' ? opts[0].e.it.tag : opts[0].e.g.tag) : '';
        if (typeof window.prefillAriza === 'function') window.prefillAriza(tag || '', q);
        root.dispatchEvent(new CustomEvent('ronna:search-write', { bubbles: true, detail: { text: q } }));
        return;
      }
      var e = o.e, gid = e.g.id, item = e.kind === 'item' ? e.id : null;
      root.dispatchEvent(new CustomEvent('ronna:search-open', { bubbles: true, detail: { group: gid, item: item, text: q } }));
      if (window.RonnaCategory && window.RonnaCategory.open(gid, { item: item, theme: theme(), from: inp })) return;
      if (window.RonnaGroups && window.RonnaGroups.enter) { window.RonnaGroups.enter(gid, { item: item, theme: theme(), from: inp }); return; }   // loads category-view.js on demand
      location.hash = '#yonalish/' + gid + (item ? '/' + item : '');
    }

    function onInput() { render(inp.value); }
    function onKey(ev) {
      var k = ev.key, N = opts.length;
      if (k === 'ArrowDown' || k === 'ArrowUp') {
        ev.preventDefault();
        if (pop.hidden) { lastQ = null; render(inp.value); if (pop.hidden) return; }
        setAct(k === 'ArrowDown' ? (act + 1) % N : (act <= 0 ? N - 1 : act - 1));
      } else if ((k === 'Home' || k === 'End') && !pop.hidden && act >= 0) {
        ev.preventDefault(); setAct(k === 'Home' ? 0 : N - 1);
      } else if (k === 'Enter') {
        ev.preventDefault();
        if (!inp.value.trim()) return;
        if (pop.hidden) { lastQ = null; render(inp.value); }
        choose(act >= 0 ? act : 0);
      } else if (k === 'Escape') {
        if (!pop.hidden) { ev.preventDefault(); show(false); }
        else if (inp.value) { ev.preventDefault(); inp.value = ''; render(''); }
      }
    }
    function onList(ev) { var li = ev.target.closest('.rbs-opt'); if (!li) return; choose(Array.prototype.indexOf.call(list.children, li)); }
    function onDown(ev) { if (ev.target.closest('.rbs-opt')) ev.preventDefault(); }   // keep focus in the field
    function onMove(ev) { var li = ev.target.closest('.rbs-opt'); if (li) { var i = Array.prototype.indexOf.call(list.children, li); if (i !== act) setAct(i); } }
    function onOut(ev) { if (!root.contains(ev.relatedTarget)) show(false); }
    function onFocus() { if (inp.value.trim() && pop.hidden) { lastQ = null; render(inp.value); } }
    function onChip(ev) { var c = ev.target.closest('.rbs-chip'); if (!c) return; inp.value = c.textContent; lastQ = null; render(inp.value); inp.focus(); }
    function onClear() { inp.value = ''; render(''); inp.focus(); }
    function onSubmit(ev) { ev.preventDefault(); }

    inp.addEventListener('input', onInput);
    inp.addEventListener('keydown', onKey);
    inp.addEventListener('focus', onFocus);
    list.addEventListener('click', onList);
    list.addEventListener('mousedown', onDown);
    list.addEventListener('mousemove', onMove);
    root.addEventListener('focusout', onOut);
    root.querySelector('.rbs-chips').addEventListener('click', onChip);
    clr.addEventListener('click', onClear);
    form.addEventListener('submit', onSubmit);

    return {
      search: function (t) { inp.value = t; lastQ = null; render(t); return this; },
      clear: onClear,
      focus: function () { inp.focus(); },
      results: function (t) { return rank(t).map(function (e) { return { kind: e.kind, id: e.id, group: e.g.id, title: e.kind === 'item' ? e.it.title : e.g.title }; }); },
      destroy: function () { clearTimeout(liveT); root.innerHTML = ''; root.classList.remove('rb-search', 'rb-search--big', 'is-open'); }
    };
  }

  RB.search = { mount: mount, rank: rank, norm: norm, version: '1.0.0' };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
  function auto() { Array.prototype.forEach.call(document.querySelectorAll('[data-block="search"]'), function (el) { if (!el.__rbs) el.__rbs = mount(el, { theme: el.getAttribute('data-theme'), big: el.hasAttribute('data-big') }); }); }
})();
