/* Ronna block: pages/footer. Footer and the "you are here" mark of the menu. Look: footer.css (oy-) */
(function () {
  'use strict';
  var Y = window.RonnaYangi, map = function (a, f) { return a.map(f).join(''); };
  var I = { tel: '<path d="M6 3.500h3l1.600 4-2 1.500a11 11 0 0 0 5.400 5.400l1.500-2 4 1.600v3a2 2 0 0 1-2.200 2A15.800 15.800 0 0 1 4 5.700 2 2 0 0 1 6 3.500Z"/><path class="q" d="M14.500 3.500a6 6 0 0 1 6 6"/>', xat: '<rect x="3" y="5" width="18" height="14" rx="4"/><path class="q" d="m7 10 5 3.500 5-3.500"/>', tg: '<path d="M20.500 4 3.500 10.800l5.500 2.200 2.200 6.500 3-4 4 3L20.500 4Z"/><path class="q" d="m9 13 6-4.500"/>', joy: '<path d="M12 21c4-4.300 6.500-7.500 6.500-11a6.500 6.500 0 0 0-13 0c0 3.500 2.500 6.700 6.500 11Z"/><circle class="q" cx="12" cy="10" r="2.200"/>',
    ig: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path class="q" d="M16.800 7.200h.01"/>', yt: '<rect x="2.500" y="5.500" width="19" height="13" rx="4"/><path class="q" d="m10.300 9.300 4.500 2.700-4.500 2.700Z"/>', fb: '<circle cx="12" cy="12" r="9"/><path class="q" d="M12.300 20.500V11a2.500 2.500 0 0 1 2.500-2.500h.7M9.700 13h5"/>', li: '<rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="M8 11v5.500M12 16.500V11m0 2.500a2.200 2.200 0 0 1 4.400 0v3"/><path class="q" d="M8 7.800h.01"/>' };
  var ik = function (n) { return '<svg class="oi" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; };
  // the one place for the company's contacts (owner, 2026-12-27): the footer, the contact page, the business card, the order form of the home and schema.org (i18n/translate.mjs) read them here. No map link for the address: its exact spot is not confirmed (the link would be the third value)
  var RAQAM = '+998 99 897 87 07', CHAT = 'https://t.me/+998998978707';
  var ALOQA = [['tel', RAQAM, 'tel:+998998978707'], ['xat', 'salom@ronna.uz', 'mailto:salom@ronna.uz'], ['tg', RAQAM, CHAT], ['joy', "Ташкент, Юнусабадский район, тупик Олой бозори, 59/7"]];
  // the company's own pages only (Telegram: the channel; the contact above is the chat). Each is icon, name, address; there are icons for ig, yt, fb, li too. schema.org reads them here
  var TARMOQ = [['tg', 'Telegram', 'https://t.me/ronna_uz']];
  var BOLIM = [['#xizmatlar', "Услуги"], ['company', "Компания"], ['', "Контакты"]];   // Aloqa is a page of its own (owner, 2026-12-25)
  BOLIM.push(['privacy', "Политика конфиденциальности"]);   // the last link of the footer's menu
  // the admin panel's own, where they are filled in (shared/panel.js); no mail address or link is guessed from another
  var P = window.RonnaPanel, C = P && P.company || {}, S = P && P.socials || {}, raw = function (s) { return s.replace(/[^+\d]/g, ''); };
  if (C.phone) { ALOQA[0] = ['tel', C.phone, 'tel:' + raw(C.phone)]; }
  if (C.email) ALOQA[1] = ['xat', C.email, 'mailto:' + C.email];
  if (S.telegram) { ALOQA[2] = ['tg', /\+\d/.test(S.telegram) ? C.phone || RAQAM : '@' + S.telegram.replace(/\/+$/, '').split('/').pop(), S.telegram]; }
  if (C.address) ALOQA[3] = ['joy', (C.city ? C.city + ', ' : '') + C.address];
  if (S.telegram && !/\+\d/.test(S.telegram)) TARMOQ[0][2] = S.telegram;   // a number is the chat, not the channel
  [['ig', 'Instagram'], ['yt', 'YouTube'], ['fb', 'Facebook'], ['li', 'LinkedIn']].forEach(function (t) { var u = S[t[1].toLowerCase()]; if (u) TARMOQ.push(t.concat(u)); });
  Y.kontakt = { aloqa: ALOQA, tarmoq: TARMOQ, ik: ik };   // the contact page reads the same lists
  Y.qoshni = function (p) { return Y.aloqaYol().replace(/contact\/$|^\.\/$/, function (m) { return (m === './' ? '../' : '') + p + '/'; }); };   // the way to a page that stands beside the contact page
  Y.kompaniyaYol = function () { return Y.qoshni('company'); };
  Y.aloqaYol = function () { return Y.aloqaM || (Y.ildiz ? Y.ildiz.replace('services/', '') : './') + 'contact/'; };
  /* the cursor of the motto, cut once from the same red dust; footer.css puts it after the chosen thing and blinks it */
  function kursor() {
    var k = 3, w = 46 * k, h = 60 * k, c = document.createElement('canvas'), x = c.getContext('2d'), X = 14 * k, Yk = 11 * k, W = 18 * k, H = 38 * k; c.width = w; c.height = h;
    var g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * .5); g.addColorStop(0, 'rgba(225,0,20,.5)'); g.addColorStop(1, 'rgba(225,0,20,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(225,0,20,.45)'; x.fillRect(X, Yk, W, H);
    for (var i = 0; i < 620; i++) { var q = Math.random(), o = i % 9 ? 0 : 3 * k, r = (.35 + Math.random() * .5) * k; x.globalAlpha = .55 + Math.random() * .45; x.fillStyle = q > .92 ? '#FFD9C4' : q > .5 ? '#FF4A36' : '#FF1A28'; x.fillRect(X + Math.random() * W + (Math.random() - .5) * o * 2, Yk + Math.random() * H + (Math.random() - .5) * o * 2, r, r); }
    document.documentElement.style.setProperty('--kursor', 'url(' + c.toDataURL() + ')');
    // on paper: the red of the cursor under the big Ronna, stars/block.js, with fine dark grains; every time it lights they lie in other places (owner, 2026-12-26)
    var R = document.documentElement; k = 5; w = 46 * k; h = 60 * k; X = 14 * k; Yk = 11 * k; W = 18 * k; H = 38 * k; c.width = w; c.height = h;
    function yangi() {
      x.globalAlpha = 1; x.clearRect(0, 0, w, h); x.fillStyle = '#E10014'; x.fillRect(X, Yk, W, H);
      for (var i = 0; i < 520; i++) { var r = (.5 + Math.random() * .7) * k; x.globalAlpha = .6 + Math.random() * .4; x.fillRect(X + Math.random() * W - r / 2, Yk + Math.random() * H - r / 2, r, r); }
      x.fillStyle = '#7E000C'; for (i = 0; i < 120; i++) { r = (.3 + Math.random() * .4) * k; x.globalAlpha = .55 + Math.random() * .45; x.fillRect(X + Math.random() * (W - r), Yk + Math.random() * (H - r), r, r); }
      return 'url(' + c.toDataURL() + ')';
    }
    R.style.setProperty('--kursor-light', yangi());
    document.addEventListener('animationiteration', function (e) { if (e.animationName !== 'oy-kur' || R.getAttribute('data-theme') !== 'light') return; var m = e.target.closest('.vr-m'); if (m && m.style.visibility === 'hidden') return; setTimeout(function () { e.target.style.setProperty('--kursor-light', yangi()); }, 820); });   // changed while it is out
  }
  // o: uy = address of the home ('' on the home itself), aloqa = the form, tug = classes of the button, logo, izoh = a small note
  Y.oyoqHtml = function (o) { return "<div class=\"oy-t\"><h2>Вместе <span>в будущее</span></h2><a class=\"" + o.tug + '" href="' + o.aloqa + "\">Свяжитесь с нами " + Y.ok + "</a></div><div class=\"oy-q\"><nav class=\"oy-x\" aria-label=\"Услуги\"><h3>Услуги</h3><ul>" + map(Y.X, function (x) { return '<li><a href="' + Y.manzil(x.id) + '">' + x.nom + '</a></li>'; }) + "</ul></nav><nav class=\"oy-k\" aria-label=\"Разделы страницы\"><h3>Ronna</h3><ul>" + map(BOLIM, function (b) { return '<li><a href="' + (b[0][0] === '#' ? o.uy + b[0] : b[0] ? Y.qoshni(b[0]) : Y.aloqaYol()) + '">' + b[1] + '</a></li>'; }) + "</ul></nav><div class=\"oy-b\"><h3>Связаться</h3><ul>" + map(ALOQA, function (a) { return '<li><a' + (a[2] ? ' href="' + a[2] + '"' : '') + (/^http/.test(a[2] || '') ? ' target="_blank" rel="noopener"' : '') + (a[0] === 'tg' ? ' aria-label="Telegram ' + a[1] + '"' : '') + '>' + ik(a[0]) + a[1] + '</a></li>'; }) + "</ul></div><div class=\"oy-i\"><h3>Социальные сети</h3><ul>" + map(TARMOQ, function (a) { return '<li><a href="' + a[2] + '" target="_blank" rel="noopener">' + ik(a[0]) + a[1] + '</a></li>'; }) + '</ul></div></div><div class="oy-p"><a class="oy-l" href="' + (o.uy || '#top') + "\" aria-label=\"Главная страница Ronna\">" + o.logo + "</a><p>© 2026 Ronna. ИТ‑компания полного цикла." + (o.izoh ? '<br>' + o.izoh : '') + "</p><a class=\"qs-tp\" href=\"#top\">Наверх <i><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M3 10h13M11 5l5 5-5 5\"/></svg></i></a></div>"; };
  kursor();
  Y.oyoq = function (eski) {
    var lg = eski.querySelector('.rb-foot__logo svg'), f = document.createElement('footer'); f.className = 'oy'; f.innerHTML = Y.oyoqHtml({ uy: '', aloqa: '#aloqa', tug: 'rn-btn rn-btn--primary rn-btn--lg', logo: lg ? lg.outerHTML : 'Ronna' });
    eski.replaceWith(f); if (window.RonnaChang) { RonnaChang.oqim(f.querySelector('.oy-t')); RonnaChang.yig(f.querySelector('h2')); RonnaChang.sozlar(f); }
    var L = [].slice.call(document.querySelectorAll('#nav .rn-nav__links a')), T = L.map(function (a) { var h = a.getAttribute('href'); return h[0] === '#' ? document.querySelector(h) : null; }), kut = 0;
    function belgi() { kut = 0; var b = -1; T.forEach(function (e, i) { if (e && e.getBoundingClientRect().top < innerHeight * .45) b = i; }); L.forEach(function (a, i) { if (i === b) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }
    addEventListener('scroll', function () { if (!kut) kut = setTimeout(belgi, 140); }, { passive: true }); belgi();
  };
})();
