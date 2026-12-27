/* Ronna block: portfolio (owner's own products)
   window.RonnaBlocks.portfolio.mount(rootEl, opts) -> { destroy }
   Data: opts.products || RonnaCatalog.portfolio. Each product:
     { id, status: 'tez-orada'|'tayyor', href?, title, line, parts: [..], tag, scene?, gives?: [..] }
   status 'tayyor' + href: the "Tez orada" badge goes away and a "Ko'rish" link appears.
   Each product gets a designed interface picture (laptop + phone, HTML only, gentle CSS motion).
   Known ids have hand-made screens below (DESIGNS); any other product gets a clean generic interface built
   from its title and parts, so a fifth product needs data only.
   "Batafsil" opens a dialog with 3-4 screens, the phone screen, the live scene (RonnaScenes[scene]) when it
   exists, what it gives the client and the main parts. "Taklif so'rash" calls window.prefillAriza(tag, note).
   opts: { theme?: 'light'|'dark', products?, head?: true|false, eyebrow?, title?, lead? } */
(function () {
  'use strict';
  window.RonnaBlocks = window.RonnaBlocks || {};

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var safeHref = function (h) { return h && !/^\s*(javascript|data|vbscript):/i.test(h) ? h : ''; };
  var reduceMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  /* ---------------- interface kit (design size: laptop 1000x625, phone 300x620) ---------------- */
  var av = function (n, k) { return '<i class="u-av' + (k ? ' ' + k : '') + '">' + esc(n) + '</i>'; };
  var pill = function (t, k) { return '<b class="u-pill ' + (k || 'mut') + '">' + (k === 'live' ? '<i></i>' : '') + esc(t) + '</b>'; };
  var bar = function (v, k) { return '<span class="u-bar' + (k ? ' ' + k : '') + '"><i style="width:' + v + '%"></i></span>'; };
  var stars = function (n) { var s = ''; for (var i = 0; i < 5; i++) s += '<i class="' + (i < n ? 'on' : '') + '">★</i>'; return '<span class="u-stars">' + s + '</span>'; };
  var card = function (title, body, cls) { return '<div class="u-card' + (cls ? ' ' + cls : '') + '">' + (title ? '<h5>' + title + '</h5>' : '') + body + '</div>'; };
  var ini = function (name) { return name.split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); };
  var who = function (name, sub) { return '<span class="u-who">' + av(ini(name)) + '<span><b>' + esc(name) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span></span>'; };
  function table(cols, rows, tpl) {
    return '<div class="u-tbl" style="grid-template-columns:' + tpl + '">' +
      cols.map(function (c) { return '<span class="u-th">' + esc(c) + '</span>'; }).join('') +
      rows.map(function (r) { var cls = r.cls ? ' ' + r.cls : ''; return (r.cells || r).map(function (c) { return '<span class="u-td' + cls + '">' + c + '</span>'; }).join(''); }).join('') + '</div>';
  }
  function app(short, menu, on, title, right, body) {
    return '<div class="u u-app"><aside class="u-side"><div class="u-brand"><i></i>' + esc(short) + '</div>' +
      menu.map(function (m, i) { return '<span class="u-mi' + (i === on ? ' on' : '') + '">' + esc(m) + '</span>'; }).join('') +
      '</aside><div class="u-main"><div class="u-top"><h4>' + esc(title) + '</h4><div class="u-tr">' + (right || '') + av('AK', 'me') + '</div></div>' +
      '<div class="u-body">' + body + '</div></div></div>';
  }
  function phone(title, body) {
    return '<div class="u u-ph"><div class="u-notch"></div><div class="u-ph-h">' + esc(title) + '</div><div class="u-ph-b">' + body + '</div></div>';
  }
  var chip = function (t, on) { return '<span class="u-chip' + (on ? ' on' : '') + '">' + esc(t) + '</span>'; };
  var btn = function (t, k) { return '<span class="u-btn ' + (k || '') + '">' + esc(t) + '</span>'; };
  var swap = function (a, ak, b, bk) { return '<span class="u-swap">' + pill(a, ak) + pill(b, bk) + '</span>'; };
  function bars(vals, labels, hi) {
    var mx = Math.max.apply(null, vals);
    return '<div class="u-bars">' + vals.map(function (v, i) { return '<span class="' + (i === hi ? 'hi' : '') + '"><i style="height:' + Math.round(v / mx * 100) + '%"></i><small>' + esc(labels[i]) + '</small></span>'; }).join('') + '</div>';
  }

  /* ---------------- product designs ---------------- */
  var DESIGNS = {
    'p-oquv': function () {
      var S = "O'quv markazi", M = ["Главная страница", 'Darslar', 'Jonli dars', "O'qituvchilar", "O'quvchilar", 'Hisobotlar', 'Chatlar'];
      return {
        screens: [
          { name: 'Bugungi darslar', html: app(S, M, 1, 'Bugungi darslar', chip('15-dekabr, dushanba'), '<div class="u-g u-g21"><div class="u-col">' +
            card('Jadval', table(['Vaqt', 'Guruh', "O'qituvchi", 'Holat'], [
              ['09:00', "Ingliz tili · B1", who('Aziza K.'), pill('Tugadi', 'ok')],
              ['11:00', 'Matematika · 9-sinf', who('Bobur T.'), pill('Tugadi', 'ok')],
              { cls: 'hl', cells: ['14:00', "IT asoslari", who('Dilnoza R.'), pill('Jonli', 'live')] },
              ['16:00', 'Rus tili · A2', who('Sardor M.'), pill('Kutilmoqda')],
              ['18:00', "Ingliz tili · IELTS", who('Aziza K.'), pill('Kutilmoqda')]
            ], '64px 1.3fr 1.2fr 104px')) + card('Haftalik davomat', bars([86, 90, 84, 92, 88, 79], ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'], 3), 'sm') + '</div>' +
            '<div class="u-col">' + card('<i class="u-ai">AI</i> Tahlil', "<p>Rus tili A2 guruhida oxirgi ikki haftada davomat pasaygan. O'qituvchi bilan gaplashish tavsiya etiladi.</p>" + btn("Ko'rish", 'ghost'), 'ai m-glow') +
            card("To'lovlar · dekabr", '<div class="u-kv"><span>To\'langan</span>' + bar(72) + '</div><div class="u-kv"><span>Kutilmoqda</span>' + bar(28, 'mut') + '</div>' + btn('Eslatma yuborish')) + '</div></div>') },
          { name: 'Jonli dars', html: app(S, M, 2, "IT asoslari · jonli dars", pill('Jonli', 'live'), '<div class="u-g u-g31">' +
            '<div class="u-col"><div class="u-video"><svg viewBox="0 0 200 120" aria-hidden="true"><circle cx="100" cy="48" r="20"/><path d="M58 120c4-30 22-44 42-44s38 14 42 44z"/></svg><span class="u-tag">Dilnoza R. · o\'qituvchi</span><span class="u-tag r">' + pill('Jonli', 'live') + '</span></div>' +
            '<div class="u-thumbs">' + ['Kamola', 'Jasur', 'Malika', 'Otabek', 'Nilufar'].map(function (n) { return '<span>' + av(ini(n)) + '<small>' + n + '</small></span>'; }).join('') + '</div>' +
            '<div class="u-ctrl">' + btn('Mikrofon', 'ghost') + btn('Kamera', 'ghost') + btn('Ekranni ko\'rsatish', 'ghost') + btn('Darsni tugatish', 'red') + '</div></div>' +
            card('Dars chati', '<div class="u-chat"><p><b>Kamola</b>Vazifani qayerga yuklaymiz?</p><p class="me"><b>Dilnoza R.</b>Darsdan keyin "Vazifalar" bo\'limiga.</p><p><b>Jasur</b>Tushunarli, rahmat!</p><p class="m-in"><b>Malika</b>Yozib olingan dars qayerda bo\'ladi?</p></div><div class="u-input">Xabar yozing…</div>', 'chat') + '</div>') },
          { name: "O'qituvchilar nazorati", html: app(S, M, 3, "O'qituvchilar", chip('Bu hafta', true) + chip('Barcha filiallar'), '<div class="u-col">' + card('', table(["O'qituvchi", 'Darslar', 'Davomat', "O'quvchilar fikri", 'Holat'], [
              [who('Aziza K.', 'Ingliz tili'), '12', bar(94), stars(5), pill('Joyida', 'ok')],
              [who('Bobur T.', 'Matematika'), '10', bar(91), stars(4), pill('Joyida', 'ok')],
              [who('Dilnoza R.', 'IT asoslari'), '8', bar(88), stars(5), pill('Joyida', 'ok')],
              { cls: 'hl', cells: [who('Sardor M.', 'Rus tili'), '9', bar(64, 'red'), stars(3), pill("E'tibor kerak", 'red')] },
              [who('Gulnora E.', 'Kimyo'), '6', bar(90), stars(4), pill('Joyida', 'ok')]
            ], '1.4fr 70px 1fr 110px 120px')) + '<div class="u-g u-g3">' +
            card("O'quvchilar fikri", '<p>"Darslar tushunarli, uy vazifasi tez tekshiriladi."</p><small class="u-mut">Ingliz tili · B1</small>') +
            card("E'tibor kerak", who('Sardor M.', 'Rus tili · A2') + '<p class="u-mt">Ikki haftada davomat pasaygan.</p>' + btn('Suhbat belgilash')) +
            card('Bu hafta', '<div class="u-kv"><span>Darslar o\'tdi</span>' + bar(90) + '</div><div class="u-kv"><span>Ko\'chirilgan</span>' + bar(8, 'mut') + '</div>') + '</div></div>') },
          { name: 'AI hisobot', html: app(S, M, 5, 'Hisobotlar', chip('Iyul – dekabr', true), '<div class="u-g u-g21">' +
            card('Darslar soni, oylar bo\'yicha', bars([54, 61, 70, 74, 83, 88], ["Июль", 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'], 5)) +
            '<div class="u-col">' + card('<i class="u-ai">AI</i> Xulosa', "<p>Kechki guruhlarda davomat yuqori. Ertalabki guruhlarga dars oldidan eslatma yuborish tavsiya etiladi.</p><p>Ikki o'qituvchida dars yuklamasi ko'p.</p>", 'ai') + card('Hisobotni olish', btn('Yuklab olish') + btn('Rahbarga yuborish', 'ghost')) + '</div></div>') }
        ],
        phone: phone('Salom, Kamola', '<div class="u-hero"><small>Keyingi dars · 14:00</small><b>IT asoslari</b><span>Dilnoza R.</span>' + btn('Darsga qo\'shilish', 'red') + '</div>' +
          '<h6>Vazifalar</h6><div class="u-li"><span>Uy vazifasi 3</span>' + pill('Topshirildi', 'ok') + '</div><div class="u-li"><span>Test 2</span>' + pill('Ertaga') + '</div>' +
          '<h6>Chat</h6><div class="u-li"><span>' + av('DR') + ' Vazifa yuklandi, rahmat!</span></div>'),
        phone2: { name: 'Guruh chati', html: phone('IT asoslari · chat', '<div class="u-chat"><p><b>Dilnoza R.</b>Bugungi dars 14:00 da. Havolani shu yerga qo\'ydim.</p><p class="me"><b>Kamola</b>Rahmat, qo\'shilaman!</p><p><b>Jasur</b>Vazifani qachongacha topshiramiz?</p><p><b>Dilnoza R.</b>Juma kuni soat 18:00 gacha.</p></div><div class="u-input">Xabar yozing…</div>') }
      };
    },
    'p-kredit': function () {
      var S = 'Avto to\'lov', M = ["Главная страница", "To'lov jadvali", 'Qayta urinishlar', 'Eslatmalar', 'Amallar tarixi', 'Sozlamalar'];
      return {
        screens: [
          { name: "Bugungi to'lovlar", html: app(S, M, 1, "Bugungi to'lovlar", chip('15-dekabr') + chip('Avtomatik yechish yoqilgan', true), '<div class="u-col">' + card('', table(['Mijoz', 'Shartnoma', 'Summa', 'Sana', 'Holat'], [
              [who('Aziza K.'), '№ A-1042', "1 200 000 so'm", 'Bugun', pill("To'landi", 'ok')],
              [who('Bobur T.'), '№ A-1043', "850 000 so'm", 'Bugun', pill("To'landi", 'ok')],
              { cls: 'hl', cells: [who('Sardor M.'), '№ A-1047', "2 400 000 so'm", 'Bugun', pill("Mablag' yetmadi", 'red')] },
              [who('Dilnoza R.'), '№ A-1051', "640 000 so'm", 'Bugun', swap('Navbatda', 'mut', "To'landi", 'ok')],
              [who('Jasur N.'), '№ A-1055', "1 000 000 so'm", 'Ertaga', pill('Rejada')]
            ], '1.3fr 100px 140px 80px 140px')) + '<div class="u-g u-g3">' +
            card('Bugungi yechish', '<div class="u-kv"><span>Bajarildi</span>' + bar(64) + '</div><div class="u-kv"><span>Qayta urinish</span>' + bar(12, 'red') + '</div>') +
            card('Keyingi yechish', '<b class="u-big">14:00</b><p>Navbatdagi shartnomalar</p>') +
            card('Eslatmalar', '<div class="u-kv"><span>Ertangi to\'lovlar</span>' + pill('Yuborildi', 'ok') + '</div><div class="u-kv"><span>Kechikkanlar</span>' + pill('Navbatda') + '</div>') + '</div></div>') },
          { name: 'Qayta urinish', html: app(S, M, 2, 'Qayta urinish · № A-1047', '', '<div class="u-g u-g21">' +
            card('Sardor M. · 2 400 000 so\'m', '<ol class="u-tl"><li class="red"><b>09:00</b>Yechishga urinildi — kartada mablag\' yetarli emas</li><li><b>09:01</b>Mijozga eslatma yuborildi</li><li><b>14:00</b>Qayta urinish — kutilmoqda</li><li class="mut"><b>18:00</b>Keyingi urinish</li></ol><h5 class="u-mt">Mijozga yuborilgan xabar</h5><div class="u-bub">Sardor, kartangizda mablag\' yetmadi. Soat 14:00 da qayta urinib ko\'ramiz.</div>') +
            '<div class="u-col">' + card('Qayta urinish qoidasi', "<div class=\"u-kv\"><span>Kuniga</span><b>3 marta</b></div><div class=\"u-kv\"><span>Necha kun</span><b>3 kun</b></div><div class=\"u-kv\"><span>Qisman yechish</span><b>Да</b></div>") + card('Mas\'ul', who('Nodira X.', 'Operator')) + card('Oldingi to\'lovlar', '<div class="u-kv"><span>15-oktabr</span>' + pill("To'landi", 'ok') + '</div><div class="u-kv"><span>15-noyabr</span>' + pill("2-urinishda to'landi", 'ok') + '</div>') + '</div></div>') },
          { name: 'Mijozga eslatma', html: app(S, M, 3, 'Eslatmalar', '', '<div class="u-g u-g12">' +
            card('Shablonlar', '<div class="u-li">To\'lovdan 3 kun oldin</div><div class="u-li on">To\'lov kuni</div><div class="u-li">Mablag\' yetmaganda</div><div class="u-li">To\'lov o\'tganda</div>') +
            card("Ko'rinishi", '<div class="u-bub">Hurmatli Aziza, bugun kreditingiz bo\'yicha 1 200 000 so\'m avtomatik yechiladi. Kartangizda mablag\' yetarli ekanini tekshiring.</div><div class="u-row">' + chip('SMS', true) + chip('Telegram', true) + chip('Ilova ichida') + '</div>' + btn('Saqlash')) + '</div>') },
          { name: 'Amallar tarixi', html: app(S, M, 4, 'Amallar tarixi', '<span class="u-input sm">Shartnoma bo\'yicha qidirish…</span>', card('', table(['Vaqt', 'Amal', 'Kim', 'Natija'], [
              ['15.12 · 09:00', "Avtomatik yechish · № A-1042", 'Tizim', pill('Bajarildi', 'ok')],
              ['15.12 · 09:00', "Avtomatik yechish · № A-1047", 'Tizim', pill('Rad etildi', 'red')],
              ['15.12 · 09:01', 'Eslatma yuborildi · № A-1047', 'Tizim', pill('Bajarildi', 'ok')],
              ['15.12 · 10:24', "Jadval o'zgartirildi · № A-1051", 'Nodira X.', pill("O'zgartirildi")],
              ['14.12 · 18:00', 'Avtomatik yechish · № A-1038', 'Tizim', pill('Bajarildi', 'ok')],
              ['14.12 · 14:00', 'Qayta urinish · № A-1031', 'Tizim', pill('Bajarildi', 'ok')],
              ['14.12 · 09:02', 'Eslatma yuborildi · № A-1031', 'Tizim', pill('Bajarildi', 'ok')],
              ['13.12 · 16:40', "Karta almashtirildi · № A-1029", 'Nodira X.', pill("O'zgartirildi")]
            ], '120px 1.6fr 110px 120px'))) }
        ],
        phone: phone('Kreditim', '<div class="u-hero"><small>Ertaga avtomatik yechiladi</small><b>1 200 000 so\'m</b><span>Karta •• 4417</span></div>' +
          '<h6>To\'lov jadvali</h6><div class="u-li"><span>15-noyabr</span>' + pill("To'landi", 'ok') + '</div><div class="u-li"><span>15-dekabr</span>' + pill('Ertaga') + '</div><div class="u-li"><span>15-yanvar</span>' + pill('Rejada') + '</div>'),
        phone2: { name: 'Eslatma', html: phone('Xabarlar', '<small class="u-time">Kecha, 09:00</small><div class="u-bub">Hurmatli Aziza, ertaga kreditingiz bo\'yicha 1 200 000 so\'m avtomatik yechiladi. Kartangizda mablag\' yetarli ekanini tekshiring.</div><small class="u-time">Bugun, 09:00</small><div class="u-bub">To\'lov qabul qilindi: 1 200 000 so\'m. Rahmat!</div>' + pill("To'landi", 'ok')) }
      };
    },
    'p-antifraud': function () {
      var S = 'Xavfsiz amal', M = ['Jonli kuzatuv', 'Shubhali amallar', 'Tekshiruv', 'Qoidalar', 'Hisobotlar'];
      var rows = [
        ['14:02:11', "Karta orqali to'lov", "85 000 so'm", "Ташкент", bar(8), pill("O'tdi", 'ok')],
        ['14:02:13', "O'tkazma", "300 000 so'm", 'Samarqand', bar(15), pill("O'tdi", 'ok')],
        { cls: 'hl', cells: ['14:02:15', 'Onlayn xarid', "4 900 000 so'm", 'Chet el', bar(86, 'red'), pill("To'xtatildi", 'red')] },
        ['14:02:16', 'Naqd yechish', "500 000 so'm", "Ташкент", bar(12), pill("O'tdi", 'ok')],
        ['14:02:18', "O'tkazma", "1 200 000 so'm", 'Buxoro', bar(41, 'mut'), pill('Kuzatuvda')],
        ['14:02:19', "Karta orqali to'lov", "42 000 so'm", "Ташкент", bar(6), pill("O'tdi", 'ok')]
      ];
      return {
        screens: [
          { name: 'Jonli kuzatuv', html: app(S, M, 0, 'Jonli kuzatuv', pill('Jonli', 'live'), '<div class="u-col">' + card('', '<div class="m-feed">' + table(['Vaqt', 'Amal', 'Summa', 'Joy', 'Xavf', 'Holat'], rows, '86px 1.3fr 130px 100px 110px 120px') + '</div>') + '<div class="u-g u-g12">' +
            card('Xavf chegarasi', '<div class="u-slider"><i style="left:70%"></i></div><div class="u-kv"><span>70 dan yuqori</span>' + pill("To'xtatiladi", 'red') + '</div>') +
            card('Amallar oqimi · oxirgi soat', '<svg class="u-spark" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><path class="a" d="M0 52 L20 48 L40 50 L60 42 L80 45 L100 38 L120 41 L140 33 L160 36 L180 30 L200 34 L220 26 L240 29 L260 22 L280 25 L300 20"/><circle cx="220" cy="26" r="5"/></svg>') + '</div></div>') },
          { name: 'Xavf darajasi', html: app(S, M, 1, 'Amal · onlayn xarid', pill("To'xtatildi", 'red'), '<div class="u-g u-g12">' +
            '<div class="u-col">' + card('Xavf darajasi', '<div class="u-gauge"><svg viewBox="0 0 200 110" aria-hidden="true"><path class="t" d="M20 100a80 80 0 0 1 160 0"/><path class="v" d="M20 100a80 80 0 0 1 160 0" pathLength="100" stroke-dasharray="86 100"/></svg><b>86</b><span>Yuqori xavf</span></div>') + card('Mijozning odatiy amallari', "<div class=\"u-kv\"><span>Joy</span><b>Ташкент</b></div><div class=\"u-kv\"><span>Vaqt</span><b>Kunduzi</b></div><div class=\"u-kv\"><span>Summa</span><b>50 000 – 400 000 so'm</b></div>") + '</div>' +
            card('Nega shubhali', '<div class="u-li"><span>Yangi qurilmadan kirish</span><b class="u-plus">+30</b></div><div class="u-li"><span>Odatdagidan ancha katta summa</span><b class="u-plus">+28</b></div><div class="u-li"><span>Chet eldagi sayt, tungi vaqt</span><b class="u-plus">+18</b></div><div class="u-li"><span>10 daqiqa oldin parol almashtirilgan</span><b class="u-plus">+10</b></div>') + '</div>') },
          { name: 'Tekshiruvchi oynasi', html: app(S, M, 2, 'Tekshiruv', '', '<div class="u-g u-g12">' +
            card('Navbat', '<div class="u-li on"><span>Onlayn xarid · 4 900 000</span>' + pill('86', 'red') + '</div><div class="u-li"><span>O\'tkazma · 1 200 000</span>' + pill('41') + '</div><div class="u-li"><span>Naqd yechish · 3 000 000</span>' + pill('38') + '</div><h5 class="u-mt">Bugun ko\'rib chiqilgan</h5><div class="u-li"><span>O\'tkazma · 2 500 000</span>' + pill('Tasdiqlandi', 'ok') + '</div><div class="u-li"><span>Onlayn xarid · 7 300 000</span>' + pill('Bloklandi', 'red') + '</div><div class="u-li"><span>Naqd yechish · 900 000</span>' + pill('Tasdiqlandi', 'ok') + '</div>') +
            card('Onlayn xarid · 4 900 000 so\'m', '<div class="u-kv"><span>Mijoz</span><b>A. K. · karta •• 4417</b></div><div class="u-kv"><span>Qurilma</span><b>Yangi, birinchi marta</b></div><div class="u-kv"><span>Mijozga so\'rov</span>' + pill('Javob kutilmoqda') + '</div><div class="u-row">' + btn("Mijozga qo'ng'iroq", 'ghost') + btn("O'tkazish", 'ghost') + btn('Bloklash', 'red') + '</div>') + '</div>') }
        ],
        phone: phone('Xabarnoma', '<div class="u-alert"><b>Shubhali amal to\'xtatildi</b><span>Onlayn xarid · 4 900 000 so\'m</span><p>Bu siz edingizmi?</p><div class="u-row">' + btn('Ha, men', 'ghost') + btn("Yo'q, bloklash", 'red') + '</div></div>' +
          '<h6>Oxirgi amallar</h6><div class="u-li"><span>Kafe · 85 000</span>' + pill("O'tdi", 'ok') + '</div><div class="u-li"><span>Do\'kon · 42 000</span>' + pill("O'tdi", 'ok') + '</div>'),
        phone2: { name: 'Karta holati', html: phone('Kartalarim', '<div class="u-hero"><small>Karta •• 4417</small><b>Vaqtincha bloklangan</b><span>Shubhali amaldan keyin himoya uchun</span>' + btn('Blokdan chiqarish', 'red') + '</div><h6>To\'xtatilgan amal</h6><div class="u-li"><span>Onlayn xarid · 4 900 000</span>' + pill("To'xtatildi", 'red') + "</div><h6>Помощь</h6><div class=\"u-li\"><span>Bank bilan bog'lanish</span></div>") }
      };
    },
    'p-hr': function () {
      var S = "Кадры", M = ["Главная страница", 'Nomzodlar', 'Suhbatlar', 'Xodimlar', 'Ish haqi', "Документы", "Ta'til va smena"];
      var c = function (n, r, x, d) { return '<div class="u-kc' + (x ? ' ' + x : '') + '">' + who(n, r) + (d ? '<small class="u-kd">' + d + '</small>' : '') + '</div>'; };
      return {
        screens: [
          { name: 'Nomzodlar', html: app(S, M, 1, 'Nomzodlar', chip('Barcha lavozimlar', true) + chip('Buxgalter') + chip("Продажи"), '<div class="u-kan">' +
            '<div><h6>Yangi</h6>' + c('Malika S.', 'Buxgalter', '', 'Ariza: bugun') + c('Rustam O.', 'Haydovchi', '', 'Ariza: kecha') + c('Zarina T.', 'Kassir', '', 'Ariza: 13-dekabr') + c('Kamron A.', 'Omborchi', '', 'Ariza: 12-dekabr') + '</div>' +
            '<div><h6>Suhbat</h6>' + c('Otabek Y.', 'Sotuv menejeri', 'm-move', 'Bugun 13:00') + c('Nilufar A.', 'HR mutaxassis', '', 'Bugun 15:30') + c('Madina R.', 'Buxgalter', '', 'Ertaga 10:00') + '</div>' +
            '<div><h6>Taklif</h6>' + c('Sherzod B.', 'Omborchi', '', 'Javob kutilmoqda') + c('Lola M.', 'Kassir', '', 'Javob kutilmoqda') + '</div>' +
            '<div><h6>Qabul qilindi</h6>' + c('Dilshod Q.', 'Dasturchi', 'ok', 'Ish boshlaydi: 2-yanvar') + c('Feruza N.', 'Sotuv menejeri', 'ok', 'Ish boshlaydi: 23-dekabr') + '</div></div>') },
          { name: 'Suhbatlar', html: app(S, M, 2, 'Suhbatlar · bugun', '', '<div class="u-g u-g21">' +
            card('', '<div class="u-cal">' + ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'].map(function (t) { return '<span class="h">' + t + '</span><span class="l"></span>'; }).join('') +
              '<em style="top:2%;height:12%">Malika S. · Buxgalter · 1-bosqich</em><em class="on" style="top:44%;height:12%">Otabek Y. · Sotuv menejeri · rahbar bilan</em><em style="top:73%;height:10%">Nilufar A. · onlayn</em></div>') +
            '<div class="u-col">' + card('Otabek Y.', '<div class="u-kv"><span>Lavozim</span><b>Sotuv menejeri</b></div><div class="u-kv"><span>Baho</span>' + stars(4) + '</div><p>Savdoda tajribasi bor, mijoz bilan yaxshi gaplashadi.</p>' + btn('Taklif yuborish')) + '</div></div>') },
          { name: 'Ish haqi', html: app(S, M, 4, 'Ish haqi · dekabr', btn('Hisoblash'), '<div class="u-col">' + card('', table(['Xodim', 'Ish kunlari', "Ta'til", 'Hisoblandi', 'Holat'], [
              [who('Aziza K.', 'Buxgalter'), '22', '—', "6 500 000 so'm", pill("To'landi", 'ok')],
              [who('Bobur T.', 'Sotuv menejeri'), '17', '5 kun', "4 900 000 so'm", pill("To'landi", 'ok')],
              [who('Dilnoza R.', 'Kassir'), '22', '—', "4 200 000 so'm", swap("Готово", 'mut', "To'landi", 'ok')],
              [who('Sardor M.', 'Omborchi'), '20', '2 kun', "3 800 000 so'm", pill('Tekshiruvda')]
            ], '1.4fr 100px 90px 150px 130px')) + '<div class="u-g u-g3">' +
            card('Jami hisoblandi', '<b class="u-big">19 400 000</b><p>so\'m · dekabr</p>') + card('To\'lov kuni', '<b class="u-big">5-yanvar</b><p>Bankka avtomatik yuboriladi</p>') +
            card("Ta'tildagilar", who('Bobur T.', '20 – 24 dekabr')) + '</div></div>') },
          { name: 'Hujjat almashish', html: app(S, M, 5, "Документы", chip('Barchasi', true) + chip('Tanishish kutilmoqda') + btn('Hujjat yuborish'), card('', '<div class="u-li"><span>' + who('Malika S.', 'Mehnat shartnomasi') + '</span>' + pill('Tanishdi', 'ok') + '</div><div class="u-li"><span>' + who('Bobur T.', "Ta'til buyrug'i") + '</span>' + pill('Yuborildi') + '</div><div class="u-li"><span>' + who('Barcha xodimlar', 'Ichki tartib qoidalari') + '</span>' + pill('Tanishmoqda') + '</div><div class="u-li"><span>' + who('Sardor M.', "Lavozim yo'riqnomasi") + '</span>' + pill('Tanishdi', 'ok') + '</div><div class="u-li"><span>' + who('Feruza N.', 'Ishga qabul buyrug\'i') + '</span>' + pill('Yuborildi') + '</div><div class="u-li"><span>' + who('Dilnoza R.', 'Ta\'til jadvali') + '</span>' + pill('Tanishdi', 'ok') + '</div>')) }
        ],
        phone: phone('Mening kabinetim', '<div class="u-hero"><small>Ta\'til so\'rovi</small><b>20 – 27 yanvar</b>' + pill('Rahbar tasdiqladi', 'ok') + '</div>' +
          "<h6>Smena</h6><div class=\"u-li\"><span>Ertaga · 09:00 – 18:00</span></div><h6>Документы</h6><div class=\"u-li\"><span>Ish haqi varaqasi · dekabr</span>" + pill('Yangi', 'red') + '</div>'),
        phone2: { name: 'Ish haqi varaqasi', html: phone('Ish haqi · dekabr', '<div class="u-hero"><small>Qo\'lga</small><b>5 720 000 so\'m</b>' + pill("To'landi", 'ok') + '</div><h6>Tafsilot</h6><div class="u-li"><span>Oklad</span><b>6 000 000</b></div><div class="u-li"><span>Qo\'shimcha</span><b>500 000</b></div><div class="u-li"><span>Ushlanma</span><b>−780 000</b></div><div class="u-li"><span>Ish kunlari</span><b>22</b></div>') }
      };
    }
  };

  /* generic interface for products without a hand-made design: built from title and parts only */
  function generic(p) {
    var parts = (p.parts || []).slice(0, 6), short = (p.title || 'Tizim').split(/\s+/).slice(0, 2).join(' ');
    var menu = ["Главная страница"].concat(parts.map(function (x) { return x.split(/\s+/).slice(0, 3).join(' '); }));
    var names = ['Aziza K.', 'Bobur T.', 'Dilnoza R.', 'Sardor M.'], st = [['Bajarildi', 'ok'], ['Jarayonda', 'mut'], ["E'tibor kerak", 'red'], ['Bajarildi', 'ok']];
    var screens = parts.slice(0, 3).map(function (part, i) {
      return { name: part, html: app(short, menu, i + 1, part, chip('Bugun', true), '<div class="u-g u-g21">' +
        card('', table(['Mas\'ul', "Задача", 'Holat'], names.map(function (n, j) { return [who(n), esc(part) + ' · ' + (j + 1), pill(st[(j + i) % 4][0], st[(j + i) % 4][1])]; }), '1.2fr 1.6fr 130px')) +
        '<div class="u-col">' + card('Haftalik ko\'rinish', bars([5, 7, 6, 9, 8], ['Du', 'Se', 'Ch', 'Pa', 'Ju'], 3)) + '</div></div>') };
    });
    return {
      screens: screens.length ? screens : [{ name: p.title, html: app(short, menu, 0, p.title, '', card('', '<p>' + esc(p.line) + '</p>')) }],
      phone: phone(short, '<div class="u-hero"><small>Bugun</small><b>' + esc(parts[0] || p.title) + '</b></div><h6>Bo\'limlar</h6>' + parts.map(function (x) { return '<div class="u-li"><span>' + esc(x) + '</span></div>'; }).join('')),
      gives: p.parts || []
    };
  }
  function design(p) {
    var d = DESIGNS[p.id] ? DESIGNS[p.id]() : generic(p);
    d.gives = (p.gives && p.gives.length) ? p.gives : (d.gives || p.parts || []);
    d.phones = [{ name: 'Telefonda', html: d.phone }].concat(d.phone2 ? [d.phone2] : []);
    return d;
  }

  /* ---------------- scaling: fixed-size interface scaled to its box ---------------- */
  var RO = window.ResizeObserver ? new ResizeObserver(function (es) {
    es.forEach(function (e) { var b = e.target, w = e.contentRect.width; if (w) b.firstElementChild.style.transform = 'scale(' + (w / +b.getAttribute('data-w')).toFixed(4) + ')'; });
  }) : null;
  function fitBox(html, w) {
    return '<div class="rbp-fit" data-w="' + w + '">' + html + '</div>';
  }
  function observeFits(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.rbp-fit'), function (b) {
      if (RO) RO.observe(b); else b.firstElementChild.style.transform = 'scale(' + (b.clientWidth / +b.getAttribute('data-w')) + ')';
    });
  }

  function picture(p, d) {
    return '<div class="rbp-pic" role="img" aria-label="' + esc(p.title) + ': ekran ko\'rinishi">' +
      '<div class="rbp-lap" aria-hidden="true"><div class="rbp-scr">' + fitBox(d.screens[0].html, 1000) + '</div><i class="rbp-base"></i></div>' +
      '<div class="rbp-phone" aria-hidden="true">' + fitBox(d.phone, 300) + '</div></div>';
  }

  var ARROW = '<span aria-hidden="true">→</span>';
  function actions(p, inDialog) {
    var ready = p.status === 'tayyor' && safeHref(p.href);
    var note = p.title + ' — taklif so\'rash';
    return '<div class="rbp-act">' +
      (ready ? '<a class="rbp-b pri" href="' + esc(safeHref(p.href)) + '">Ko\'rish ' + ARROW + '</a>' : '') +
      (inDialog ? '' : '<button type="button" class="rbp-b ' + (ready ? 'ghost' : 'sec') + '" data-open="' + esc(p.id) + "\">Подробнее</button>") +
      '<a class="rbp-b ' + (ready ? 'sec' : 'pri') + '" href="#aloqa" data-xizmat="' + esc(p.tag || '') + '" data-note="' + esc(note) + "\">Начать проект " + ARROW + '</a></div>';
  }
  var badge = function (p) { return p.status === 'tayyor' && safeHref(p.href) ? '' : '<span class="rbp-badge"><i></i>Tez orada</span>'; };

  function cardHTML(p, d, i) {
    return '<article class="rbp-card" data-id="' + esc(p.id) + '">' + picture(p, d) +
      '<div class="rbp-txt">' + badge(p) + '<h3 id="rbp-t-' + i + '">' + esc(p.title) + '</h3><p class="rbp-line">' + esc(p.line) + '</p>' +
      '<ul class="rbp-parts">' + (p.parts || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + actions(p) + '</div></article>';
  }

  /* ---------------- dialog ---------------- */
  function openDialog(p, d, theme, opener) {
    var dlg = document.createElement('dialog');
    dlg.className = 'rbp-dlg'; if (theme) dlg.setAttribute('data-theme', theme);
    dlg.setAttribute('aria-labelledby', 'rbp-dt');
    var small = window.matchMedia && matchMedia('(max-width:640px)').matches;
    var lapTabs = small ? [] : d.screens.map(function (s) { return { name: s.name, html: fitBox(s.html, 1000), kind: 'lap' }; });
    var phTabs = d.phones.map(function (ph) { return { name: ph.name, html: '<div class="rbp-dphone">' + fitBox(ph.html, 300) + '</div>', kind: 'ph' }; });
    var tabs = small ? phTabs : lapTabs.concat(phTabs);
    var hasScene = p.scene && window.RonnaScenes && window.RonnaScenes.names && window.RonnaScenes.names.indexOf(p.scene) >= 0;
    if (hasScene) tabs.push({ name: 'Jonli ko\'rinish', html: '<div class="rbp-scene" data-scene="' + esc(p.scene) + '"></div>', kind: 'scene' });
    dlg.innerHTML = '<div class="rbp-dh"><div>' + badge(p) + '<h3 id="rbp-dt">' + esc(p.title) + '</h3><p>' + esc(p.line) + '</p></div>' +
      "<button type=\"button\" class=\"rbp-x\" aria-label=\"Закрыть\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/></svg></button></div>" +
      '<div class="rbp-dg"><div class="rbp-view"><div class="rbp-tabs" role="tablist">' + tabs.map(function (t, i) { return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + esc(t.name) + '</button>'; }).join('') + '</div>' +
      '<div class="rbp-stage">' + tabs.map(function (t, i) { return '<div class="rbp-pane ' + t.kind + '" role="tabpanel"' + (i ? ' hidden' : '') + '>' + t.html + '</div>'; }).join('') + '</div></div>' +
      '<div class="rbp-side"><h4>Sizga nima beradi</h4><ul class="rbp-gives">' + d.gives.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<h4>Asosiy qismlar</h4><ul class="rbp-parts">' + (p.parts || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<p class="rbp-note">Tizimni ishingizga moslab beramiz.</p>' + actions(p, true) + '</div></div>';
    document.body.appendChild(dlg);
    var html = document.documentElement, prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    observeFits(dlg);
    var scene = null, panes = dlg.querySelectorAll('.rbp-pane'), tabBtns = dlg.querySelectorAll('[role=tab]');
    function show(i) {
      Array.prototype.forEach.call(tabBtns, function (b, j) { b.setAttribute('aria-selected', String(j === i)); });
      Array.prototype.forEach.call(panes, function (pn, j) { pn.hidden = j !== i; });
      var sc = panes[i].querySelector('.rbp-scene');
      if (sc && !scene) scene = window.RonnaScenes.mount(sc, { scene: p.scene, controls: false });
    }
    dlg.addEventListener('click', function (e) {
      var t = e.target.closest('[role=tab]'); if (t) { show(+t.getAttribute('data-i')); return; }
      if (e.target === dlg || e.target.closest('.rbp-x')) { dlg.close(); return; }
      var a = e.target.closest('[data-xizmat]');
      if (a) { e.preventDefault(); e.stopPropagation(); dlg.close(); request(a); }
    });
    dlg.addEventListener('keydown', function (e) {
      var t = e.target.closest && e.target.closest('[role=tab]'); if (!t || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      var i = (+t.getAttribute('data-i') + (e.key === 'ArrowRight' ? 1 : tabBtns.length - 1)) % tabBtns.length; show(i); tabBtns[i].focus();
    });
    dlg.addEventListener('close', function () {
      html.style.overflow = prevOverflow;
      if (scene && scene.destroy) scene.destroy();
      if (RO) Array.prototype.forEach.call(dlg.querySelectorAll('.rbp-fit'), function (b) { RO.unobserve(b); });
      dlg.remove();
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    });
    dlg.showModal();
    return dlg;
  }

  function request(a) {
    if (typeof window.prefillAriza === 'function') window.prefillAriza(a.getAttribute('data-xizmat'), a.getAttribute('data-note'));
    else { var t = document.getElementById('aloqa'); if (t) t.scrollIntoView(); else location.hash = 'aloqa'; }
  }

  /* ---------------- mount ---------------- */
  function mount(root, opts) {
    opts = opts || {};
    var LIST = (opts.products || (window.RonnaCatalog && window.RonnaCatalog.portfolio) || []).filter(Boolean);
    var sec = root, created = false;
    if (!root.classList.contains('rb-portfolio')) { sec = document.createElement('section'); sec.className = 'rb-portfolio'; created = true; }
    if (!LIST.length) { if (created) root.innerHTML = ''; else sec.hidden = true; return { destroy: function () {} }; }
    var themed = sec.parentElement && sec.parentElement.closest('[data-theme]');
    var theme = opts.theme || (themed && themed.getAttribute('data-theme')) || 'light';
    if (opts.theme || !themed) sec.setAttribute('data-theme', theme);
    var D = {};
    LIST.forEach(function (p) { D[p.id] = design(p); });
    var head = opts.head === false ? '' : '<div class="rbp-head"><div><p class="rbp-eye">' + esc(opts.eyebrow || "Портфолио") + '</p><h2>' + esc(opts.title || 'Tayyor tizimlarimiz') + '</h2></div>' +
      '<p>' + esc(opts.lead || "O'zimiz ishlab chiqayotgan tizimlar. Har birini ishingizga moslab beramiz.") + '</p></div>';
    sec.innerHTML = head + '<div class="rbp-grid">' + LIST.map(function (p, i) { return cardHTML(p, D[p.id], i); }).join('') + '</div>';
    if (created) { root.innerHTML = ''; root.appendChild(sec); }
    observeFits(sec);

    // gentle motion only while visible
    var io = window.IntersectionObserver ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('is-on', e.isIntersecting && !reduceMQ.matches); });
    }, { rootMargin: '0px 0px -10% 0px' }) : null;
    Array.prototype.forEach.call(sec.querySelectorAll('.rbp-card'), function (c) { if (io) io.observe(c); else c.classList.add('is-on'); });

    var dlg = null;
    function onClick(e) {
      var o = e.target.closest('[data-open]');
      if (o) { var p = LIST.filter(function (x) { return x.id === o.getAttribute('data-open'); })[0]; if (p) dlg = openDialog(p, D[p.id], theme, o); return; }
      var a = e.target.closest('[data-xizmat]');
      if (a && typeof window.prefillAriza === 'function') { e.preventDefault(); e.stopPropagation(); request(a); }
    }
    sec.addEventListener('click', onClick);
    return {
      destroy: function () {
        sec.removeEventListener('click', onClick);
        if (io) io.disconnect();
        if (RO) Array.prototype.forEach.call(sec.querySelectorAll('.rbp-fit'), function (b) { RO.unobserve(b); });
        if (dlg && dlg.open) dlg.close();
        if (created) sec.remove(); else sec.innerHTML = '';
      }
    };
  }

  window.RonnaBlocks.portfolio = { mount: mount, version: '1.0.0' };
})();
