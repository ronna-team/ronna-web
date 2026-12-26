/* Ronna block: service-types (2026-12-23). One frame for the service-type pages /tur/<id>/.
   THE FRAME owns: top bar, banner, product switcher, scroll -> step, step text, "nimalar kiradi", next product, order form, other services, footer.
   THE DRAWING owns everything inside .tu-rasm:
     RonnaTur.chiz[id] = function (host, api) { return { mahsulot(p), qadam(k, eski), kir(x), oq(k, q), tozala() } }   // every method is optional
       mahsulot(p)   build the picture of product p (host is empty)
       qadam(k, e)   k = 0 banner, 1..n = step; e = the step before
       kir(x)        0..1 while the visitor goes from the banner into the product (also CSS --kir)
       oq(k, q)      q = 0..1 inside step k, follows the scroll (also CSS --q)
     A page with matn.oqim = true has no held stage: the banner scrolls away and the steps stand on a road (.tu-yo) as stations (.tu-bek > .tu-mt text + .tu-ek picture).
       mahsulot(p, ek) gets the picture hosts of the stations; oq(k, q) gets q = 0..1 along the whole road; api.yol(path, height) turns q into a point of the line.
     api = { yur(el, slot), joy(el), son(el, to, o), yoz(el, text, ms), kech(fn, ms), yol(path, h), RM, tinch, mini, tor() }
     On the phone the picture is var(--bal) high (56svh; the whole host in the small copy): never write 56svh in a drawing.
   TEXTS: RonnaTur.matn[id], see texts.js. RonnaTur.tartib = [ids in the order of the home].
   Address: /tur/erp/#hr = product, #hr/3 = its third step, ?u=2 = came from the Almashuv home, ?u=3 = from the new home, ?tinch = still picture for review. */
