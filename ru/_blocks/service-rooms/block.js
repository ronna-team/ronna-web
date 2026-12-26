/* Ronna block: service-rooms (owner, 2026-12-23; only for Iplar Ronna): thirteen services, each with its own working screen and service kinds,
   and the owner's four products as landing pages of their own. Texts come from ../catalog; screens from ../ekran.
   RonnaXona.list() -> list for the deck / almashuv blocks (opts.list). RonnaXona.portfolio(after) -> section placed after that element. */
(function () {
  'use strict';
  var X = [   // [catalog group, screen, kinds shown (catalog item ids)]
    ['mobil', 'mobil', ['mobile', 'bankapp', 'delivery', 'miniapp', 'booking', 'telemed']],
    ['veb', 'veb', ['site', 'shop', 'market', 'web', 'b2b', 'edu']],
    ['tizim', 'tizim', ['crm', 'erp', 'hr', 'logis', 'factory', 'clinic']],
    ['avto', 'avto', ['workflow', 'edo', 'contracts', 'integr', 'paygate', 'control']],
    ['ai', 'x-agent', ['agent', 'jarayon', 'koz', 'kod', 'energiya', 'dala']],
    ['malumot', 'malumot', ['bi', 'mktstat', 'dwh']],
    ['backend', 'backend', ['api', 'eski', 'baza', 'yuklama', 'mcp']],
    ['infra', 'infra', ['cloud', 'devops', 'watch', 'network']],
    ['xavfsizlik', 'x-hujum', ['antifraud', 'hujum', 'kirish', 'tekshiruv']],
    ['dizayn', 'dizayn', ['uiux', 'arvr']],
    ['audit', 'sifat', ['sysaudit', 'audit', 'bizan', 'itplan']],
    ['startap', 'startap', ['mvp', 'uiux', 'team', 'custom']]
  ];
  // services that have an inner page of their own (../ichki): kinds are topics of that page
  var ICH = {   // the ten lists below come from ../ichki/block2.js
    mobil: { tur: {"bank":"Mobil banking","bron":"Бронирование","mini":"Telegram Mini App","telemed":"Telemeditsina","kuryer":"Доставка","yol":"Haydovchi ilovasi"} },
    veb: { tur: {"sayt":"Kompaniya saytlari","dokon":"Онлайн-магазин","market":"Маркетплейс","b2b":"Ulgurji savdo","hotel":"Mehmonxona","uy":"Ko'chmas mulk","oquv":"O'quv platformasi"} },
    tizim: { tur: {"erp":"ERP","ombor":"Склад","hr":"Кадры","crm":"CRM","kredit":"Kredit arizalari","aloqa":"Qo'ng'iroq markazi"} },
    avto: { tur: {"buyurtma":"Buyurtma jarayoni","ichki":"Ichki arizalar","edo":"Электронные документы","shart":"Shartnomalar","tolov":"To'lovlarni solishtirish","kredit":"Kredit to'lovlari","kampaniya":"Mijozlarga xabar"} },
    malumot: { tur: {"bi":"Hisobotlar","sabab":"Sabab va bashorat","xarita":"Карта филиалов","reklama":"Анализ рекламы","ombor":"Хранилище данных"} },
    backend: { title: 'Tizimlar integratsiyasi', qisqa: "Интеграция", lead: "Sayt, kassa, 1C, bank va ombor bir-biri bilan o'zi ma'lumot almashadi. Bir ma'lumot ikki marta kiritilmaydi.", tur: {"api":"Dasturlarni ulash","mcp":"AI uchun ulanish","yuklama":"Katta yuklama","baza":"Ma'lumotlar bazasi","eski":"Обновление систем"} },
    infra: { tur: {"kuzatuv":"Наблюдение","reliz":"Uzluksiz yangilash","bulut":"Bulut xarajati","tarmoq":"Сеть"} },
    dizayn: { tur: {"ekran":"Ilova va sayt dizayni","sinov":"Foydalanuvchi sinovi","tizim":"Дизайн-система","fazo":"3D va AR"} },
    audit: { tur: {"tizim":"Аудит систем","kod":"Kod auditi","jarayon":"Biznes-tahlil","reja":"IT strategiya"} },
    startap: { tur: {"mvp":"Birinchi versiya","osish":"O'sishni o'lchash","jamoa":"Ajratilgan jamoa"} },
    ai: { title: "Sun'iy intellekt va avtomatlashtirish", lead: "Tashkilotning ichki ishlarini bajaradigan, tizimlarni boshqaradigan va kamera, ovoz, hujjatlarni tahlil qiladigan AI yechimlar.", tur: { agent: 'AI agentlar', jarayon: 'Ichki jarayonlar', koz: 'Video nazorat', kod: 'Dasturlashni avtomatlashtirish', energiya: 'Shahar va energiya', dala: "Сельское хозяйство" } },
    xavfsizlik: { title: 'Axborot xavfsizligi va antifraud', lead: "Tizim, ma'lumot va to'lovlarni himoya qilamiz: hujum va firibgarlik zarar yetkazishidan oldin to'xtatiladi.", tur: { antifraud: "Антифрод", hujum: "Защита от атак", kirish: "Контроль доступа", tekshiruv: "Проверка безопасности" } }
  };
  function och(x, id) { var two = /iplar-ronna-2\//.test(location.pathname), live = /iplar-ronna/.test(location.pathname); location.href = (live ? '../ichki/' : '/ichki/') + '?x=' + x + (two ? '&u=2' : '') + (id ? '#' + id : ''); }
  // the ten service types (owner, 2026-12-24): every sheet shows a small living copy of its page /tur/<id>/ (../service-types/home-scene.js); a click anywhere on it opens that page
  var TUR = window.RonnaTur && RonnaTur.royxat, EK = window.RonnaEkran;
  if (TUR && EK) { var em = EK.mount, ei = EK.id; EK.id = function (k) { return /^tur-/.test(k) ? k : ei(k); }; EK.mount = function (L, o) { return typeof o.scene === 'string' && /^tur-/.test(o.scene) ? RonnaTur.uyga(L, o.scene.slice(4)) : em(L, o); }; }
  addEventListener('click', function (e) {
    var t = e.target; if (!TUR || !t.closest || e.button) return; var b = t.closest('[data-enter^="tur-"]'), h = t.closest('.tu-uy'); if (!b && (!h || t.closest('a'))) return;
    var id = b ? b.getAttribute('data-enter').slice(4) : h.getAttribute('data-tur'); e.preventDefault(); e.stopImmediatePropagation();
    RonnaTur.och(id, b && b.getAttribute('data-item') || '', h || document.querySelector('#xizmatlar .tu-uy[data-tur="' + id + '"]'));
  }, true);
  // "Batafsil", a kind or the screen itself opens the inner page
  addEventListener('click', function (e) {
    var t = e.target; if (!t.closest || e.button) return; var b = t.closest('[data-enter]');
    if (b) { var x = b.getAttribute('data-enter'); if (!ICH[x]) return; e.preventDefault(); e.stopImmediatePropagation(); var i = b.getAttribute('data-item'); och(x, ICH[x].tur[i] ? i : ''); return; }
    if (t.closest('a,button') || !t.closest('.ek')) return; var a = t.closest('.alm-x'), g;
    if (a) g = X[[].indexOf.call(a.parentNode.children, a)][0];
    else for (var n = t.closest('.ek'); n && !n.classList.contains('rb-deck'); n = n.parentElement) { var q = n.querySelector('[data-enter]'); if (q) { g = q.getAttribute('data-enter'); break; } }
    if (ICH[g]) { e.stopImmediatePropagation(); och(g); }
  }, true);
  // product: tone, one headline, and which feature is marked at which part of the screen's story
  var P = {
    'p-oquv': { ek: 'h-oquv', nom: "Ta'lim CRM", tone: 'kul', h: "O'quv markazlari va onlayn ta'lim uchun CRM", at: [[0, 'Murojaatlar', "Sayt, Telegram va qo'ng'iroqdan kelgan har bir o'quvchi bitta ro'yxatda turadi."], [.17, "Sinov darsi va to'lov", "Kim sinov darsiga yozilgani va kim to'lagani ko'rinadi."], [.34, 'Guruh va jadval', "O'quvchi guruhga qo'shiladi, dars jadvali o'zi tuziladi."], [.56, 'Jonli darslar', "Dars xonada va onlayn birga o'tadi, davomat o'zi yoziladi."]] },
    'p-kredit': { ek: 'h-kredit', tone: 'qizil', h: "Kredit to'lovlari o'z vaqtida, avtomatik", at: [[0, "Наблюдение", "Muddati kelgan kreditlar bo'yicha kartadagi mablag' o'zi tekshiriladi."], [.31, "Mablag' tushdi", "Kartaga pul tushishi bilan tizim buni ko'radi."], [.42, 'Avtomatik yechish', "Faqat qarz miqdori yechiladi, qolgani mijozda qoladi."], [.55, 'Bank nazorati', "Har bir amal tarixi saqlanadi, bank xodimi hammasini ko'radi."]] },
    'p-antifraud': { ek: 'h-qalqon', nom: 'Qalqon', tone: 'tun', h: "Firibgarni pul ketmasidan oldin to'xtatadi", at: [[0, 'Jonli tekshiruv', "Har bir to'lov o'tayotgan paytda tekshiriladi."], [.22, "Bog'lanishlar", "Bir-biriga ulangan shubhali karta va hisoblar topiladi."], [.36, 'Sababi aniq', "To'lov nega to'xtagani oddiy tilda yoziladi."], [.6, 'Mijoz javobi', "Mijoz rad etsa, to'lov bekor bo'ladi va pul joyida qoladi."]] },
    'p-hr': { ek: 'h-jamoa', nom: "Команда", tone: 'qum', h: 'Kadrlar ishi boshidan oxirigacha bir joyda', at: [[0, 'Nomzod', "Arizalar yig'iladi, talabga moslari yuqorida turadi."], [.25, 'Suhbat', "Bo'sh vaqt topiladi va taklif yuboriladi."], [.49, 'Shartnoma', "Hujjat tayyorlanadi, xodim telefonida imzolaydi."], [.735, 'Ish haqi', "Oylik, mukofot va soliq hisoblanadi."]] }
  };
  function list() {
    if (TUR) return RonnaTur.royxat();
    var C = window.RonnaCatalog, by = {}; C.groups.forEach(function (g) { by[g.id] = g; });
    return X.map(function (x) { var g = by[x[0]], c = ICH[x[0]], o = Object.assign({}, g, { ekran: x[1], eg: '' }); if (c) { if (c.title) { o.title = c.title; o.lead = c.lead; if (c.qisqa) { o.short = c.qisqa; o.en = c.qisqa; } } o.tur = (c.title ? x[2] : Object.keys(c.tur)).map(function (id) { return [id, c.tur[id]]; }); return o; } o.tur = x[2].map(function (id) { var it = g.items.filter(function (i) { return i.id === id; })[0]; return it && [id, it.title]; }).filter(Boolean); return o; });
  }
  function menyu() {
    var nv = document.getElementById('nav'), l = nv && nv.querySelector('.rn-nav__links'); if (!l) return; var i = /iplar-ronna/.test(location.pathname) ? '../ichki/' : '/ichki/', u = /iplar-ronna-2\//.test(location.pathname) ? '&u=2' : '';
    var h = [['#xizmatlar', "Услуги"], ['#portfolio', "Портфолио"], [i + '?x=sohalar' + u, 'Sohalar'], ['#aloqa', "Контакты"]].map(function (a) { return '<a href="' + a[0] + '">' + a[1] + '</a>'; }).join(''); l.innerHTML = h;
    var b = document.createElement('button'), d = document.createElement('div'); b.type = 'button'; b.className = 'xo-mb'; b.textContent = "Меню"; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'xo-mn'); d.id = 'xo-mn'; d.hidden = true; d.innerHTML = h; (nv.querySelector('.ntools') || nv).appendChild(b); nv.appendChild(d);
    function yop(v) { d.hidden = !v; b.setAttribute('aria-expanded', v); } b.addEventListener('click', function () { yop(d.hidden); }); d.addEventListener('click', function () { yop(false); }); addEventListener('keydown', function (e) { if (e.key === 'Escape') yop(false); });
  }
  // the order form as a clear white sheet: services are tiles with a drawing, the constellation of the R stands in its corner
  var AI = ['M7 2h10v20H7zM11 18.500h2', 'M3 4h18v14H3zM3 8.500h18M9 22h6', 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5', 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z', 'M12 3l2 6.500 6.500 2.500-6.500 2.500L12 21l-2-6.500L3.500 12 10 9.500z', 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5M8 11l2.500 2.500L14.500 9', 'M3 4h18v12H11l-5 5v-5H3zM8 10h8'];
  function ariza(n) {
    var s = document.querySelector('#aloqa.yz-f'); if (!s) { if (n < 40) setTimeout(function () { ariza(n + 1); }, 100); return; } if (s.classList.contains('xo-f')) return; s.classList.add('xo-f');
    var f = s.querySelector('.rb-form'), h = f.querySelector('.rb-form__h'), st = s.querySelector('.yz-st'), tg = f.querySelector('.rb-tags').closest('.rn-field'); if (st) { h.appendChild(st); } h.insertAdjacentHTML('beforeend', '');
    if (TUR) {   // the same ten types as above; the form reads the pressed tile, so new tiles need only their own press
      var bx = f.querySelector('.rb-tags'); bx.innerHTML = RonnaTur.royxat().map(function (g) { return '<button type="button" class="rn-tag" data-tag="' + g.id + '" aria-pressed="false">' + g.short + '</button>'; }).join('') + "<button type=\"button\" class=\"rn-tag\" data-tag=\"\" aria-pressed=\"true\">Нужна консультация</button>";
      bx.addEventListener('click', function (e) { var b = e.target.closest('.rn-tag'); if (b) [].forEach.call(bx.children, function (x) { x.setAttribute('aria-pressed', x === b); }); });
      AI = [AI[2], AI[3], AI[1], AI[0], 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3', AI[4], 'M9 15l6-6M10 6l2-2a4 4 0 0 1 6 6l-2 2M14 18l-2 2a4 4 0 0 1-6-6l2-2', 'M3 6h12v12H3zM15 11l6-4v10l-6-4', 'M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5zM8.500 12l2.500 2.500 4.500-5', 'M4 20V10M10 20V4M16 20v-7M21 20H3', 'M3 4h18v12H11l-5 5v-5H3zM8 10h8'];
      var fn = document.querySelector('.rb-foot__nav'), i2 = /iplar-ronna/.test(location.pathname) ? '../ichki/' : '/ichki/', u2 = /iplar-ronna-2\//.test(location.pathname) ? '&u=2' : '';
      if (fn) fn.innerHTML = RonnaTur.royxat().map(function (g) { return '<a href="' + RonnaTur.manzil(g.id.slice(4)) + '">' + g.short + '</a>'; }).join('') + '<a href="' + i2 + '?x=sohalar' + u2 + "\">Sohalar</a><a href=\"#portfolio\">Портфолио</a><a href=\"#aloqa\">Контакты</a>";
    }
    h.after(tg); tg.querySelector('.rn-label').textContent = "Что вам нужно?";
    [].forEach.call(tg.querySelectorAll('.rn-tag'), function (b, i) { b.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="100" d="' + (AI[i] || AI[6]) + '"/></svg>'); });
  }
  // PORTFOLIO (owner, 2026-12-23): no finished works yet, only its place is kept. When works are ready put their ids here, e.g. ['p-hr'], and the full section comes back
  // (their screens h-* need ekran/block2, 3, 10, 11 .js and .css in the page again; taken out on 2026-12-24, nothing else uses them)
  var ISHLAR = [];
  // back from /tur/<id>/ (address #t-<id>): straight to the sheet of that type, without the long way down
  function qayt(n) {
    var m = /^#t-(\w+)$/.exec(location.hash), i = m ? RonnaTur.tartib.indexOf(m[1]) : -1; if (i < 0) return; var b = document.querySelector('#xizmatlar [data-go="' + i + '"]');
    if (!b) { if (n < 40) setTimeout(function () { qayt(n + 1); }, 100); return; } var o = window.scrollTo; window.scrollTo = function (x, y) { o.call(window, { top: x && x.top != null ? x.top : y, behavior: 'instant' }); }; try { b.click(); } finally { window.scrollTo = o; }
  }
  function joyi(after) {
    if (TUR) { var u = /iplar-ronna-2\//.test(location.pathname) ? '&u=2' : '', i = /iplar-ronna/.test(location.pathname) ? '../ichki/' : '/ichki/', y = document.createElement('p'); y.className = 'xo-yana'; y.innerHTML = '<span>Yana yordam beramiz:</span><a href="' + i + '?x=audit' + u + '">Audit va biznes-tahlil</a><a href="' + i + '?x=startap' + u + '">Startaplar uchun MVP</a>'; after.appendChild(y); var bx = after.querySelector('.rb-morelink'); if (bx) bx.remove(); }
    var s = document.createElement('section'); s.className = 'xo-joy'; s.id = 'portfolio'; s.setAttribute('aria-labelledby', 'xo-h'); s.innerHTML = "<h2 id=\"xo-h\">Портфолио</h2><p><b>Tez orada</b>Tayyor ishlarimiz shu yerda chiqadi.</p>";
    after.parentNode.insertBefore(s, after.nextSibling); menyu(); ariza(0); if (TUR) setTimeout(function () { qayt(0); }, 300); return { el: s, destroy: function () { s.remove(); } };
  }
  function portfolio(after) {
    if (!ISHLAR.length) return joyi(after);
    var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, C = window.RonnaCatalog, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var sec = document.createElement('section'); sec.className = 'xo-port'; sec.id = 'mahsulotlar'; sec.setAttribute('aria-labelledby', 'xo-h');
    var L = C.portfolio.filter(function (p) { return P[p.id] && ISHLAR.indexOf(p.id) > -1; });
    sec.innerHTML = "<header class=\"xo-head\"><h2 id=\"xo-h\">Портфолио</h2><p>O'zimiz ishlab chiqayotgan mahsulotlar. Tashkilotingiz jarayonlariga moslab joriy qilamiz.</p></header>" +
      L.map(function (p) { var d = P[p.id]; return '<article class="xo-p xo-' + d.tone + '"><div class="xo-in"><div class="xo-t"><p class="xo-k"><b>' + esc(d.nom || p.title) + '</b><span>' + (p.status === 'tayyor' ? "Готово" : 'Tez orada') + '</span></p><h3>' + esc(d.h) + '</h3></div>' +
        '<div class="xo-scr"></div><div class="xo-r"><ol>' + d.at.map(function (a) { return '<li><b>' + esc(a[1]) + '</b><span>' + esc(a[2]) + '</span></li>'; }).join('') + '</ol><a class="xo-b" href="#aloqa" data-xizmat="' + esc(p.tag) + '" data-note="' + esc('Mahsulot: ' + (d.nom || p.title)) + '">Taklif so\'rash</a></div></div></article>'; }).join('');
    after.parentNode.insertBefore(sec, after.nextSibling);
    menyu(); ariza(0);
    var A = [].slice.call(sec.querySelectorAll('.xo-p')), M = [], cur = -1, tk = 0, dead = false;
    function mark(i, f) { var d = P[L[i].id].at, k = 0; d.forEach(function (a, n) { if (f >= a[0]) k = n; }); var a = A[i]; if (a._k === k) return; a._k = k; [].forEach.call(a.querySelectorAll('.xo-r li'), function (e, n) { e.classList.toggle('on', n === k); }); }
    function need(i) { if (!A[i] || M[i]) return; M[i] = RonnaEkran.mount(A[i].querySelector('.xo-scr'), { scene: RonnaEkran.id(P[L[i].id].ek), still: RM, onTime: function (f) { mark(i, f); } }); mark(i, 0); }
    function read() { tk = 0; if (dead) return; var H = innerHeight, r = sec.getBoundingClientRect(), n = -1; if (r.top < H * 2 && r.bottom > -H) { A.forEach(function (a, i) { var b = a.getBoundingClientRect(); if (b.top < H * .6 && b.bottom > H * .3) n = i; if (b.top < H * 1.8 && b.bottom > -H) need(i); }); }
      if (n !== cur) { if (M[cur]) M[cur].pause(); cur = n; if (M[n] && !RM) M[n].play(); } }
    function on() { if (!tk) tk = requestAnimationFrame(read); }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); read();
    return { el: sec, destroy: function () { dead = true; removeEventListener('scroll', on); removeEventListener('resize', on); M.forEach(function (m) { if (m) m.destroy(); }); sec.remove(); } };
  }
  window.RonnaXona = { list: list, portfolio: portfolio };
})();
