/* Ronna block: pages/service-page (2026-12-24): the page of one service, /services/<slug>/. One screen: name, one sentence, what is inside on the left, the living picture on the right. Then the form and the next service.
   RonnaYangi.sahifa('devops', { ildiz: '../../' })      address #3 = third item */
(function () {
  'use strict';
  var Y = window.RonnaYangi, T = window.RonnaTur, map = function (a, f) { return a.map(f).join(''); };
  var LOGO = '<svg viewBox="0 0 480 120" aria-hidden="true"><rect width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>';
  Y.sahifa = function (id, o) {
    var x = Y.top(id), I = o.ildiz, n = Y.X[(Y.X.indexOf(x) + 1) % Y.X.length], uy = I, cur = -1; try { var esk = sessionStorage.getItem('ronna-uy'); if (/^\/[^\/]/.test(esk || '')) uy = esk; } catch (e) {} Y.ildiz = I + 'services/';
    var tl = function (k) { return '<a href="' + Y.manzil(k.id) + '"' + (k === x ? ' aria-current="page"' : '') + '>' + k.nom + '</a>'; }, el = document.createElement('div'); el.className = 'tu yx'; el.setAttribute('data-fon', document.documentElement.getAttribute('data-theme') === 'dark' ? 'tun' : 'oq');
    el.innerHTML = "<a class=\"tu-o\" href=\"#ariza\">Перейти к заявке</a><header class=\"tu-top\"><a class=\"tu-lg\" href=\"" + uy + "\" aria-label=\"Главная страница Ronna\">" + LOGO + "</a><nav aria-label=\"Главное меню\"><details><summary>Услуги</summary><div class=\"tu-dd\">" + map(Y.X, tl) + '</div></details><a class="tu-al" href="' + Y.kompaniyaYol() + "\">Компания</a><a class=\"tu-al\" href=\"" + Y.aloqaYol() + "\">Контакты</a></nav><a class=\"tu-b tu-cta\" href=\"#ariza\">Начать проект " + Y.ok + '</a></header>' +
      '<main><div class="yx-tr"><section class="yx-h"><div class="yx-m"><p class="yx-y"><a href="' + uy + '#x-' + id + "\">Услуги</a><span>" + Y.yon[x.y] + '</span></p><h1>' + x.nom + '</h1><p class="yx-g">' + x.gap + "</p><div class=\"yx-r\" role=\"group\" aria-label=\"Виды\">" + map(x.ich, function (k, i) { return (k[3] ? '<p class="yx-gr">' + k[3] + '</p>' : '') + '<button type="button" data-k="' + i + '" aria-pressed="false">' + k[0] + '</button>'; }) + "<p class=\"yx-bq\">и другое</p></div></div>" +
      '<div class="yx-s"><div class="yx-b" aria-hidden="true"><i class="qs-h"></i></div><div class="yx-t" aria-live="polite"></div></div></section></div>' +
      '<section class="tu-ar" id="ariza" aria-labelledby="tu-ah"></section><section class="tu-key"><a href="' + Y.manzil(n.id) + "\"><small>Следующая услуга</small><b>" + n.nom + '</b><span>' + n.gap + '</span></a></section></main>' +
      '<footer class="oy">' + Y.oyoqHtml({ uy: uy, aloqa: '#ariza', tug: 'tu-b', logo: LOGO }) + '</footer>';
    document.body.appendChild(el); RonnaChang.oqim(el.querySelector('.yx-h')); RonnaChang.oqim(el.querySelector('.oy-t')); document.title = 'Ronna';
    var B = [].slice.call(el.querySelectorAll('.yx-r button')), S = el.querySelector('.yx-b'), M = el.querySelector('.yx-t'), D = el.querySelector('details'), W = Y.tavsif[id], SB = null, sk = id === 'ai' ? 'aiToliq' : id;
    T.ariza.mount(el.querySelector('#ariza'), x.ich.map(function (k) { return k[0]; }), { xizmat: x.slug || x.id });
    // the sign of the chosen kind in dust, its name under it (signs.js); the words below say what it does and what it gives
    function och() { if (SB || !window.RonnaTimsol) return; var rk = S.querySelector('.qs-h'); if (rk) { rk.style.opacity = 0; setTimeout(function () { rk.remove(); }, 420); } SB = RonnaTimsol(S, [sk], [[id === 'uy' ? x.ich[0][0] : x.nom].concat(x.ich.map(function (k) { return k[0]; }))], function (w, h) { var k = Math.min(h / 3.72, w / 4.1); return [0, -.13 * k, k]; }); SB.tanla(0, cur + 1); new IntersectionObserver(function (e) { SB.kor(e[0].isIntersecting); }).observe(S); }
    var hf = Promise.race([document.fonts && document.fonts.load ? document.fonts.load('700 120px Manrope', "AgЖж'") : 0, new Promise(function (r) { setTimeout(r, 2500); })]).catch(function () { }); addEventListener('ronna:timsol', function () { hf.then(och); }); hf.then(och);
    var li = function (a) { return '<ul>' + map(a, function (t, i) { return '<li style="--i:' + i + '">' + t + '</li>'; }) + '</ul>'; };
    var BQ = ["и другое"];   // the lists name the main things only (owner, 2026-12-27)
    var tb = 0; M.addEventListener('click', function (e) { var b = e.target.closest('[data-j]'); if (!b || b.tagName !== 'BUTTON') return; tb = +b.dataset.j; M.querySelector('.yx-u').dataset.j = tb; [].forEach.call(b.parentNode.children, function (q, j) { q.setAttribute('aria-pressed', j === tb); }); });
    function tanla(i, boshi) {
      if (i === cur) return; cur = i; var k = x.ich[i], C = window.RonnaChang; B.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); }); if (SB) SB.tanla(0, i + 1);
      // three lists side by side; on a phone one at a time, the three names above switch them and the choice stays while scrolling
      M.innerHTML = '<h2 class="yx-n">' + k[0] + '</h2><p class="yx-p">' + k[1] + "</p><div class=\"yx-tb\" role=\"group\" aria-label=\"Описание\">" + map(["Что делает", "Применение", "Что это даёт"], function (t, j) { return '<button type="button" data-j="' + j + '" aria-pressed="' + (j === tb) + '">' + t + '</button>'; }) + '</div><div class="yx-u" data-j="' + tb + "\"><div><h3>Что делает</h3>" + li(W[i].q.concat(BQ)) + "</div><div class=\"qay\"><h3>Где применяется</h3>" + li(W[i].w.map(function (w) { return '<b>' + w[0] + '</b> ' + w[1]; }).concat(BQ)) + "</div><div class=\"ber\"><h3>Что это даёт</h3>" + li(W[i].b) + '</div></div>';
      if (C) { var n = C.soz(M.querySelector('.yx-p')); [].forEach.call(M.querySelectorAll('li'), function (e) { n = C.soz(e, n); }); C.yig(M.querySelector('.yx-p'), 1); }
      var r = B[i].parentNode, xul = boshi || RM ? 'auto' : 'smooth'; if (r.scrollWidth > r.clientWidth + 1) r.scrollTo({ left: B[i].offsetLeft - (r.clientWidth - B[i].offsetWidth) / 2, behavior: xul }); else if (r.scrollHeight > r.clientHeight + 1) r.scrollTo({ top: B[i].offsetTop - (r.clientHeight - B[i].offsetHeight) / 2, behavior: xul });
    }
    /* the scroll goes through the kinds, one after another, while the screen stands; then the form comes (owner, 2026-12-25). A press on a name goes to its place. When the scroll rests between two, it goes on to the next one */
    var TR = el.querySelector('.yx-tr'), H = el.querySelector('.yx-h'), N = B.length, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, tin = 0, mz = 0, bar = false, oy = 0, yo = 1; TR.style.setProperty('--n', N - 1);
    function yol() { return TR.offsetHeight - H.offsetHeight; }
    function joy() { var y = yol(); return y > 0 ? Math.max(0, Math.min(1, (scrollY - TR.offsetTop) / y)) * (N - 1) : cur; }
    function bor(i, xul) { scrollTo({ top: TR.offsetTop + Math.round(yol() * i / Math.max(1, N - 1)), behavior: xul }); }
    function yozM() { clearTimeout(mz); mz = 0; try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) { } }
    function och1(i) { tanla(i); bor(i, 'instant'); T.ariza.tanla(x.ich[i][0]); yozM(); }
    function tinch() { clearTimeout(tin); tin = setTimeout(function () { if (RM || bar || scrollY > TR.offsetTop + yol()) return; var p = joy(), b = Math.floor(p), k = p - b; if (k > .03 && k < .97) bor(b + ((yo > 0 ? k > .2 : k > .8) ? 1 : 0), 'smooth'); }, 170); }
    addEventListener('scroll', function () { var y = scrollY, i = Math.round(joy()); if (y !== oy) yo = y > oy ? 1 : -1; oy = y; if (i !== cur) { tanla(i); clearTimeout(mz); mz = setTimeout(yozM, 260); } tinch(); }, { passive: true });
    addEventListener('touchstart', function () { bar = true; }, { passive: true }); ['touchend', 'touchcancel'].forEach(function (n) { addEventListener(n, function (e) { bar = e.touches.length > 0; tinch(); }, { passive: true }); });
    B.forEach(function (b, i) { b.addEventListener('click', function () { och1(i); }); });
    el.addEventListener('click', function (e) { if (e.target.closest('a[href="#ariza"]')) T.ariza.tanla(x.ich[cur][0]); });   // the form knows which kind was open
    document.addEventListener('click', function (e) { if (D.open && !D.contains(e.target)) D.open = false; }); addEventListener('keydown', function (e) { if (e.key === 'Escape' && D.open) { D.open = false; D.firstChild.focus(); } });
    function manz() { var h = +location.hash.slice(1); return h >= 1 && h <= N ? h - 1 : -1; } var h = manz(); tanla(Math.max(0, h), true); if (h > 0) och1(h); addEventListener('hashchange', function () { var h = manz(); if (h >= 0 && h !== cur) och1(h); });
    if (location.hash === '#ariza') el.querySelector('#ariza').scrollIntoView();
  };
})();
