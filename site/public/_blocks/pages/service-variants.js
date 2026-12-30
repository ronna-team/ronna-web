/* Ronna block: pages/service-variants (owner, 2026-12-24): twelve ways to show the same services, built from the earlier designs (sheets, flying change, ring,
   wall, list, walk, coloured cards, layers) with the earlier living screens and AI camera films. RonnaYangi.variant(section, n), n = 1..12.
   Home address ?v=3 shows variant 3. Data: services.js. Look: service-variants.css (vr-). */
(function () {
  'use strict';
  var Y = window.RonnaYangi, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  Y.V = [['varaq', 'Varaqlar', "Rangli varaqlar ustma-ust yopiladi"], ['almash', 'Almashuv', 'Ekran uchib keladi, xona rangi almashadi'], ['halqa', 'Halqa', "Jonli ekranlar halqa bo'lib aylanadi"], ['kino', 'Kino', "AI videolari butun ekranda, keyin qolgan xizmatlar"], ['devor', 'Jonli devor', "Hamma xizmat bitta devorda, hammasi ishlab turadi"], ['royxat', "Katta ro'yxat", "Yirik nomlar suriladi, yonida jonli ekran"], ['lenta', 'Lenta', "Ko'rgazma kabi yon tomonga yuriladi"], ['rang', 'Rangli kartalar', "Har xizmatning o'z rangi va ekrani bor"], ['qatlam', 'Qatlamlar', "Ekranlar ustma-ust turadi, keraklisi ko'tariladi"], ['ekran', 'Bitta katta ekran', "Bitta monitor, ichida xizmatlar almashadi"], ['ustun', 'Ustunlar', "O'n ikki ustun, tanlangani ochiladi"], ['chuqur', 'Chuqurlik', "Ekranlar uzoqdan yaqinlashib keladi"]];
  var TON = ['tun', 'qum', 'qizil', 'oq', 'kok', 'kul'], esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var cl = function (v, a, b) { return v < a ? a : v > b ? b : v; }, sm = function (t) { t = cl(t, 0, 1); return t * t * (3 - 2 * t); };
  function el(c, h, t) { var e = document.createElement(t || 'div'); e.className = c; e.innerHTML = h || ''; return e; }
  function kim(x, k) { var b = x.bosh && x.ich[k || 0].asl; return Y.manzil(x.id, b != null ? b + 1 : k ? k + 1 : ''); }
  // a service may show its kinds on the home in another order: bosh = [[place in ich, another view], ...]
  function uyda(x) { if (!x.bosh) return x; var y = Object.assign({}, x); y.ich = x.bosh.map(function (b) { var k = x.ich[b[0]].slice(); if (b[1]) k[2] = b[1]; k.asl = b[0]; return k; }); return y; }
  // words of one service; its kinds change the picture beside them
  function matn(x, i, max) {
    return '<h3>' + esc(x.nom) + '</h3><p class="vr-g">' + esc(x.gap) + '</p><div class="vr-c" role="group" aria-label="' + esc(x.nom) + '">' + x.ich.slice(0, max || 6).map(function (k, j) { return '<button type="button" data-k="' + j + '" aria-pressed="' + !j + '">' + esc(k[0]) + '</button>'; }).join('') + '</div><a class="vr-b" href="' + kim(x) + '">Batafsil ' + Y.ok + '</a>';
  }
  // a living picture: loaded when near, plays when wanted, thrown away when far
  function Jon(host, x, o) {
    var k = 0, J = null, on = false; o = o || {};
    host.classList.add('vr-p');
    var s = { x: x, k: 0, tur: function () { return x.ich[k][2][0]; }, bor: function () { if (!J) { host.setAttribute('data-t', x.ich[k][2][0] === 'tur' && x.id !== 'uy' ? 'tuq' : x.ich[k][2][0]); J = Y.rasm(host, x.ich[k][2], o); if (on && J.play) J.play(); } }, yoq: function () { if (J) { J.destroy(); J = null; } }, play: function () { on = true; s.bor(); J.play(); }, pause: function () { on = false; if (J) J.pause(); },
      kor: function (n) { if (n === k) return; k = s.k = n; var bor = J; s.yoq(); if (bor) { host.classList.remove('kir'); void host.offsetWidth; host.classList.add('kir'); s.bor(); } } };
    return s;
  }
  // kinds: a press changes the picture; they change by themselves, fast, until somebody presses (owner, 2026-12-24: people scroll quickly)
  function turlar(box, J, x) {
    var B = [].slice.call(box.querySelectorAll('[data-k]')), a = box.querySelector('.vr-b'), t = 0, tan = false;
    function ol(n) { B.forEach(function (b, j) { b.setAttribute('aria-pressed', j === n); }); J.kor(n); if (a) a.href = kim(x, n); var q = B[n] && B[n].parentNode; if (q && q.scrollWidth > q.clientWidth + 1) q.scrollTo({ left: B[n].offsetLeft - (q.clientWidth - B[n].offsetWidth) / 2, behavior: RM ? 'auto' : 'smooth' }); }
    B.forEach(function (b, n) { b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); tan = true; clearInterval(t); ol(n); }); });
    return { yur: function () { if (RM || tan || t || B.length < 2) return; t = setInterval(function () { if (!document.hidden) ol((J.k + 1) % B.length); }, 2600); }, tox: function () { clearInterval(t); t = 0; } };
  }
  function koz(E, f, m) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { f(e.target, e.isIntersecting); }); }, { rootMargin: m || '0px' }); E.forEach(function (e) { io.observe(e); }); return io; }
  // cards in the flow: each plays while seen
  function oqim(E, L) { koz(E, function (e, on) { var J = L[E.indexOf(e)]; if (on) J.bor(); else J.yoq(); }, '60% 0px'); koz(E, function (e, on) { var J = L[E.indexOf(e)]; J[on ? 'play' : 'pause'](); if (J.t) J.t[on ? 'yur' : 'tox'](); }, '-12% 0px'); }
  // a still screen with a long scroll: f(p) with p = 0..N-1, smoothed; act(i) when the middle service changes
  function pin(R, N, step, f, act) {
    var tr = R.querySelector('.vr-tr'), p = -1, q = 0, raf = 0, cur = -1, kor = false; tr.style.height = 'calc(' + Math.round((N - 1) * step * 100 + 30) + 'vh + 100svh)';
    // Safari can report the page without its opening for one frame while a new screen loads: a sudden shift of the whole stage is believed only when it lasts
    var joy = null, shub = 0; function maq() { var t = tr.getBoundingClientRect().top, y = t + scrollY; if (joy !== null && Math.abs(y - joy) > innerHeight && shub < 8) { shub++; return q; } shub = 0; joy = y; return cl(-t / (innerHeight * step), 0, N - 1); }
    function kadr() { raf = 0; q = maq(); p = p < 0 || Math.abs(q - p) > 3 ? q : p + (q - p) * .16; if (Math.abs(q - p) < .0008) p = q; f(p); var i = Math.round(p); if (i !== cur) { cur = i; act(i, kor); dot(i); } if (shub || kor && p !== q) raf = requestAnimationFrame(kadr); }
    function on() { if (!raf) raf = requestAnimationFrame(kadr); }
    function dot(i) { [].forEach.call(R.querySelectorAll('.vr-d [data-go]'), function (b, k) { b.setAttribute('aria-current', k === i); if (k === i) { var n = b.parentNode; if (n.scrollWidth > n.clientWidth) n.scrollTo({ left: b.offsetLeft - (n.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); } }); }
    var go = function (i, tez) { scrollTo({ top: tr.getBoundingClientRect().top + scrollY + innerHeight * step * i + 2, behavior: tez ? 'instant' : 'smooth' }); };
    // never left between two services: when the scroll has come to rest there, the stage goes on to the nearer sheet in the direction of travel
    var tin = 0, bar = false, oy = scrollY, yo = 1; function joyla() { clearTimeout(tin); tin = setTimeout(function () { if (RM || bar || !kor) return; var r = tr.getBoundingClientRect(), u = maq(), b = Math.floor(u), k = u - b; if (r.top >= 0 || r.bottom <= innerHeight || k < .02 || k > .98) return; go(b + ((yo > 0 ? k > .2 : k > .8) ? 1 : 0)); }, 190); }
    addEventListener('scroll', function () { var y = scrollY; if (y !== oy) yo = y > oy ? 1 : -1; oy = y; if (kor) joyla(); }, { passive: true }); addEventListener('touchstart', function () { bar = true; }, { passive: true }); ['touchend', 'touchcancel'].forEach(function (n) { addEventListener(n, function (e) { bar = e.touches.length > 0; if (kor) joyla(); }, { passive: true }); });
    koz([tr], function (e, v) { kor = v; if (v) on(); act(cur < 0 ? 0 : cur, v); }, '30% 0px'); addEventListener('scroll', on, { passive: true }); addEventListener('resize', function () { p = -1; on(); });
    R.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b) go(+b.getAttribute('data-go')); }); on(); return go;
  }
  /* one turn of the wheel, one swipe or one key = the next service; a press on a name goes straight to it, past the others (owner, 2026-12-30: two turns for a page and the jumps through every service were wrong).
     The stage is pinned, so the page itself is put in its new place at once and unseen; only the change is played, by the clock and not by the scroll. The opening above and the form below are one step away too.
     f(a, b, u): from service a to b, u = 0..1; act(i, seen); ready(i): is the drawing of i cut already */
  function steps(R, N, f, act, ready) {
    var tr = R.querySelector('.vr-tr'), pn = tr.firstChild, word = document.documentElement.dataset.opening === 'word', MS = 800, SL = 700;
    var a = 0, b = 0, u = 1, next = -1, raf = 0, t0 = 0, held = 0, seen = false, shown = -1, slide = 0, dir = 0, ended = 0; tr.style.height = 'calc(' + (N - 1) * 100 + 'vh + 100svh)';
    function top() { return Math.round(tr.getBoundingClientRect().top + scrollY); }
    function one() { return (tr.offsetHeight - pn.offsetHeight) / (N - 1); }
    function put(y) { scrollTo({ top: y, behavior: 'instant' }); }
    function inside(y, t) { return y >= t - 3 && y <= t + one() * (N - 1) + 3; }
    function mark(i) { [].forEach.call(R.querySelectorAll('.vr-d [data-go]'), function (e, k) { e.setAttribute('aria-current', k === i); if (k === i) { var n = e.parentNode; if (n.scrollWidth > n.clientWidth) n.scrollTo({ left: e.offsetLeft - (n.clientWidth - e.offsetWidth) / 2, behavior: 'smooth' }); } }); }
    function show(i) { if (shown !== i) { shown = i; act(i, seen); } }
    function frame(n) {
      raf = 0; if (!t0) { if (!held) held = n; if (seen && !ready(b) && n - held < 400) { raf = requestAnimationFrame(frame); return; } t0 = n; }
      u = Math.min(1, (n - t0) / (next < 0 ? MS : MS * .7)); f(a, b, u); if (u >= .5) show(b);
      if (u < 1) { raf = requestAnimationFrame(frame); return; } a = b; ended = performance.now(); if (next >= 0) { var q = next; next = -1; if (q !== b) to(q); }
    }
    function to(i) { i = cl(i, 0, N - 1); if (raf) { next = i === b ? -1 : i; mark(i); return; } if (i === b) return; dir = i > b ? 1 : -1; a = b; b = i; u = 0; t0 = held = 0; mark(i); raf = requestAnimationFrame(frame); }
    function set(i) { cancelAnimationFrame(raf); raf = 0; next = -1; a = b = i; u = 1; f(i, i, 1); mark(i); show(i); }
    function go(i, now) { stop(); var y = top() + one() * i; if (now) { put(y); set(i); } else if (inside(scrollY, top())) { put(y); to(i); } else { set(i); move(y, y > scrollY ? 1 : -1); } }
    // the way between the opening, the stage and the form is a real scroll
    function stop() { cancelAnimationFrame(slide); slide = 0; }
    function move(y, d) { stop(); var y0 = scrollY, s0 = 0, last = y0; dir = d; slide = requestAnimationFrame(function k(n) { if (!s0) s0 = n; if (Math.abs(scrollY - last) > 60) { slide = 0; return; }   // something else moved the page (a menu link): give way
      var q = Math.min(1, (n - s0) / SL), e = q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; last = y0 + (y - y0) * e; put(last); if (q < 1) slide = requestAnimationFrame(k); else { slide = 0; ended = performance.now(); } }); }
    function zone(d) { var y = scrollY, end = top() + tr.offsetHeight; if (!word && y < top() - 3) return false; return d > 0 ? y < end - 2 : y > 1 && y <= end + 2; }   // is a step in this direction ours
    function step(d) {
      var y = scrollY, t = top(), end = t + tr.offsetHeight, i;
      if (inside(y, t)) { i = (raf ? next >= 0 ? next : b : b) + d; if (i < 0) { if (!word) return false; if (raf) return true; move(0, -1); } else if (i >= N) { if (raf) return true; move(end, 1); } else { put(t + one() * i); to(i); } return true; }
      if (y < t) { if (d > 0) { if (b) set(0); move(t, 1); } else move(0, -1); return true; }
      if (d > 0) move(end, 1); else { if (b !== N - 1) set(N - 1); move(t + one() * (N - 1), -1); } return true;
    }
    /* the wheel: one gesture, one step. What a trackpad still sends after the finger has left is swallowed until it is quiet */
    var used = 0, lastW = 0, mean = 0, hand = 0, finger = false;
    function wheel(e) {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return; var now = performance.now(), v = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 30 : e.deltaMode === 2 ? 600 : 1), d = e.deltaY > 0 ? 1 : -1, ts = e.timeStamp || now, quiet = ts - lastW > 180, faster = v > 14 && v > mean * 1.6; lastW = ts; mean = quiet ? v : mean * .7 + v * .3; hand = now;
      var ours = zone(d) && !own(e), busy = raf || slide; if (!ours && !used && !busy) return; if (!e.cancelable) return;
      if (busy) { e.preventDefault(); if (ours && !slide && (quiet || d !== dir && faster)) step(d); return; }
      if (used && !quiet && d === dir && !(now - ended > 120 && faster) && !(now - ended > 500 && v > 40)) { e.preventDefault(); return; }
      if (!ours) { used = 0; return; } if (step(d)) { e.preventDefault(); used = 1; }
    }
    // a menu or a window with a scroll of its own keeps it
    function own(e) { for (var n = e.target; n && n !== document.body && n.nodeType === 1; n = n.parentNode) if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return true; return false; }
    /* a finger: one swipe, one step */
    var x0 = 0, y0 = 0, hold = 0;
    document.addEventListener('wheel', wheel, { passive: false });   // the whole page: small things that float over the stage must not switch it off
    document.addEventListener('touchmove', function (e) {
      if (!hold || e.touches.length > 1 || !e.cancelable) return; if (hold > 1) { e.preventDefault(); return; } var dx = e.touches[0].clientX - x0, dy = y0 - e.touches[0].clientY; if (!dx && !dy) return;
      if (Math.abs(dx) > Math.abs(dy) || own(e) || !zone(dy > 0 ? 1 : -1)) { hold = 0; return; } e.preventDefault(); if (Math.abs(dy) > 18) { hold = 2; step(dy > 0 ? 1 : -1); }
    }, { passive: false });
    addEventListener('touchstart', function (e) { finger = true; hand = performance.now(); hold = e.touches.length > 1 ? 0 : slide ? 2 : 1; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (n) { addEventListener(n, function (e) { finger = e.touches.length > 0; hand = performance.now(); settle(); }, { passive: true }); });
    addEventListener('keydown', function (e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable || e.target.closest && e.target.closest('dialog,[role=dialog],[role=listbox],[role=menu]')) return;
      var d = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : e.key === ' ' && !/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName) ? (e.shiftKey ? -1 : 1) : 0; if (!d || !zone(d)) return; if (slide || e.repeat && raf) { e.preventDefault(); return; } if (step(d)) e.preventDefault();
    });
    // moved by something else (the scroll bar, a link, a long run up from the form): the stage follows; left half-way by a hand, it goes on to the nearer end
    var oy = scrollY, way = 1, rest = 0;
    function settle() { clearTimeout(rest); rest = setTimeout(function () { var y = scrollY, t = top(), end = t + tr.offsetHeight; if (raf || slide || finger || performance.now() - hand > 1500 || !word && y < t || y < 2 || y > end - 2 || inside(y, t)) return; step(way); }, 140); }
    addEventListener('scroll', function () { var y = scrollY, t = top(); if (y !== oy) way = y > oy ? 1 : -1; oy = y; if (slide) return; var i = Math.round(cl((y - t) / one(), 0, N - 1)); if (i !== (next >= 0 ? next : b)) { if (inside(y, t)) to(i); else if (!raf) set(i); } settle(); }, { passive: true });
    addEventListener('resize', function () { var t = top(); if (!slide && seen && Math.abs(tr.getBoundingClientRect().top + one() * b) > 3 && b && b < N - 1) put(t + one() * b); f(a, b, u); });
    addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href*="#"]')) stop(); }, true);
    koz([tr], function (e, v) { seen = v; act(shown < 0 ? 0 : shown, v); if (shown < 0) shown = 0; }, '30% 0px');
    R.addEventListener('click', function (e) { var q = e.target.closest('[data-go]'); if (q) go(+q.getAttribute('data-go')); });
    ['pointerover', 'pointerdown', 'focusin'].forEach(function (n) { R.addEventListener(n, function (e) { var q = e.target.closest && e.target.closest('[data-go]'); if (q) ready(+q.getAttribute('data-go')); }, { passive: true }); });   // the drawing is cut while the hand is still on its way
    f(0, 0, 1); mark(0); return go;
  }
  function nuqta(X) { return '<nav class="vr-d" aria-label="Xizmatni tanlang">' + X.map(function (x, i) { return '<button type="button" data-go="' + i + '" style="--i:' + i + '"><span>' + esc(x.nom) + '</span></button>'; }).join('') + '</nav>'; }
  // pictures near the middle live, only the middle one plays
  function yaqin(L, i, kor, d) { L.forEach(function (J, k) { var u = Math.abs(k - i); if (window.RonnaChang && J.m) { var h3 = J.m.querySelector('h3'); if (kor && k === i) RonnaChang.yig(h3, 1); else RonnaChang.yash(h3, h3.classList.contains('chg') ? 500 : 0); }   // the name gathers from dust each time
     if (kor && u <= d) J.bor(); else if (!kor || u > d + 1) J.yoq(); if (kor && k === i) { J.play(); if (J.t) J.t.yur(); } else { J.pause(); if (J.t) J.t.tox(); } }); }
  function sahna(R, X, cls) { R.innerHTML = '<div class="vr-tr"><div class="vr-pin ' + (cls || '') + '"></div></div>'; return R.querySelector('.vr-pin'); }
  function qur(R, X, P, o) {   // items with text + picture in a pinned stage
    var L = X.map(function (x, i) { var a = el('vr-i', '<div class="vr-r"></div><div class="vr-m">' + matn(x, i, o && o.max) + '</div>', 'article'); a.setAttribute('data-ton', TON[i % 6]); P.appendChild(a); var J = Jon(a.querySelector('.vr-r'), x, o); J.a = a; J.r = a.querySelector('.vr-r'); J.m = a.querySelector('.vr-m'); J.t = turlar(a, J, x); return J; });
    P.insertAdjacentHTML('beforeend', nuqta(X)); return L;
  }
  function matnlar(L, p) { L.forEach(function (J, i) { var d = i - p, o = cl(1 - Math.abs(d) * 2.6, 0, 1); J.m.style.opacity = o; J.m.style.transform = 'translateY(' + (d * 90).toFixed(1) + 'px)'; J.m.style.visibility = o ? 'visible' : 'hidden'; }); }

  /* the services as signs of dust (owner's pick, 2026-12-24), signs.js: the sign of the service comes first, then the sign of each kind in turn; ?ekran shows the earlier living screens */
  var TM = !/[?&]ekran\b/.test(location.search), SH = null;
  function timsol(R, X, P, L) {
    P.classList.add('vr-tm'); var pz = 0, kz = false, cur = -1, tm = 0, MS = 4300, O = { ai: 'AI', veb: 'Sayt va ilova', erp: 'Yagona tizim', uiux: 'Dizayn', uy: 'Interyer', integratsiya: 'Ulanish', data: 'Raqamlar', himoya: 'Himoya', devops: 'Infratuzilma', yordam: 'Yordam', konsalting: 'Maslahat', mutaxassis: 'Jamoa', marketing: 'Marketing' };
    var NOM = X.map(function (x) { return [O[x.id] || x.nom].concat(x.ich.slice(0, 6).map(function (k) { return k[0] === 'Jarayon boshidan oxirigacha' ? 'AI avtomatlashtirish' : k[0]; })); });
    function och() { if (SH || !window.RonnaTimsol) return; SH = RonnaTimsol(P, X.map(function (x) { return x.id; }), NOM); SH.p(Math.round(pz)); SH.kor(kz); }
    var hf = Promise.race([document.fonts && document.fonts.load ? document.fonts.load('700 120px Manrope', "Ag'") : 0, new Promise(function (r) { setTimeout(r, 2500); })]).catch(function () { }); addEventListener('ronna:timsol', function () { hf.then(och); }); hf.then(och);   // the names are cut from our own letters, so these must be here first
    // the name stands in the dust; under it one plain line tells what it is; the button follows
    var SAY = function (s) { return window.RonnaLang && RonnaLang.say ? RonnaLang.say(s) : s; };
    function yoz(J, n, hozir) { var k = J.x.ich[n - 1], t = k ? SAY(k[1]).split('. ')[0].split(': ').pop().replace(/\.$/, '') + '.' : ''; t = t.charAt(0).toUpperCase() + t.slice(1); if (!hozir) J.tv.classList.remove('kel'); clearTimeout(J.tt); var qoy = function () { J.tv.innerHTML = '<b>' + esc(SAY(NOM[L.indexOf(J)][n])) + '. </b><span class="tm-s">' + esc(t) + '</span>'; J.tv.classList.toggle('kel', !!t); if (t && window.RonnaChang) { RonnaChang.soz(J.tv.lastChild); if (hozir) RonnaChang.yon(J.tv.lastChild); else RonnaChang.yig(J.tv.lastChild, 1); } }; if (hozir) qoy(); else J.tt = setTimeout(qoy, 420); }
    document.addEventListener('ronna:language', function () { L.forEach(function (J) { if (J.tv.firstChild) yoz(J, J.n, true); }); });
    function tur(J, i, n) { J.n = n; J.b.href = kim(J.x, n ? n - 1 : 0); if (SH) SH.tanla(i, n); yoz(J, n); }
    function yur() { clearTimeout(tm); tm = setTimeout(function () { var J = L[cur]; if (!document.hidden && kz && J && !(SH && SH.band())) tur(J, cur, J.n >= J.N ? (J.x.id === 'uy' ? 1 : 0) : J.n + 1); yur(); }, L[cur] && !L[cur].n && X[cur].id !== 'ai' ? 3000 : MS); }   // round and round: a quick change, a short rest
    L.forEach(function (J) { J.n = 0; J.N = Math.min(6, J.x.ich.length); J.b = J.a.querySelector('.vr-b'); J.a.querySelector('.vr-c').remove(); J.tv = el('tm-tv', '', 'p'); J.a.appendChild(J.tv); });
    P.tur = function (n) { if (!L[cur] || !SH) return false; tur(L[cur], cur, n); yur(); };
    P.addEventListener('timsol:bos', function () { if (kz && L[cur] && Math.abs(pz - cur) < .2) L[cur].b.click(); });   // a tap on the sign opens its service, a pull turns it
    return steps(R, X.length, function (a, b, u) {   // d: how far each service stands from the middle; the ones between a and b take no part
      var w = b > a ? 1 : -1; pz = u < 1 ? a + w * u : b; if (SH) SH.way(a, b, u);
      L.forEach(function (J, i) { var d = i === b ? w * (1 - u) : i === a ? -w * u : 9, o = cl(1 - Math.abs(d) * 2.6, 0, 1); J.m.style.opacity = o; J.m.style.transform = 'translateY(' + (d * 90).toFixed(1) + 'px)'; J.m.style.visibility = o ? 'visible' : 'hidden'; d = Math.abs(d); J.a.style.visibility = d < .5 ? 'visible' : 'hidden'; J.tv.style.opacity = d < .5 ? cl(1 - d * 5, 0, 1) : 0; });
    }, function (i, k) { kz = k; if (SH) SH.kor(k); if (i !== cur) { cur = i; L.forEach(function (J, n) { if (n !== i) { if (J.n) { J.n = 0; J.b.href = kim(J.x); } clearTimeout(J.tt); J.tv.classList.remove('kel'); } }); } if (k) { if (X[i].id === 'uy' && !L[i].n) tur(L[i], i, 1); yur(); } else clearTimeout(tm); L.forEach(function (J, n) { var h = J.m.querySelector('h3'); if (!window.RonnaChang) return; if (k && n === i) RonnaChang.yig(h, 1); else RonnaChang.yash(h, h.classList.contains('chg') ? 500 : 0); }); }, function (i) { return !SH || SH.ready(i); });
  }

  var F = {
    varaq: function (R, X) { var E = X.map(function (x, i) { var a = el('vr-i', '<div class="vr-in"><div class="vr-m">' + matn(x, i) + '</div><div class="vr-r"></div></div>', 'article'); a.setAttribute('data-ton', ['tun', 'qum', 'qizil', 'oq', 'kok', 'kul'][i % 6]); R.appendChild(a); return a; }), L = E.map(function (a, i) { var J = Jon(a.querySelector('.vr-r'), X[i]); J.t = turlar(a, J, X[i]); return J; }); oqim(E, L);
      var tk = 0; function ol() { tk = 0; E.forEach(function (a, i) { var n = E[i + 1]; if (!n) return; var t = cl(1 - n.getBoundingClientRect().top / innerHeight, 0, 1); a.firstChild.style.transform = t ? 'scale(' + (1 - t * .07) + ')' : ''; a.style.setProperty('--soya', (t * .55).toFixed(3)); }); } addEventListener('scroll', function () { if (!tk) tk = requestAnimationFrame(ol); }, { passive: true }); return function (i) { scrollTo({ top: R.getBoundingClientRect().top + scrollY + i * innerHeight, behavior: 'smooth' }); }; },
    almash: function (R, X) { var P = sahna(R, X), H = X.map(function (x, i) { var e = el('vr-xona'); e.setAttribute('data-ton', TON[i % 6]); P.appendChild(e); return e; }), L = qur(R, X, P);
      return pin(R, X.length, .95, function (p) { var W = innerWidth, V = innerHeight, tel = W <= 900; L.forEach(function (J, i) { var d = i - p, t, x, y, s, o = 1, r = 0; if (d >= 0) { t = sm(d); s = 1 - t * .74; x = t * W * (tel ? .3 : .27); y = t * V * (tel ? .3 : .36) - Math.sin(t * Math.PI) * V * .14; r = -Math.sin(t * Math.PI) * 9; o = d > 1 ? cl(1 - (d - 1) * 5, 0, 1) : 1; } else { t = sm(-d); s = 1 - t * .4; x = -t * W * .62; y = -t * V * .42; r = -t * 13; o = cl(1 + d * 1.25, 0, 1); } J.r.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + r.toFixed(2) + 'deg) scale(' + s.toFixed(4) + ')'; J.r.style.opacity = o; J.r.style.zIndex = 60 - Math.round(Math.abs(d) * 10); J.r.style.visibility = o ? 'visible' : 'hidden'; }); H.forEach(function (e, i) { e.style.opacity = cl(1.3 - (i - p) * 1.6, 0, 1); }); matnlar(L, p); }, function (i, k) { P.setAttribute('data-ton', TON[i % 6]); yaqin(L, i, k, 1); }); },
    halqa: function (R, X) { var P = sahna(R, X), L = qur(R, X, P), N = X.length;
      return pin(R, N, .6, function (p) { var W = innerWidth, tel = W <= 900, w = L[0].r.offsetWidth || 600, rad = w * (tel ? 1.35 : 1.62); L.forEach(function (J, i) { var a = (i - p) * 2 * Math.PI / N, z = Math.cos(a) * rad - rad, x = Math.sin(a) * rad, f = (Math.cos(a) + 1) / 2; J.r.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,' + z.toFixed(1) + 'px) rotateY(' + (a * 57.3 * .62).toFixed(2) + 'deg)'; J.r.style.zIndex = Math.round(f * 100); J.r.style.setProperty('--soya', (.82 * (1 - Math.pow(f, 1.6))).toFixed(3)); J.r.style.visibility = f < .12 ? 'hidden' : 'visible'; }); matnlar(L, p); }, function (i, k) { yaqin(L, i, k, 2); }); },
    kino: function (R, X) { X = X.map(function (x) { return x.id === 'ai' ? uyda(x) : x; }); var P = sahna(R, X), L = qur(R, X, P, { max: 6, tez: 1 }); L.forEach(function (J, i) { J.a.style.zIndex = i + 1; }); R.querySelector('.vr-d').classList.add('vr-nom'); if (TM) return timsol(R, X, P, L);
      return pin(R, X.length, .5, function (p) { var b = Math.floor(p + 1e-4); p = b + sm((p - b - .3) / .62); L.forEach(function (J, i) { var d = i - p, t = sm(1 - d), a = J.a; a.style.visibility = d >= 1 || d < -1.02 ? 'hidden' : 'visible'; a.style.clipPath = d > 0 ? 'inset(' + ((1 - t) * 100).toFixed(2) + '% ' + ((1 - t) * 9).toFixed(2) + '% 0% ' + ((1 - t) * 9).toFixed(2) + '% round ' + ((1 - t) * 60).toFixed(1) + 'px)' : 'none'; J.r.style.transform = d > 0 ? 'scale(' + (1.16 - t * .16).toFixed(3) + ')' : 'scale(' + (1 - d * .05).toFixed(3) + ')'; J.m.style.transform = 'translateY(' + ((1 - t) * 90).toFixed(1) + 'px)'; }); }, function (i, k) { yaqin(L, i, k, 1); }); },
    devor: function (R, X) { var G = el('vr-g4'); R.appendChild(G); var T = ['ai', 'veb', 'erp', 'uy', 'himoya', 'data', 'devops', 'uiux', 'integratsiya', 'yordam', 'konsalting'], E = T.map(function (id, i) { var x = Y.top(id), a = el('vr-i vr-w' + i, '<div class="vr-r"></div><div class="vr-m"><h3>' + esc(x.nom) + '</h3><p class="vr-g">' + esc(x.gap) + '</p></div>', 'a'); a.href = kim(x); a.setAttribute('data-ton', ['tun', 'qum', 'kok', 'oq', 'tun', 'kul', 'qizil', 'tun', 'qum', 'tun', 'oq', 'qizil'][i]); G.appendChild(a); return a; }), L = E.map(function (a, i) { var x = Y.top(T[i]), J = Jon(a.querySelector('.vr-r'), x, { kichik: i > 0 }); if (!i) { var n = 0; J.t = { yur: function () { if (!n && !RM) n = setInterval(function () { J.kor((J.k + 1) % 4); }, 6500); }, tox: function () { clearInterval(n); n = 0; } }; } return J; }); oqim(E, L); koz(E, function (e, v) { if (v) e.classList.add('keldi'); }, '0px 0px -8% 0px'); return function (i) { E[i].scrollIntoView({ block: 'center' }); }; },
    royxat: function (R, X) { var P = sahna(R, X); P.innerHTML = '<div class="vr-nl">' + X.map(function (x, i) { return '<button type="button" data-go="' + i + '">' + esc(x.nom) + '</button>'; }).join('') + '</div>'; var B = [].slice.call(P.querySelectorAll('.vr-nl button')), L = qur(R, X, P), nl = P.querySelector('.vr-nl');
      return pin(R, X.length, .55, function (p) { var h = B[0].offsetHeight; if (innerWidth > 900) nl.style.transform = 'translateY(' + (-p * h - h / 2).toFixed(1) + 'px)'; else { var i = Math.floor(p), a = B[i], b = B[Math.min(X.length - 1, i + 1)]; nl.style.transform = 'translateX(' + (-(a.offsetLeft + (b.offsetLeft - a.offsetLeft) * (p - i))).toFixed(1) + 'px)'; } B.forEach(function (b, i) { var u = cl(1 - Math.abs(i - p), 0, 1); b.style.setProperty('--u', u.toFixed(3)); }); L.forEach(function (J, i) { var d = i - p, u = cl(1.5 - Math.abs(d) * 2.4, 0, 1); J.r.style.opacity = u; J.r.style.visibility = u ? 'visible' : 'hidden'; J.r.style.transform = 'translateY(' + (d * 22).toFixed(2) + '%) scale(' + (1 - Math.abs(d) * .12).toFixed(3) + ')'; J.r.style.zIndex = Math.round(50 - Math.abs(d) * 10); }); matnlar(L, p); }, function (i, k) { yaqin(L, i, k, 1); }); },
    lenta: function (R, X) { var P = sahna(R, X), T = el('vr-yol'); P.appendChild(T); var L = qur(R, X, T); P.appendChild(T.querySelector('.vr-d'));
      return pin(R, X.length, .8, function (p) { var i = Math.floor(p), a = L[i].a, b = L[Math.min(X.length - 1, i + 1)].a, m = function (e) { return e.offsetLeft + e.offsetWidth / 2; }, x = m(a) + (m(b) - m(a)) * (p - i); T.style.transform = 'translateX(' + (innerWidth / 2 - x).toFixed(1) + 'px)'; L.forEach(function (J, k) { var d = k - p; J.r.style.setProperty('--sur', cl(d * 7, -14, 14).toFixed(2) + '%'); J.a.style.setProperty('--u', cl(1 - Math.abs(d), 0, 1).toFixed(3)); }); }, function (i, k) { yaqin(L, i, k, 1); }); },
    rang: function (R, X) { var G = el('vr-gr'); R.appendChild(G); var TN = ['kok2', 'qum', 'tun', 'oq', 'kul', 'qizil', 'tun', 'qum', 'qizil', 'kok', 'oq', 'kul'], E = X.map(function (x, i) { var a = el('vr-i', '<div class="vr-m">' + matn(x, i, 4) + '</div><div class="vr-r"></div>', 'article'); a.setAttribute('data-ton', TN[i]); G.appendChild(a); return a; }), L = E.map(function (a, i) { var J = Jon(a.querySelector('.vr-r'), X[i]); J.t = turlar(a, J, X[i]); return J; }); oqim(E, L); koz(E, function (e, v) { if (v) e.classList.add('keldi'); }, '0px 0px -10% 0px'); return function (i) { E[i].scrollIntoView({ block: 'center' }); }; },
    qatlam: function (R, X) { var P = sahna(R, X), L = qur(R, X, P);
      return pin(R, X.length, .62, function (p) { var tel = innerWidth <= 900; var h = L[0].r.offsetHeight; L.forEach(function (J, i) { var d = i - p, u = sm(1 - Math.abs(d) * 1.15), v = 1 - u, o = d < 0 ? cl(1 + d * 1.1, 0, 1) : cl(1.3 - d * .17, 0, 1), y = d >= 0 ? v * (h * (tel ? .5 : .56) + Math.min(d, 7) * (tel ? 10 : 17)) : d * h * .5; J.r.style.transform = 'perspective(1900px) translateY(' + y.toFixed(1) + 'px) rotateX(' + (v * (d >= 0 ? 64 : 24)).toFixed(2) + 'deg) rotateZ(' + (v * (d >= 0 ? -36 : 6)).toFixed(2) + 'deg) scale(' + (1 - v * .42).toFixed(3) + ')'; J.r.style.opacity = o; J.r.style.zIndex = Math.round(60 - d * 4 + (Math.abs(d) < .5 ? 60 : 0)); J.r.style.visibility = o > .02 ? 'visible' : 'hidden'; J.r.style.setProperty('--soya', (v * .25).toFixed(3)); }); matnlar(L, p); }, function (i, k) { yaqin(L, i, k, 2); }); },
    ekran: function (R, X) { var P = sahna(R, X); P.insertAdjacentHTML('beforeend', '<div class="vr-nur"></div><div class="vr-mon"><div class="vr-ich"></div><i></i></div>'); var L = qur(R, X, P), ich = P.querySelector('.vr-ich'), nur = P.querySelector('.vr-nur'); L.forEach(function (J, i) { J.r.setAttribute('data-ton', TON[i % 6]); ich.appendChild(J.r); });
      return pin(R, X.length, .75, function (p) { L.forEach(function (J, i) { var d = i - p, t = d > 0 ? sm(d) : -sm(-d); J.r.style.transform = 'translateY(' + (t * 100).toFixed(2) + '%)'; J.r.style.visibility = Math.abs(d) < 1 ? 'visible' : 'hidden'; }); matnlar(L, p); nur.style.transform = 'translateX(' + (Math.sin(p * 1.3) * 16).toFixed(1) + '%)'; }, function (i, k) { P.setAttribute('data-i', i); yaqin(L, i, k, 1); }); },
    ustun: function (R, X) { var P = sahna(R, X), L = qur(R, X, P), go; L.forEach(function (J, i) { J.a.insertAdjacentHTML('afterbegin', '<button type="button" class="vr-us" data-go="' + i + '"><b>' + String(i + 1).padStart(2, '0') + '</b><span>' + esc(X[i].nom) + '</span></button>'); });
      return pin(R, X.length, .55, function () { }, function (i, k) { L.forEach(function (J, n) { J.a.classList.toggle('on', n === i); J.m.toggleAttribute('inert', n !== i); }); yaqin(L, i, k, 0); }); },
    chuqur: function (R, X) { var P = sahna(R, X), L = qur(R, X, P);
      return pin(R, X.length, .95, function (p) { var tel = innerWidth <= 900; L.forEach(function (J, i) { var d = i - p, s, o, x, yon = i % 2 ? -1 : 1; if (d >= 0) { s = 1 / (1 + d * 1.9); o = cl(1.25 - d * .42, 0, 1); x = yon * (tel ? 0 : d * -9); } else { s = 1 - d * 1.5; o = cl(1 + d * 1.7, 0, 1); x = yon * -d * 46; } J.r.style.transform = 'translate(' + x.toFixed(2) + '%,' + (d > 0 ? d * -13 : -d * 8).toFixed(2) + '%) scale(' + s.toFixed(4) + ')'; J.r.style.opacity = o; J.r.style.visibility = o > .01 ? 'visible' : 'hidden'; J.r.style.zIndex = Math.round(60 - d * 5); J.r.style.setProperty('--soya', cl(d * .42, 0, .8).toFixed(3)); }); matnlar(L, p); }, function (i, k) { yaqin(L, i, k, 1); }); }
  };
  Y.variant = function (sec, n) {
    var v = Y.V[n - 1]; if (!v) return; var R = el('vr vr-' + (RM ? 'rang' : v[0])), X = Y.X.slice(); sec.hidden = true; sec.style.display = 'none'; sec.removeAttribute('id');
    var W = el('vr-sec', '<header class="vr-h"><h2>Xizmatlar</h2><p>Birini tanlang, ichida qanday ishlashini ko\'ring.</p></header>', 'section'); W.id = 'xizmatlar'; W.setAttribute('aria-label', 'Xizmatlar'); W.appendChild(R); sec.parentNode.insertBefore(W, sec.nextSibling);
    if (v[0] === 'kino' && !Y.tartib) X.sort(function (a, b) { return (b.id === 'ai') - (a.id === 'ai'); });   // AI comes first there: keep the same order for W.go
    var go = F[RM ? 'rang' : v[0]](R, X); W.go = function (id) { var i = X.map(function (x) { return x.id; }).indexOf(id); if (i >= 0 && go) go(i, true); };
    [].forEach.call(W.querySelectorAll('h3'), function (h) { if (h.textContent.split(/[\s-]/).some(function (w) { return w.length > 13; })) h.classList.add('uzun'); });   // one long word must not reach the screen beside it
    // the bar to compare: only on variants
    if (Y.vn) return W;
    var L = function (k) { return '?v=' + k + '#xizmatlar'; }, b = el('vr-bar', '<a href="' + L(n === 1 ? 12 : n - 1) + '" aria-label="Oldingi variant">←</a><b>' + n + '. ' + v[1] + '</b><a href="' + L(n === 12 ? 1 : n + 1) + '" aria-label="Keyingi variant">→</a><a class="vr-hm" href="' + (/\/ronna-web\//.test(location.pathname) ? '../variantlar/' : '/variantlar-xizmat/') + '">Hammasi</a>', 'nav'); b.setAttribute('aria-label', 'Variantlar'); document.body.appendChild(b); return W;
  };
})();