(function () {
  'use strict';
  var T = window.RonnaTur = window.RonnaTur || {}; T.matn = T.matn || {}; T.chiz = T.chiz || {}; T.tartib = T.tartib || [];
  var KIR = .7, QAD = .85, KEY = 7000;   // entering and one step in screens; banner change in ms
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, U = new URLSearchParams(location.search), TINCH = U.has('tinch'), IKKI = U.get('u') === '2', YANGI = U.get('u') === '3';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }, cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, map = function (a, f) { return (a || []).map(f).join(''); };
  var LOGO = '<svg viewBox="0 0 480 120" aria-hidden="true"><rect width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>';
  var SOHA = [['shahar', "Shahar xo'jaligi"], ['dala', "Сельское хозяйство"], ['salomatlik', "Здравоохранение"], ['qurilish', "Строительство"], ['zavod', "Производство"], ['sohalar', "Другие отрасли"]];

  // what a drawing may use. joy(): the place of an element inside the host, without transforms, so views may still be moving. st.t: timers, cleared at every step
  function asbob(host, st) {
    function joy(e) { var x = 0, y = 0, w = e.offsetWidth, h = e.offsetHeight; while (e && e !== host) { x += e.offsetLeft - e.scrollLeft * (e !== host); y += e.offsetTop - e.scrollTop * (e !== host); e = e.offsetParent; } return { x: x, y: y, w: w, h: h }; }
    return { RM: RM, tinch: TINCH, joy: joy, mini: !!st.mini, tor: function () { return innerWidth <= 900; },
      kech: function (f, ms) { if (RM || TINCH) return f(); st.t.push(setTimeout(f, ms)); },
      yur: function (e, s) { if (typeof s === 'string') s = host.querySelector(s); if (!s) return; var j = joy(s); e.style.width = j.w + 'px'; e.style.height = j.h + 'px'; e.style.transform = 'translate(' + j.x.toFixed(1) + 'px,' + j.y.toFixed(1) + 'px)'; },
      son: function (e, to, o) { o = o || {}; var a = o.dan || 0, ms = o.ms || 1100, f = o.f || function (v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, '\u00a0'); }, t0 = 0, my = (e._son = (e._son || 0) + 1); if (RM || TINCH) { e.textContent = f(to); return; } e.textContent = f(a); requestAnimationFrame(function step(t) { if (e._son !== my || !e.isConnected) return; if (!t0) t0 = t; var k = cl((t - t0) / ms); k = 1 - Math.pow(1 - k, 3); e.textContent = f(a + (to - a) * k); if (k < 1) requestAnimationFrame(step); }); },
      yol: function (path, h) { var L = path.getTotalLength(), A = [], i; for (i = 0; i <= 400; i++) { var o = path.getPointAtLength(L * i / 400); A.push([o.x, o.y, i / 400]); } return function (q) { var y = q * h, a = 0, b = 400; while (b - a > 1) { var m = (a + b) >> 1; if (A[m][1] < y) a = m; else b = m; } var k = cl((y - A[a][1]) / ((A[b][1] - A[a][1]) || 1)); return { x: A[a][0] + (A[b][0] - A[a][0]) * k, y: A[a][1] + (A[b][1] - A[a][1]) * k, s: A[a][2] + (A[b][2] - A[a][2]) * k }; }; },
      yoz: function (e, s, ms) { var i = 0, my = (e._yoz = (e._yoz || 0) + 1); if (RM || TINCH) { e.textContent = s; return; } e.textContent = '\u00a0'; (function step() { if (e._yoz !== my || !e.isConnected) return; e.textContent = s.slice(0, ++i); if (i < s.length) st.t.push(setTimeout(step, (ms || 1200) / s.length)); })(); } };
  }

  T.mount = function (id, o) {
    o = o || {}; var d = T.matn[id], live = /\/ronna-web\//.test(location.pathname), ildiz = o.ildiz || '../../', uy = live ? ildiz + (YANGI ? 'iplar-ronna-yangi/' : IKKI ? 'iplar-ronna-2/' : 'iplar-ronna/') : ildiz + (YANGI ? 'signal-v3/iplar-yangi/' : 'signal-v3/iplar-soz/'), u = YANGI ? '?u=3' : IKKI ? '?u=2' : '';
    var P = d.mahsulotlar, cur = -1, n = 0, el = document.createElement('div'), D = null, tk = 0, kk = -1, auto = !RM && !TINCH && P.length > 1, at = 0;
    el.className = 'tu tu-' + id + (d.oqim ? ' tu-yol' : '') + (TINCH ? ' tu-tinch' : ''); el.setAttribute('data-fon', d.fon || 'oq');
    var tl = function (x) { return '<a href="' + (x === id ? '#' : ildiz + 'service-types/' + x + '/' + u) + '"' + (x === id ? ' aria-current="page"' : '') + '>' + esc((T.matn[x] || {}).nom || (T.nomlar || {})[x] || x) + '</a>'; };
    el.innerHTML = "<a class=\"tu-o\" href=\"#ariza\">Перейти к заявке</a>" +
      '<header class="tu-top"><a class="tu-lg" href="' + uy + "\" aria-label=\"Главная страница Ronna\">" + LOGO + "</a><nav aria-label=\"Главное меню\"><details><summary>Услуги</summary><div class=\"tu-dd\">" + map(T.tartib, tl) + '</div></details><details><summary>Sohalar</summary><div class="tu-dd">' + map(SOHA, function (s) { return '<a href="' + ildiz + 'ichki/?x=' + s[0] + (IKKI ? '&u=2' : '') + '">' + s[1] + '</a>'; }) + "</div></details></nav><a class=\"tu-b tu-cta\" href=\"#ariza\">Начать проект</a></header>" +
      '<main><section class="tu-h" id="hikoya" aria-labelledby="tu-h1"><div class="tu-sah"><div class="tu-rasm" aria-hidden="true"></div>' +
      '<div class="tu-ban"><p class="tu-nom"><a href="' + uy + '#t-' + id + "\">Услуги</a><span>" + esc(d.nom) + '</span><em class="tu-bl"></em></p><h1 id="tu-h1"></h1><p class="tu-muam"></p><p class="tu-yech"></p><div class="tu-tug"><a class="tu-b" href="#ariza">Shunday tizim kerak</a><button type="button" class="tu-b tu-b2" data-qadam="1">Ichini ko\'rish</button></div></div>' +
      "<div class=\"tu-tab\"><div role=\"group\" aria-label=\"Продукты\">" + map(P, function (p, i) { return '<button type="button" data-m="' + i + '" aria-pressed="false"><b>' + esc(p.nom) + '</b><i><u></u></i></button>'; }) + '</div>' + (P.length > 1 ? "<button type=\"button\" class=\"tu-pz\" aria-pressed=\"false\" aria-label=\"Остановить смену\"></button>" : '') + '</div>' +
      '<nav class="tu-nav" aria-label="Qadamlar"></nav><ol class="tu-qad"></ol></div>' + (d.oqim ? '<div class="tu-yo"></div>' : '') + '</section>' +
      '<section class="tu-kir"></section><section class="tu-key"></section><section class="tu-ar" id="ariza" aria-labelledby="tu-ah"></section></main>' +
      '<footer class="tu-f"><nav aria-label="Boshqa xizmatlar"><h2>Boshqa xizmatlar</h2>' + map(T.tartib.filter(function (x) { return x !== id; }), tl) + '</nav><div class="tu-fb"><a class="tu-lg" href="' + uy + "\" aria-label=\"Главная страница Ronna\">" + LOGO + '</a><small>Ekranlardagi ism, summa va ko\'rsatkichlar namuna. Tizim buyurtmachi ishiga moslab quriladi.' + (d.manba ? ' ' + d.manba : '') + '</small></div></footer>';
    document.body.appendChild(el); document.title = 'Ronna';
    var q = function (s) { return el.querySelector(s); }, sec = q('.tu-h'), sah = q('.tu-sah'), host = q('.tu-rasm'), tabs = [].slice.call(el.querySelectorAll('.tu-tab [data-m]')), pz = q('.tu-pz');

    var st = { t: [] }, api = asbob(host, st);

    var matnQ = function (s, k) { return '<small>' + (k + 1) + ' / ' + n + '</small><h2>' + esc(s.nom) + '</h2><p>' + esc(s.gap) + '</p>' + (s.ai || s.kim ? '<dl>' + (s.ai ? '<div class="ai"><dt>AI</dt><dd>' + esc(s.ai) + '</dd></div>' : '') + (s.kim ? '<div><dt>' + esc(s.kimT || 'Qaror') + '</dt><dd>' + esc(s.kim) + '</dd></div>' : '') + '</dl>' : ''); };
    /* ---- product ---- */
    function tanla(i, why) {
      if (i === cur) return; cur = i; var p = P[i]; n = p.qadamlar.length; kk = -1; st.t.forEach(clearTimeout); st.t = [];
      if (D && D.tozala) D.tozala(); host.innerHTML = ''; el.setAttribute('data-m', p.id); sah.classList.remove('kir'); void sah.offsetWidth; sah.classList.add('kir');
      q('h1').textContent = p.nom; q('.tu-bl').textContent = p.biz ? 'Ronna mahsuloti' : 'Misol'; q('.tu-bl').classList.toggle('biz', !!p.biz); q('.tu-muam').textContent = p.muammo; q('.tu-yech').textContent = p.yechim; tabs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); var tg = tabs[i].parentNode; tg.scrollLeft = tabs[i].offsetLeft - tg.offsetLeft - 20;
      q('.tu-nav').innerHTML = map(p.qadamlar, function (s, k) { return '<button type="button" data-qadam="' + (k + 1) + '"><i>' + (k + 1) + '</i><span>' + esc(s.nom) + '</span></button>'; });
      if (d.oqim) q('.tu-yo').innerHTML = map(p.qadamlar, function (s, k) { return '<article class="tu-bek" data-k="' + (k + 1) + '"><div class="tu-mt">' + matnQ(s, k) + '</div><div class="tu-ek" aria-hidden="true"></div></article>'; }); else q('.tu-qad').innerHTML = map(p.qadamlar, function (s, k) { return '<li data-k="' + (k + 1) + '">' + matnQ(s, k) + '</li>'; });
      q('.tu-kir').innerHTML = '<h2>' + esc(p.nom) + ' ichida nimalar bor</h2><ul>' + map(p.kiradi, function (x) { return '<li>' + esc(x) + '</li>'; }) + '</ul>' + (p.ulanadi ? '<p><b>Ulanadi:</b> ' + esc(p.ulanadi.join(', ')) + '.</p>' : '') + (d.sohalar ? '<div class="tu-ya"><h3>Sohalar bo\'yicha misollar</h3><p>' + map(d.sohalar, function (x) { return '<a href="' + ildiz + 'ichki/?x=' + x[0] + (IKKI ? '&u=2' : '') + '">' + esc(x[1]) + '</a>'; }) + '</p></div>' : '') + (d.yana ? '<div class="tu-ya"><h3>Shu turdagi boshqa tizimlar</h3><p>' + map(d.yana, function (x) { return '<button type="button" data-yana="' + esc(x) + '">' + esc(x) + '</button>'; }) + '</p></div>' : '');
      var kn = P[(i + 1) % P.length]; q('.tu-key').hidden = P.length < 2; q('.tu-key').innerHTML = '<button type="button" data-keyingi><small>Keyingi misol</small><b>' + esc(kn.nom) + '</b><span>' + esc(kn.yechim) + '</span></button>';
      if (T.ariza) T.ariza.tanla(p.nom, p.teg); if (D && D.mahsulot) D.mahsulot(p, [].slice.call(el.querySelectorAll('.tu-ek'))); if (!d.oqim) sec.style.height = ((KIR + QAD * n + 1.3) * 100).toFixed(1) + 'svh';
      if (why !== 'boshi') history.replaceState(null, '', '#' + p.id); at = performance.now(); read(); fit();
    }
    /* ---- scroll -> step ---- */
    function yer(k, f) { var y = sec.getBoundingClientRect().top + scrollY, H = sah.offsetHeight || innerHeight; if (k && d.oqim) return el.querySelector('.tu-bek[data-k="' + k + '"]').getBoundingClientRect().top + scrollY - H * .2; return k ? y + (KIR + QAD * (k - 1) + (f == null ? .12 : QAD * f)) * H : y; }   // where a step stands on the page; f = 0..1 inside it
    function bor(k, tez, f) { var y = yer(k, f); scrollTo({ top: y, behavior: tez || RM || Math.abs(y - scrollY) > innerHeight * 2.2 ? 'auto' : 'smooth' }); }
    function read() {
      tk = 0; var H = sah.offsetHeight || innerHeight, y = -sec.getBoundingClientRect().top / H, x = cl(y / KIR), s = (y - KIR) / QAD, k = x < .62 ? 0 : Math.max(1, Math.min(n, Math.floor(s) + 1)), f = cl(s - (k - 1));
      if (d.oqim) { var yo = q('.tu-yo').getBoundingClientRect(), L = H * .62; k = 0; [].forEach.call(el.querySelectorAll('.tu-bek'), function (b, i) { var on = b.getBoundingClientRect().top < L; b.classList.toggle('on', on); if (on) k = i + 1; }); f = cl((L - yo.top) / yo.height); }
      sah.style.setProperty('--kir', x.toFixed(4)); sah.style.setProperty('--q', f.toFixed(4)); if (D && D.kir) D.kir(x); if (k && D && D.oq) D.oq(k, f);
      if (k !== kk) { var e = kk; kk = k; st.t.forEach(clearTimeout); st.t = []; sah.setAttribute('data-q', k); [].forEach.call(el.querySelectorAll('.tu-qad>li'), function (li, i) { li.classList.toggle('on', i + 1 === k); li.toggleAttribute('inert', i + 1 !== k); }); [].forEach.call(el.querySelectorAll('.tu-nav button'), function (b, i) { b.classList.toggle('bor', i + 1 < k); i + 1 === k ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); q('.tu-ban').toggleAttribute('inert', !!k); q('.tu-tab').toggleAttribute('inert', !!k); if (D && D.qadam) D.qadam(k, e < 0 ? 0 : e); }
    }
    function on() { if (!tk) tk = requestAnimationFrame(read); }
    function fit() { if (D && D.olcham) D.olcham(); }
    /* ---- the banner changes the product by itself; any touch of it stops that ---- */
    var ushla = false; function stop() { if (!auto) return; auto = false; el.classList.add('tu-toxta'); if (pz) { pz.setAttribute('aria-pressed', 'true'); pz.setAttribute('aria-label', "Включить смену"); } }
    function yur2() { auto = true; at = performance.now(); el.classList.remove('tu-toxta'); pz.setAttribute('aria-pressed', 'false'); pz.setAttribute('aria-label', "Остановить смену"); }
    var bar = 0; setInterval(function () { var t = performance.now(); if (!auto || ushla || document.hidden || kk !== 0 || scrollY > innerHeight * .12) { at = t - bar * KEY; return; } bar = cl((t - at) / KEY); if (tabs[cur]) tabs[cur].style.setProperty('--t', bar.toFixed(3)); if (bar >= 1) { bar = 0; tanla((cur + 1) % P.length, 'auto'); } }, 60);
    ['pointerenter', 'pointerleave'].forEach(function (e, i) { q('.tu-ban').addEventListener(e, function () { ushla = !i; }); q('.tu-tab').addEventListener(e, function () { ushla = !i; }); });

    el.addEventListener('click', function (e) {
      var b = e.target.closest('button,a'); if (!b) return;
      if (b.dataset.m) { stop(); bar = 0; tanla(+b.dataset.m); }
      else if (b === pz) auto ? stop() : yur2();
      else if (b.dataset.qadam) { stop(); bor(+b.dataset.qadam); }
      else if ('keyingi' in b.dataset) { stop(); tanla((cur + 1) % P.length); scrollTo({ top: yer(0), behavior: 'auto' }); q('h1').tabIndex = -1; q('h1').focus({ preventScroll: true }); }
      else if (b.dataset.yana) { if (T.ariza) T.ariza.tanla(b.dataset.yana, d.teg); q('#ariza').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); }
    });
    [].forEach.call(el.querySelectorAll('details'), function (x, i, A) { x.addEventListener('toggle', function () { if (x.open) [].forEach.call(A, function (z) { if (z !== x) z.open = false; }); }); });
    document.addEventListener('click', function (e) { [].forEach.call(el.querySelectorAll('.tu-top details[open]'), function (x) { if (!x.contains(e.target)) x.open = false; }); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') [].forEach.call(el.querySelectorAll('.tu-top details[open]'), function (x) { x.open = false; x.querySelector('summary').focus(); }); });
    if (T.ariza) T.ariza.mount(q('.tu-ar'), P.map(function (p) { return p.nom; }));
    D = T.chiz[id] ? T.chiz[id](host, api) : null;
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', function () { on(); fit(); }); if (document.fonts) document.fonts.ready.then(fit);
    var hs = location.hash.slice(1).split('/'), i0 = Math.max(0, P.map(function (p) { return p.id; }).indexOf(hs[0])); tanla(i0, 'boshi'); if (hs[0] === P[i0].id) stop(); if (+hs[1]) { bor(+hs[1], true); read(); }
    T.api = { tanla: tanla, bor: bor, stop: stop, holat: function () { return { m: P[cur].id, k: kk, n: n }; } };
    return T.api;
  };

  /* The same drawing, small and playing by itself: for the sheets of the home. No text, no scroll: it walks through the steps of one product.
     RonnaTur.kichik(host, 'erp', { m: 0, ms: 3200 }) -> { play, pause, qadam(k), destroy }. The drawing sees api.mini = true. Host needs a size and position. */
  T.kichik = function (host, id, o) {
    o = o || {}; var d = T.matn[id], p = d.mahsulotlar[o.m || 0], n = p.qadamlar.length, ms = o.ms || 3200, el = document.createElement('div'), st = { t: [], mini: true }, k = 0, on = false, raf = 0, t0 = 0, dead = false;
    el.className = 'tu tu-' + id + ' tu-mini'; el.setAttribute('data-fon', d.fon || 'oq'); el.setAttribute('data-m', p.id); el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<div class="tu-sah" style="--kir:1"><div class="tu-rasm"></div></div>'; host.appendChild(el);
    var sah = el.firstChild, D = null, fit = function () { var w = host.clientWidth, h = host.clientHeight; if (!w) return; el.style.setProperty('--u', (innerWidth <= 900 ? w / 390 : Math.min(w / 1110, h / 720)).toFixed(4) + 'px'); if (D && D.olcham) D.olcham(); }; fit(); D = T.chiz[id](sah.firstChild, asbob(sah.firstChild, st)); if (D.mahsulot) D.mahsulot(p, []); if (D.kir) D.kir(1);
    function qadam(x) { var e = k; k = x; t0 = 0; st.t.forEach(clearTimeout); st.t = []; sah.setAttribute('data-q', k); if (D.qadam) D.qadam(k, e); q(0); }
    function q(f) { sah.style.setProperty('--q', f.toFixed(3)); if (D.oq) D.oq(k, f); }
    function kadr(t) { raf = 0; if (!on || dead) return; raf = requestAnimationFrame(kadr); if (!t0) t0 = t; var f = (t - t0) / ms; if (f >= 1) return qadam(o.q || k % n + 1); q(f); }
    qadam(o.q || 1); if (RM) { qadam(o.q || n); q(1); }   // o.q: only this one step, played again and again
    var ro = new ResizeObserver(fit); ro.observe(host);
    return { el: el, qadam: qadam, play: function () { if (RM || on || dead) return; on = true; t0 = 0; if (!raf) raf = requestAnimationFrame(kadr); }, pause: function () { on = false; }, destroy: function () { dead = true; on = false; ro.disconnect(); st.t.forEach(clearTimeout); if (D.tozala) D.tozala(); el.remove(); } };
  };
})();
