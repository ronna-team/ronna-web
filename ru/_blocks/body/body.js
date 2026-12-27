/* Ronna shared information body (BLOCKS-BRIEF: "ALL DESIGNS TO THEIR TOP VERSION"). Written once, used by every design.
   Page:
     <html lang="uz" data-theme="dark">                      native theme of the design
     <link rel="stylesheet" href="../_ds/tokens.css"> <link rel="stylesheet" href="../_ds/bundle.css">
     <script src="../_blocks/shared/theme.js"></script>       sync, no flash; header gets <button data-theme-toggle></button>
     <link rel="stylesheet" href="../_blocks/body/body.css">
     <script src="../_ds/bundle.js" defer></script> <script src="../_blocks/body/body.js" defer></script>
     <div id="body"></div>  ->  RonnaBody.mount(document.getElementById('body'), { categories: 'deck' })
   body.js loads what it needs itself (catalog, pictures, scenes, the category block, the category view); do not include them twice.
   opts: categories 'deck'|'ring'|'list'|'grid' (grid = the body's own calm card grid, no pinned block)
         blockOpts {…} passed to the category block; sticky (false hides the floating "Ariza qoldirish")
   Sections (ids, for the page's header links): RonnaBody.sections
   Search field for the opening: RonnaBody.find(el) -> ronna-b's block when it exists (RonnaBlocks.search), else a simple stand-in.
   Promises the owner still has to confirm carry data-confirm="owner"; ?confirm outlines them.
   Order form: window.prefillAriza(tag, note) and [data-xizmat] links (shared contract). */
(function () {
  'use strict';
  if (window.RonnaBody) return;

  var SRC = (document.currentScript && document.currentScript.src) || location.href;
  var BASE = new URL('../', SRC);               // .../_blocks/
  var reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ARR = '<svg class="rb-ar" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var LOGO = '<svg class="rb-logo" viewBox="0 0 480 120" role="img" aria-label="Ronna"><rect x="0" y="0" width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>';

  if (/[?&]confirm\b/.test(location.search)) document.documentElement.setAttribute('data-confirm-debug', '');

  /* ---------------- loading (each file once, one retry) ---------------- */
  var jobs = {};
  var VER = function (u) { var k = u.split('/_blocks/')[1], m = window.RonnaV; return m && m[k] ? u + '?v=' + m[k] : u; };   // the content mark that stamp.py writes into the page
  function loadJS(p, has) {
    if (has && has()) return Promise.resolve(true);
    if (jobs[p]) return jobs[p];
    return (jobs[p] = new Promise(function (res) {
      var tries = 0;
      (function go() {
        var s = document.createElement('script'); s.src = VER(new URL(p, BASE).href); if (tries) s.src += (/\?/.test(s.src) ? '&' : '?') + 'r=1'; s.async = false;
        s.onload = function () { res(true); };
        s.onerror = function () { s.remove(); if (tries++ < 1) setTimeout(go, 600); else { console.warn('RonnaBody: could not load', p); res(false); } };
        document.head.appendChild(s);
      })();
    }));
  }
  function loadCSS(p) {
    var u = VER(new URL(p, BASE).href);
    if ([].some.call(document.querySelectorAll('link[rel=stylesheet]'), function (l) { return l.href === u; })) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; document.head.appendChild(l);
  }
  var catReady = loadJS('catalog/catalog.js', function () { return !!window.RonnaCatalog; });
  // the words shared with the opening (button, menu) come from shared/copy.js, written once for every design
  var copyReady = loadJS('shared/copy.js', function () { return !!window.RonnaCopy; });
  function ctaWord() { var C = window.RonnaCopy; return C && C.cta && C.cta.main ? C.cta.main[0] : "Начать проект"; }
  function ctaHTML() { return '<span data-rb-cta>' + esc(ctaWord()) + '</span>'; }
  function navList() {
    var C = window.RonnaCopy;
    return C && C.nav ? C.nav.map(function (n) { return { id: String(n[1]).replace(/^#/, ''), href: n[1], label: n[0] }; }) : SECTIONS;
  }

  /* ---------------- fixed text (plain Uzbek; promises marked for the owner) ---------------- */
  var STEPS = [
    ['Tahlil', "Jarayon, talab va maqsadlarni aniqlaymiz.",
      "Mas'ul xodimlaringiz bilan suhbat o'tkazamiz, jarayonlarni va mavjud tizimlarni tahlil qilamiz.", ["Texnik topshiriq, bosqichlar rejasi va xarajatlar hisobi.", 1],
      "Jarayon egalari bilan uchrashuv va mavjud hujjatlar."],
    ['Loyihalash', "Tizim tuzilishi va interfeysini loyihalaymiz.",
      "Foydalanuvchi yo'llari, ekranlar va tizim arxitekturasini ishlab chiqamiz.", ["Sinab ko'riladigan prototip va tasdiqlangan dizayn.", 0],
      "Prototip bo'yicha fikr va tasdiq."],
    ['Ishlab chiqish', "Tizimni bosqichma-bosqich quramiz.",
      "Har bosqichda funksiyalarning tayyor qismini yaratamiz va ko'rsatib boramiz.", ["Har bosqich yakunida ishlaydigan versiya.", 0],
      "Bosqich natijasini ko'rib chiqish."],
    ['Sinov va ishga tushirish', "Sifat va xavfsizlikni tekshirib, ishga tushiramiz.",
      "Funksional, yuklama va xavfsizlik sinovlarini o'tkazamiz, ma'lumotlarni ko'chiramiz.", ["Ishga tushirilgan tizim va o'qitilgan xodimlar.", 0],
      "Server va kirish huquqlari bo'yicha qaror."],
    ["Поддержка", "Kuzatamiz, yangilaymiz, rivojlantiramiz.",
      "Tizim holatini kuzatamiz, murojaatlarga javob beramiz va yangi funksiyalar qo'shamiz.", ["Kelishilgan shartlar asosida texnik xizmat.", 1],
      "Murojaat va yangi talablar."]
  ];
  // the animated process (shared path block, opts.process === 'path'): same five steps in plain words, no commands
  var PATH_STEPS = [
    { t: 'Tahlil', d: "Jarayon va talablarni aniqlaymiz. Texnik topshiriq, bosqichlar rejasi va xarajatlar hisobini olasiz." },
    { t: 'Loyihalash', d: "Arxitektura, dizayn va sinab ko'riladigan prototip tayyorlaymiz." },
    { t: 'Ishlab chiqish', d: "Tizimni bosqichma-bosqich quramiz. Har bosqich yakunida ishlaydigan versiyani ko'rasiz." },
    { t: 'Sinov va ishga tushirish', d: "Sifat va xavfsizlik sinovlari, ma'lumotlarni ko'chirish, xodimlarni o'qitish." },
    { t: "Поддержка", d: "Tizim holatini kuzatamiz, yangilaymiz va rivojlantiramiz." }
  ];
  // plain words for the labels inside the path picture (the block file stays as its owner wrote it)
  var PATH_WORDS = [['.pp-tag', 'eskiz'], ['.pp-ver', 'qurilmoqda'], ['.pp-upd', 'yangilanish'], ['.pp-checks span:nth-child(1)', 'sinov'],
    ['.pp-checks span:nth-child(2)', 'himoya'], ['.pp-checks span:nth-child(3)', 'ishga tushdi'], ['.pp-map .eta', "Kuryer yo'lda <small>· demo</small>"]];
  var DELIV = [
    ['Ishlaydigan tizim', "Sifat va xavfsizlik sinovidan o'tgan, ishga tushirilgan.", 0],
    ['Kirish huquqlari', "Har bir xodim o'z lavozimiga mos huquq bilan kiradi.", 1],
    ["Документы", "Foydalanuvchi qo'llanmasi va texnik hujjatlar.", 1],
    ["Xodimlarni o'qitish", "Jamoangiz uchun amaliy mashg'ulotlar.", 1],
    ['Texnik xizmat', "Ishga tushgandan keyingi kuzatuv va yangilanishlar.", 1]
  ];
  var WAYS = [
    { t: 'Tayyor mahsulot', d: "Ronna mahsulotlaridan birini olasiz, biz uni jarayonlaringizga moslaymiz va joriy qilamiz.",
      who: "standart jarayonli tashkilotlar: o'quv markazi, bank, kadrlar bo'limi.", b: "Продукты", href: '#portfolio' },
    { t: 'Buyurtma asosida ishlab chiqish', d: "Biznesingiz talablariga mos tizimni noldan loyihalaymiz va quramiz.",
      who: "o'ziga xos jarayonlari bor yoki tayyor dastur yetarli bo'lmagan kompaniyalar.", b: 'cta', note: 'Buyurtma asosida ishlab chiqish', main: 1 },
    { t: 'Mavjud tizimni rivojlantirish', d: "Tizimingizni audit qilamiz, modernizatsiya qilamiz yoki texnik xizmatga olamiz.",
      who: "tizimi eskirgan, sekinlashgan yoki mas'ul jamoasi qolmagan kompaniyalar.", b: 'cta', note: 'Mavjud tizimni rivojlantirish' }
  ];
  var FAQ = [
    ["Loyiha narxi qanday belgilanadi?", "Narx funksiyalar hajmi, integratsiyalar va talablarga bog'liq. Tahlildan so'ng har bosqich bo'yicha xarajatlar hisobini taqdim etamiz.", 1],
    ["Loyiha qancha davom etadi?", "Muddat ish hajmiga qarab belgilanadi. Bosqichlar va muddatlar ish boshlanishidan oldin shartnomada qayd etiladi.", 1],
    ["Texnik topshirig'imiz yo'q. Murojaat qilsak bo'ladimi?", "Ha. Biznes-tahlil o'tkazamiz va texnik topshiriqni siz bilan birga tayyorlaymiz.", 1],
    ["Mavjud dasturlarimiz bilan integratsiya qilasizmi?", "Ha. 1C, bank-klient, to'lov tizimlari, Telegram va API'si bor boshqa dasturlarga ulaymiz. Eski tizimni modernizatsiya qilish ham mumkin.", 0],
    ["Dastur va ma'lumotlar kimga tegishli bo'ladi?", "Dastur kodi va ma'lumotlarga egalik huquqi shartnomada aniq belgilanadi.", 1],
    ["Tayyor mahsulotlaringizni sotib olsa bo'ladimi?", "Mahsulotlarimiz ishlab chiqilmoqda va “Tez orada” deb belgilangan. Ariza qoldiring: tashkilotingizga moslash imkoniyatini ko'rib chiqamiz.", 1],
    ["Ishga tushirgandan keyin texnik xizmat ko'rsatasizmi?", "Ha: kuzatuv, xatolarni bartaraf etish, yangilash va rivojlantirish. Shartlari alohida kelishiladi.", 1]
  ];
  // problems in the client's own words -> how we solve them; click opens the fitting service (pic: picture to show if not the service's own)
  // the problems in client words -> how we solve them -> the service it opens -> the solution's own screen on the card.
  // One table for every design: [problem, solution, service id, scene (RonnaScenes), focus x, focus y, zoom]
  var PROBLEMS = [
    ["Xodimlar vaqtining katta qismi takroriy ishlarga ketadi.", "Takroriy amallarni avtomatlashtiramiz, xodim faqat istisno holatlar va natijani nazorat qiladi.", 'avto', 'agent', .08, .42, 1.2],
    ["Mijoz murojaatlari yo'qoladi yoki javobsiz qoladi.", "Barcha kanallardagi murojaatlar CRM tizimiga tushadi: mas'ul xodim, muddat va holat ko'rinadi.", 'tizim', 'crm', .08, .25, 1.22],
    ["Rahbar hisobotni kunlab kutadi.", "Ko'rsatkichlar avtomatik yig'iladi va istalgan vaqtda bitta oynada ko'rinadi.", 'malumot', 'veb', .3, .55, 1.3],
    ["Dasturlarimiz bir-biriga ulanmagan.", "Integratsiya qilamiz: ma'lumot bir marta kiritiladi va barcha tizimlarda yangilanadi.", 'avto', 'avto', .5, .45, 1.12],
    ["Tizimimiz sekinlashgan yoki tez-tez to'xtaydi.", "Texnik audit o'tkazamiz, sabablarini bartaraf etamiz va doimiy kuzatuvni yo'lga qo'yamiz.", 'audit', 'nazorat', .5, .4, 1.06],
    ["Mahsulot g'oyasi bor, lekin nimadan boshlash noaniq.", "G'oyani tahlil qilamiz, prototip tayyorlaymiz va birinchi versiya (MVP) rejasini tuzamiz.", 'startap', 'jamoa', .5, .42, 1.05],
    ["Sun'iy intellekt biznesimizga qanday foyda berishi noma'lum.", "Jarayonlaringizni ko'rib, samara beradigan yo'nalishlarni ko'rsatamiz. Foydasi bo'lmasa, ochiq aytamiz.", 'ai', 'ai', .78, .45, 1.3],
    ["Ma'lumotlar xavfsizligi bizni xavotirga soladi.", "Xavfsizlik auditini o'tkazamiz, zaifliklarni yopamiz va kirish huquqlarini tartibga solamiz.", 'xavfsizlik', 'antifraud', .25, .45, 1.25]
  ];
  // only what is fully in our hands; every line waits for the owner
  var GUARANTEE = [
    "Ish hajmi, narx va muddat ish boshlanishidan oldin shartnomada qayd etiladi.",
    "Har bosqich natijasi sizga ko'rsatiladi va faqat tasdig'ingizdan so'ng keyingisiga o'tiladi.",
    "Topshirishdan oldin tizim sinovdan o'tkaziladi, natijalari sizga taqdim etiladi.",
    "Bizning xatomiz tufayli yuzaga kelgan nosozliklarni kafolat muddatida o'zimiz bartaraf etamiz.",
    "Bajara olmaydigan ishni zimmamizga olmaymiz va buni boshidayoq ochiq aytamiz."
  ];
  var NOT_PROMISED = "Savdo o'sishini foizda va'da qilmaymiz: natija faqat dasturga bog'liq emas.";
  // the slogan lives in shared/copy.js (RonnaCopy.slogan); RonnaBody.slogan = '…' still overrides it on one page
  var sloganSet = false, slogan = (window.RonnaCopy && RonnaCopy.slogan) || "ИТ‑решения для бизнеса.";
  // order form choices: label in plain words, value = shared CTA tag
  var TAGS = [["Мобильное приложение", "Мобильное приложение"], ['Sayt yoki web-platforma', 'Web-platforma'], ["Автоматизация", "Автоматизация"],
    ['ERP yoki CRM', 'CRM'], ["Искусственный интеллект", 'AI'], ['Audit va texnik xizmat', 'Tekshiruv va yaxshilash'], ["Нужна консультация", '']];
  var SECTIONS = [
    { id: 'xizmatlar', label: "Услуги" }, { id: 'portfolio', label: "Портфолио" },
    { id: 'jarayon', label: "Процесс" }, { id: 'savollar', label: "Вопросы" }
  ];

  // one icon set for steps and end tiles: 24px line drawings, the red stroke marks the point of each picture
  var I = function (d, r) { return '<svg class="rb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '<g class="rd">' + r + '</g></svg>'; };
  var ICONS = {
    talk: I('<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/>', '<path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2l-3-2"/><path d="M6 9h7M6 12h4"/>'),
    draw: I('<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M3 7h18"/><path d="M8 21h8M12 17v4"/>', '<rect x="6" y="10" width="5" height="4" rx=".6"/><path d="M14 10h4M14 13h3"/>'),
    build: I('<rect x="3" y="13" width="8" height="7" rx="1"/><rect x="13" y="13" width="8" height="7" rx="1"/>', '<rect x="8" y="4" width="8" height="7" rx="1"/>'),
    launch: I('<path d="M12 3c3.5 2 5 5.5 5 9l-2.5 3h-5L7 12c0-3.5 1.5-7 5-9Z"/><path d="M9.5 15 8 20l4-2 4 2-1.5-5"/>', '<circle cx="12" cy="9.5" r="1.8"/>'),
    care: I('<path d="M12 3 4 6v5c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6l-8-3Z"/>', '<path d="m8.5 12 2.5 2.5 4.5-5"/>'),
    system: I('<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>', '<path d="m8.5 10.5 2.5 2.5 4.5-5"/>'),
    access: I('<circle cx="9" cy="8" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/>', '<circle cx="17.5" cy="11.5" r="2"/><path d="M19 13l2.5 2.5M20.2 14.2l-1 1"/>'),
    guide: I('<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v16H5.5A1.5 1.5 0 0 0 4 20.5v-16Z"/><path d="M4 20.5A1.5 1.5 0 0 0 5.5 22H19"/>', '<path d="M8 8h7M8 11.5h5"/>'),
    teach: I('<rect x="9" y="3" width="13" height="10" rx="1.5"/><circle cx="5" cy="10" r="2.2"/><path d="M1.5 21v-2.5A3.5 3.5 0 0 1 5 15h1.5l3-2.5"/>', '<path d="M12 7h7M12 10h4"/>'),
    help: I('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/>', '<path d="M19.5 19c0 1.7-2 2.5-5 2.5"/>')
  };
  ICONS.check = I('<circle cx="12" cy="12" r="9"/>', '<path d="m8 12.2 2.8 2.8L16.2 9.4"/>');
  var STEP_IC = ['talk', 'draw', 'build', 'launch', 'care'];
  var DELIV_IC = ['system', 'access', 'guide', 'teach', 'help'];

  function head(id, kick, h, lead) {
    return '<header class="rb-sh"><p class="rb-k rb-rv">' + kick + '</p><h2 class="rb-rv" id="' + id + '-h">' + h + '</h2>' +
      (lead ? '<p class="rb-lead rb-rv">' + lead + '</p>' : '') + '</header>';
  }

  function staticHTML() {
    return '' +
    '<section class="rb-sec rb-sec--prob" id="muammolar" aria-labelledby="muammolar-h">' +
      head('muammolar', 'Muammo va yechim', 'Qanday vazifalarni hal qilamiz', "Vaziyatingizga yaqinini tanlang va tavsiya etiladigan yechimni ko'ring.") +
      '<ul class="rb-probs">' + PROBLEMS.map(function (p, i) {
        var sc = p.slice(3);
        return '<li class="rb-rv"><a class="rb-prob" href="#yonalish/' + p[2] + '" data-open="' + p[2] + '">' +
          (sc[0] ? '<span class="rb-prob__scr" aria-hidden="true"><span class="rb-prob__sc" data-rb-scene="' + sc[0] + '" style="--fx:' + sc[1] + ';--fy:' + sc[2] + ';--z:' + sc[3] + '"></span></span>' : '') +
          '<q class="rb-prob__q">' + p[0] + '</q>' +
          '<p class="rb-prob__a"><span>Yechim</span>' + p[1] + '</p>' +
          '<span class="rb-prob__go" data-rb-title="' + p[2] + "\">Подробнее</span>" + ARR + '</a></li>';
      }).join('') + '</ul>' +
      '<p class="rb-probs__more rb-rv">Vazifangiz ro\'yxatda yo\'qmi? <a href="#aloqa" data-xizmat="" data-note="Vazifa: ">Yozing ' + ARR + '</a></p>' +
    '</section>' +
    '<section class="rb-sec" id="xizmatlar" aria-labelledby="xizmatlar-h">' +
      head('xizmatlar', "Услуги", 'Xizmatlarimiz', "Tahlildan texnik xizmatgacha bo'lgan to'liq sikl: loyihalash, ishlab chiqish, integratsiya va qo'llab-quvvatlash.") +
      '<div class="rb-slot" data-rb-slot="cats"><div class="rb-big" data-rb="big"></div></div>' +
    '</section>' +
    '<section class="rb-sec" id="barcha" aria-labelledby="barcha-h">' +
      head('barcha', 'Yana', "Boshqa xizmatlarimiz", "Alohida xizmat sifatida yoki loyiha tarkibida.") +
      '<ul class="rb-all" data-rb="all"></ul>' +
    '</section>' +
    '<section class="rb-sec" id="portfolio" aria-labelledby="portfolio-h">' +
      head('portfolio', "Продукты", "Ronna mahsulotlari", "O'zimiz ishlab chiqayotgan tizimlar. Tashkilotingiz jarayonlariga moslab joriy qilamiz.") +
      '<div class="rb-slot" data-rb-slot="portfolio"><ul class="rb-port" data-rb="port"></ul></div>' +
    '</section>' +
    '<section class="rb-sec" id="xarid" aria-labelledby="xarid-h">' +
      head('xarid', 'Hamkorlik', 'Hamkorlik shakllari', "Vazifangiz va byudjetingizga mos shaklni birga tanlaymiz.") +
      '<ul class="rb-ways">' + WAYS.map(function (w, i) {
        return '<li class="rb-way rb-rv' + (w.main ? ' rb-way--main' : '') + '"><span class="rb-way__n">0' + (i + 1) + '</span><h3>' + w.t + '</h3><p class="rb-way__d">' + w.d + '</p>' +
          '<p class="rb-way__who"><b>Kimga mos:</b> ' + w.who + '</p>' +
          '<a class="rn-btn ' + (w.main ? 'rn-btn--secondary' : 'rn-btn--outline') + '" href="' + (w.href || '#aloqa') + '"' + (w.note ? ' data-xizmat="" data-note="' + esc(w.note) + '"' : '') + '>' + (w.b === 'cta' ? ctaHTML() : w.b) + ' ' + ARR + '</a></li>';
      }).join('') + '</ul>' +
    '</section>' +
    '<section class="rb-sec" id="jarayon" aria-labelledby="jarayon-h">' +
      head('jarayon', "Процесс", 'Qanday ishlaymiz', "Besh bosqich: har birida natija, mas'uliyat va sizning ishtirokingiz aniq belgilanadi.") +
      '<ol class="rb-steps">' + STEPS.map(function (s, i) {
        return '<li class="rb-step rb-rv"><div class="rb-step__h"><span class="rb-step__ic">' + ICONS[STEP_IC[i]] + '</span><div><span class="rb-step__n">0' + (i + 1) + '</span><h3>' + s[0] + '</h3><p>' + s[1] + '</p></div></div>' +
          '<dl class="rb-step__f"><div><dt>Biz nima qilamiz</dt><dd>' + s[2] + '</dd></div>' +
          '<div class="rb-get"><dt>Siz nima olasiz</dt><dd' + (s[3][1] ? ' data-confirm="owner"' : '') + '>' + s[3][0] + '</dd></div>' +
          '<div><dt>Sizdan nima kerak</dt><dd>' + s[4] + '</dd></div></dl></li>';
      }).join('') + '</ol>' +
    '</section>' +
    '<section class="rb-sec rb-sec--kaf" id="kafolat" aria-labelledby="kafolat-h">' +
      head('kafolat', 'Kafolat', 'Majburiyatlarimiz', "Shartnomada qayd etiladigan ish tamoyillari.") +
      '<ol class="rb-kaf">' + GUARANTEE.map(function (g) {
        return '<li class="rb-rv" data-confirm="owner"><span class="rb-kaf__ic">' + ICONS.check + '</span><p>' + g + '</p></li>';
      }).join('') +
      '<li class="rb-kaf__not rb-rv"><span class="rb-kaf__k">Nimani va\'da qilmaymiz</span><p>' + NOT_PROMISED + '</p></li></ol>' +
    '</section>' +
    '<section class="rb-sec" id="natija" aria-labelledby="natija-h">' +
      head('natija', 'Natija', "Loyiha yakunida nima olasiz", "Topshirish tarkibi.") +
      '<ul class="rb-deliv">' + DELIV.map(function (d, i) {
        return '<li class="rb-rv"' + (d[2] ? ' data-confirm="owner"' : '') + '><span class="rb-deliv__ic">' + ICONS[DELIV_IC[i]] + '</span><b>' + d[0] + '</b><span>' + d[1] + '</span></li>';
      }).join('') + '</ul>' +
    '</section>' +
    '<section class="rb-sec rb-sec--faq" id="savollar" aria-labelledby="savollar-h">' +
      head('savollar', "Вопросы", "Ko'p so'raladigan savollar", '') +
      '<div class="rb-faq rb-rv">' + FAQ.map(function (f) {
        return '<details class="rn-acc"><summary>' + f[0] + '</summary><p' + (f[2] ? ' data-confirm="owner"' : '') + '>' + f[1] + '</p></details>';
      }).join('') + '</div>' +
    '</section>' +
    '<section class="rb-sec rb-sec--offer" aria-label="Taklif">' +
      '<article class="rb-offer rb-rv"><p class="rb-k rb-offer__slogan" data-rb-slogan>' + esc(slogan) + '</p><h2>Loyihangizni muhokama qilamiz.</h2><p>Vazifangizni yozing, yechim va keyingi qadamlarni taklif qilamiz.</p>' +
      '<a class="rb-offer__btn" href="#aloqa" data-xizmat="" data-note="">' + ctaHTML() + ' ' + ARR + '</a></article>' +
    '</section>' +
    '<section class="rb-sec rb-sec--form" id="aloqa" aria-labelledby="aloqa-h">' +
      '<div class="rb-contact">' +
        '<div class="rb-contact__l">' +
          "<p class=\"rb-k rb-rv\">Контакты</p>" +
          '<h2 class="rb-rv" id="aloqa-h">Loyihangizni <span class="rb-red">muhokama qilamiz.</span></h2>' +
          "<p class=\"rb-lead rb-rv\" data-confirm=\"owner\">Оставьте контакты. Наш специалист свяжется с вами, уточнит задачу и предложит решение.</p>" +
          '<div class="rb-methods rb-rv">' +
            "<a href=\"#aloqa\"><span class=\"k\">Эл. почта</span><span class=\"v\">salom@ronna.uz</span></a>" +
            '<a href="#aloqa"><span class="k">Telegram</span><span class="v">+998 99 897 87 07</span></a>' +
            "<div><span class=\"k\">Ofis</span><span class=\"v\">Ташкент</span></div>" +
          '</div>' +
        '</div>' +
        '<form class="rb-form rb-rv" novalidate>' +
          "<div class=\"rb-form__h\"><h3 class=\"rb-form__t\">Свяжитесь с нами</h3></div>" +
          '<div class="rb-form__row">' +
            "<label class=\"rn-field\"><span class=\"rn-label\">Ваше имя</span><input class=\"rn-input\" name=\"ism\" autocomplete=\"name\" required placeholder=\"Masalan, Aziz\"><span class=\"rn-hint rn-hint--error\" hidden>Напишите ваше имя.</span></label>" +
            '<label class="rn-field"><span class="rn-label">Telefon yoki Telegram</span><input class="rn-input" name="aloqa" autocomplete="tel" required placeholder="+998 90 123 45 67"><span class="rn-hint rn-hint--error" hidden>Telefon raqam yoki Telegram nomini yozing.</span></label>' +
          '</div>' +
          "<label class=\"rn-field\"><span class=\"rn-label\">Компания <i>(ixtiyoriy)</i></span><input class=\"rn-input\" name=\"kompaniya\" autocomplete=\"organization\" placeholder=\"Kompaniya nomi va faoliyati\"></label>" +
          '<div class="rn-field"><span class="rn-label" id="rb-xl">Xizmat yo\'nalishi</span><div class="rb-tags" role="group" aria-labelledby="rb-xl">' +
            TAGS.map(function (t, i) { return '<button type="button" class="rn-tag" data-tag="' + esc(t[1]) + '" aria-pressed="' + (i === TAGS.length - 1) + '">' + t[0] + '</button>'; }).join('') +
          '</div></div>' +
          '<label class="rn-field"><span class="rn-label">Vazifa tavsifi</span><textarea class="rn-textarea" name="loyiha" placeholder="Masalan: filiallar bo\'yicha savdo va ombor hisobini birlashtirish kerak"></textarea></label>' +
          '<label class="rb-sw"><input type="checkbox" class="rn-switch" name="tg" checked> Telegram orqali bog\'lanish</label>' +
          '<button class="rn-btn rn-btn--primary rn-btn--lg rb-send" type="submit">Arizani yuborish ' + ARR + '</button>' +
          "<div class=\"rn-toast\" role=\"status\" hidden><span class=\"rn-toast__dot\"></span><div><b>Это пример</b><span data-confirm=\"owner\">Заявка ещё не подключена, никуда не отправлена.</span></div></div>" +
        '</form>' +
      '</div>' +
    '</section>' +
    '<footer class="rb-foot">' +
      '<div class="rb-foot__brand"><a href="#top" class="rb-foot__logo" aria-label="Ronna: sahifa boshiga">' + LOGO + '</a><p class="rb-foot__slogan" data-rb-slogan>' + esc(slogan) + '</p></div>' +
      '<nav class="rb-foot__nav" aria-label="Pastki">' + navList().map(function (s) { return '<a href="#' + s.id + '">' + s.label + '</a>'; }).join('') + '</nav>' +
      '<p>Ronna: dasturiy ta\'minot ishlab chiquvchi IT kompaniya. Toshkent · salom@ronna.uz · +998 99 897 87 07</p>' +
    '</footer>' +
    '<div class="rb-sticky" aria-hidden="true"><a class="rn-btn rn-btn--primary rn-btn--lg" href="#aloqa" tabindex="-1"><span class="rb-pulse"></span>Ariza qoldirish ' + ARR + '</a></div>';
  }

  /* ---------------- catalog-driven parts ---------------- */
  function groupById(Cat, id) { for (var i = 0; i < Cat.groups.length; i++) if (Cat.groups[i].id === id) return Cat.groups[i]; return null; }
  function picOf(g) {
    if (!window.RonnaUsePics) return null;   // owner, 22 Dec: no robot pictures on services
    var P = window.RonnaPics; if (!P || !g) return null;
    if (window.RonnaGroups && RonnaGroups.picKey) { var k = RonnaGroups.picKey(g); if (k && P[k]) return P[k]; }
    return P[g.id] || null;
  }
  function open(id, item) {
    if (window.RonnaGroups && RonnaGroups.enter) RonnaGroups.enter(id, { item: item });
    else if (window.RonnaCategory) RonnaCategory.open(id, { item: item });
    else location.hash = 'yonalish/' + id;   // groups.js opens deep links when it arrives
  }
  function fillCatalog(root, Cat) {
    var L = Cat.landing || {};
    var main = (L.main || []).map(function (id) { return groupById(Cat, id); }).filter(Boolean);
    var more = (L.more || []).map(function (id) { return groupById(Cat, id); }).filter(Boolean);

    // large services: calm grid (stand-in until the category block mounts, and the 'grid' option)
    var big = root.querySelector('[data-rb="big"]');
    if (big) big.innerHTML = main.map(function (g, i) {
      return '<a class="rb-card rb-rv" href="#yonalish/' + esc(g.id) + '" data-open="' + esc(g.id) + '">' +
        '<span class="rb-card__pic" data-pic="' + esc(g.id) + '"></span>' +
        '<span class="rb-card__n">' + (i < 9 ? '0' : '') + (i + 1) + (g.en ? ' · ' + esc(g.en) : '') + '</span><b>' + esc(g.title) + '</b><span class="rb-card__l">' + esc(g.lead) + '</span>' +
        '<span class="rb-card__go">Ichiga kirish ' + ARR + '</span></a>';
    }).join('');
    paintPics(root, Cat);
    [].forEach.call(root.querySelectorAll('[data-rb-title]'), function (el) { var g = groupById(Cat, el.getAttribute('data-rb-title')); if (g) el.textContent = g.title; });

    // the other services, compact (landing.more; all services if there is no 'more')
    root.querySelector('[data-rb="all"]').innerHTML = (state_page(root) ? main.concat(more) : more.length ? more : main).map(function (g) {
      return '<li class="rb-rv"><a href="#yonalish/' + esc(g.id) + '" data-open="' + esc(g.id) + '"><b>' + esc(g.title) + '</b>' +
        (g.en ? '<small>' + esc(g.en) + '</small>' : '') + '<span>' + esc(g.lead) + '</span>' + ARR + '</a></li>';
    }).join('');

    var port = root.querySelector('[data-rb="port"]');
    if (port) port.innerHTML = (Cat.portfolio || []).map(function (p) {
      var ready = p.status === 'tayyor';
      return '<li class="rb-pc rb-rv"><div class="rb-pc__top"><span class="rn-badge ' + (ready ? 'rn-badge--success' : 'rn-badge--brand') + '">' + (ready ? "Готово" : 'Tez orada') + '</span></div>' +
        '<h3>' + esc(p.title) + '</h3><p>' + esc(p.line) + '</p>' +
        (p.parts && p.parts.length ? '<ul>' + p.parts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        '<a class="rn-btn rn-btn--outline rn-btn--sm" href="#aloqa" data-xizmat="' + esc(p.tag || '') + '" data-note="' + esc('Tayyor tizim: ' + p.title) + '">' + ctaHTML() + ' ' + ARR + '</a></li>';
    }).join('');
  }
  /* pictures: the light set (srcLight / src800Light) when the nearest [data-theme] is light, else the dark set.
     Same rule as shared/groups.js; switches live with the theme button (new file decoded first, then swapped). */
  function themeAt(el) { var t = el && el.closest && el.closest('[data-theme]'); return t && t.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function picSet(p, th) {
    var L = th === 'light' && (p.srcLight || p.src800Light);
    return L ? { a: p.src800Light || p.srcLight, th: 'light' } : { a: p.src800 || p.src, th: 'dark' };
  }
  function picURL(f) { return new URL(f, new URL('pics/', BASE)).href; }
  function paintPics(root) {
    [].forEach.call(root.querySelectorAll('[data-pic]'), function (el) {
      if (el.firstChild) return;
      var Cat = window.RonnaCatalog; var g = Cat && groupById(Cat, el.getAttribute('data-pic')); var p = picOf(g);
      if (!p) { el.classList.add('rb-card__pic--none'); return; }
      var S = picSet(p, themeAt(el));
      var img = new Image(); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      img.src = picURL(S.a); img.setAttribute('data-th', S.th); img._rbPic = p;
      img.onerror = function () { img.remove(); el.classList.add('rb-card__pic--none'); };
      el.classList.remove('rb-card__pic--none'); el.appendChild(img);
    });
  }
  function rethemePics(root) {
    [].forEach.call(root.querySelectorAll('[data-pic] img'), function (img) {
      var p = img._rbPic; if (!p) return;
      var th = themeAt(img), S = picSet(p, th);
      if (S.th === img.getAttribute('data-th')) return;
      var go = function () { if (themeAt(img) === th) { img.src = picURL(S.a); img.setAttribute('data-th', S.th); } };
      if (!img.complete) { go(); return; }
      var pre = new Image(); pre.src = picURL(S.a);
      (pre.decode ? pre.decode() : Promise.resolve()).then(go, go);
    });
  }

  /* ---------------- the order form ---------------- */
  function wireForm(root, state) {
    var form = root.querySelector('.rb-form');
    var tags = [].slice.call(form.querySelectorAll('.rb-tags .rn-tag'));
    tags.forEach(function (t) { t.addEventListener('click', function () { tags.forEach(function (x) { x.setAttribute('aria-pressed', x === t ? 'true' : 'false'); }); }); });
    function prefill(tag, note) {
      tag = String(tag || '').trim().toLowerCase();
      var t = tags.filter(function (x) { return x.getAttribute('data-tag').toLowerCase() === tag || x.textContent.trim().toLowerCase() === tag; })[0];
      if (t) tags.forEach(function (x) { x.setAttribute('aria-pressed', x === t ? 'true' : 'false'); });
      if (note) { var v = form.loyiha.value.trim(); if (v.indexOf(note) < 0) form.loyiha.value = v ? v + '\n' + note : note; }
      root.querySelector('#aloqa').scrollIntoView({ behavior: reduceMQ.matches ? 'auto' : 'smooth' });
      setTimeout(function () { form.ism.focus({ preventScroll: true }); }, reduceMQ.matches ? 0 : 700);
    }
    window.prefillAriza = prefill;
    state.onClick = function (e) {
      var a = e.target.closest && e.target.closest('[data-xizmat]');
      if (a) { e.preventDefault(); prefill(a.getAttribute('data-xizmat'), a.getAttribute('data-note')); return; }
      var o = e.target.closest && e.target.closest('[data-open]');
      if (o && root.contains(o)) { e.preventDefault(); open(o.getAttribute('data-open'), o.getAttribute('data-item') || undefined); }
    };
    document.addEventListener('click', state.onClick);
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null;
      [form.ism, form.aloqa].forEach(function (inp) {
        var ok = inp.value.trim().length > 1; inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
        inp.parentElement.querySelector('.rn-hint--error').hidden = ok; if (!ok && !bad) bad = inp;
      });
      if (bad) { bad.focus(); return; }
      var x = form.querySelector('.rb-tags [aria-pressed="true"]'); x = x ? x.textContent.trim() : '';
      var body = 'Ism: ' + form.ism.value + "\nКомпания: " + form.kompaniya.value + '\nAloqa: ' + form.aloqa.value + '\nYo\'nalish: ' + x + '\nTelegram orqali javob: ' + (form.tg.checked ? 'ha' : "yo'q") + '\n\n' + form.loyiha.value;
      /* preview build: the form is not connected yet, nothing is sent */
      form.querySelector('.rn-toast').hidden = false;
    });
    try { var q = new URLSearchParams(location.search).get('xizmat'); if (q) addEventListener('load', function () { prefill(q); }); } catch (err) {}
  }

  /* ---------------- reveals + floating button ---------------- */
  function wireMotion(root, state, opts) {
    var els = root.querySelectorAll('.rb-rv');
    if (reduceMQ.matches || !('IntersectionObserver' in window)) [].forEach.call(els, function (e) { e.classList.add('in'); });
    else {
      state.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); state.io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
      state.watch = function (scope) { [].forEach.call((scope || root).querySelectorAll('.rb-rv:not(.in)'), function (e) { state.io.observe(e); }); };
      state.watch();
    }
    var sticky = root.querySelector('.rb-sticky');
    if (opts.sticky === false) { sticky.remove(); return; }
    var hide = new Set(), inBody = false;
    function upd() {
      var on = inBody && !hide.size;
      sticky.classList.toggle('on', on); sticky.setAttribute('aria-hidden', on ? 'false' : 'true');
      sticky.firstChild.tabIndex = on ? 0 : -1;
    }
    state.so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.target === root) inBody = e.isIntersecting && e.boundingClientRect.top < innerHeight * 0.5;
        else if (e.isIntersecting) hide.add(e.target); else hide.delete(e.target);
      });
      upd();
    }, { threshold: [0, 0.05, 0.5] });
    state.so.observe(root);
    [root.querySelector('#aloqa'), root.querySelector('[data-rb-slot="cats"]'), root.querySelector('.rb-foot')].forEach(function (el) { if (el) state.so.observe(el); });
    state.onScroll = function () { var r = root.getBoundingClientRect(); var v = r.top < innerHeight * 0.5 && r.bottom > 0; if (v !== inBody) { inBody = v; upd(); } };
    addEventListener('scroll', state.onScroll, { passive: true });
  }

  /* ---------------- live screens on the problem cards: mounted near the viewport, paused on a good frame, play on hover ---------------- */
  function wireScenes(root, state) {
    var els = [].slice.call(root.querySelectorAll('[data-rb-scene]'));
    if (!els.length) return;
    var still = function (a) { a.seek(a.__still); };
    function mountOne(el) {
      if (el.__rbs || !window.RonnaScenes) return;
      var a = RonnaScenes.mount(el, { scene: el.getAttribute('data-rb-scene'), controls: false, autoplay: false });
      if (!a) return;
      var s = el.__rs; a.__still = s && s.def ? s.def.still : .8; still(a); el.__rbs = a;
      var card = el.closest('.rb-prob');
      if (!reduceMQ.matches && card && matchMedia('(hover: hover)').matches) {
        card.addEventListener('mouseenter', function () { a.play(); });
        card.addEventListener('mouseleave', function () { a.pause(); still(a); });
      }
      state.scenes.push(a);
    }
    state.scenes = [];
    loadCSS('scenes/scenes.css');
    loadJS('scenes/scenes.js', function () { return !!window.RonnaScenes; }).then(function () {
      if (!('IntersectionObserver' in window)) { els.forEach(mountOne); return; }
      state.sio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { mountOne(e.target); state.sio.unobserve(e.target); } });
      }, { rootMargin: '400px 0px' });
      els.forEach(function (el) { state.sio.observe(el); });
    });
  }

  /* ---------------- shared blocks (linked, never copied) ---------------- */
  function mountBlocks(root, Cat, opts, state) {
    var kind = opts.categories || 'deck';
    loadCSS('scenes/scenes.css'); loadCSS('shared/groups.css');
    var deps = [loadJS('pics/pics.js', function () { return !!window.RonnaPics; }),
      loadJS('scenes/scenes.js', function () { return !!window.RonnaScenes; }),
      loadJS('shared/groups.js', function () { return !!window.RonnaGroups; })];
    loadCSS('portfolio/block.css');
    deps.push(loadJS('portfolio/block.js', function () { return !!(window.RonnaBlocks && RonnaBlocks.portfolio); }));
    if (opts.process === 'path') { loadCSS('path/block.css'); deps.push(loadJS('path/block.js', function () { return !!(window.RonnaBlocks && RonnaBlocks.path); })); }
    if (kind !== 'grid') { loadCSS(kind + '/block.css'); deps.push(loadJS(kind + '/block.js', function () { return !!(window.RonnaBlocks && RonnaBlocks[kind]); })); }
    // opts.koinot: extra star-dust scenes after the services, e.g. ['soha','portfolio','jarayon']
    if (opts.koinot && kind !== 'koinot') { loadCSS('koinot/block.css'); deps.push(loadJS('koinot/block.js', function () { return !!(window.RonnaBlocks && RonnaBlocks.koinot); })); }
    if (opts.koinot || kind === 'koinot') deps.push(catReady);
    deps[0].then(function () { paintPics(root); });
    Promise.all(deps).then(function () {
      var RB = window.RonnaBlocks || {};
      var slot = root.querySelector('[data-rb-slot="cats"]');
      if (kind !== 'grid' && RB[kind]) {
        try {
          var o = Object.assign({ intro: false, head: false, rest: false, overview: false, heading: "Что мы делаем", eyebrow: "Услуги" }, opts.blockOpts || {});
          var host = document.createElement('div'); host.className = 'rb-slot__host'; slot.appendChild(host);   // some blocks replace their host element
          state.cat = RB[kind].mount(host, o); slot.classList.add('rb-slot--on'); slot.setAttribute('data-kind', kind);
        } catch (err) { console.warn('RonnaBody: category block failed', kind, err); }
      }
      if (opts.koinot && RB.koinot && slot) {
        try { var kh = document.createElement('div'); kh.className = 'rb-slot__host rb-koi-host'; slot.appendChild(kh); state.koi = RB.koinot.mount(kh, { sahna: opts.koinot }); } catch (err) { console.warn('RonnaBody: koinot failed', err); }
      }
      var steps = root.querySelector('#jarayon .rb-steps');
      if (opts.process === 'path' && RB.path && steps) {
        try {
          var pw = document.createElement('div'); pw.className = 'rb-path-host';
          steps.parentNode.insertBefore(pw, steps);
          state.path = RB.path.mount(pw, { head: false, steps: PATH_STEPS, top: opts.processTop || 0 });
          PATH_WORDS.forEach(function (w) { [].forEach.call(pw.querySelectorAll(w[0]), function (el) { el.innerHTML = w[1]; }); });
          steps.remove(); root.querySelector('#jarayon').classList.add('rb-sec--path');
          var jl = root.querySelector('#jarayon .rb-lead'); if (jl) jl.textContent = "Besh bosqich: har birida natija, mas'uliyat va sizning ishtirokingiz aniq belgilanadi.";
        } catch (err) { console.warn('RonnaBody: path block failed', err); }
      }
      var ps = root.querySelector('[data-rb-slot="portfolio"]');
      if (RB.portfolio && ps) { try { var ph = document.createElement('div'); ph.className = 'rb-slot__host'; ps.appendChild(ph); state.port = RB.portfolio.mount(ph, { head: false }); ps.classList.add('rb-slot--on'); } catch (err) { console.warn('RonnaBody: portfolio block failed', err); } }
      if (opts.forma === 'yulduz') { loadCSS('stars/block.css'); loadJS('stars/block.js', function () { return !!window.RonnaYulduz; }).then(function () { if (window.RonnaYulduz) RonnaYulduz.forma(root.querySelector('#aloqa')); }); }
      document.dispatchEvent(new CustomEvent('ronna:body-ready'));
    });
  }

  /* ---------------- search field for the opening ---------------- */
  function norm(s) { return String(s || '').toLowerCase().replace(/[‘’ʻʼ`´]/g, "'").replace(/\s+/g, ' ').trim(); }
  function find(el, o) {
    o = o || {};
    if (window.RonnaBlocks && RonnaBlocks.search) return RonnaBlocks.search.mount(el, o);
    // ronna-b's real search replaces this stand-in as soon as its files (and the catalog) are in
    var real = null, gone = false;
    loadCSS('scenes/scenes.css'); loadCSS('shared/groups.css'); loadCSS('search/block.css');
    Promise.all([catReady, loadJS('pics/pics.js', function () { return !!window.RonnaPics; }), loadJS('scenes/scenes.js', function () { return !!window.RonnaScenes; }),
      loadJS('shared/groups.js', function () { return !!window.RonnaGroups; }), loadJS('search/block.js', function () { return !!(window.RonnaBlocks && RonnaBlocks.search); })])
      .then(function () {
        if (gone || !(window.RonnaBlocks && RonnaBlocks.search)) return;
        var typed = (el.querySelector('input') || {}).value || '';
        el.classList.remove('rb-find'); el.innerHTML = '';
        try { real = RonnaBlocks.search.mount(el, o); if (typed && real.search) real.search(typed); } catch (err) { console.warn('RonnaBody: search block failed', err); }
      });
    el.classList.add('rb-find');
    el.innerHTML = "<form class=\"rb-find__f\" role=\"search\"><label class=\"rb-sr\" for=\"rb-q\">Что вам нужно?</label>" +
      '<input id="rb-q" type="search" autocomplete="off" placeholder="' + esc(o.placeholder || "Sizga nima kerak? Masalan: onlayn do'kon") + '">' +
      '<button class="rn-btn rn-btn--primary rn-btn--sm" type="submit">Topish</button></form><ul class="rb-find__r" hidden></ul>';
    var inp = el.querySelector('input'), list = el.querySelector('.rb-find__r'), hits = [];
    function index() {
      var Cat = window.RonnaCatalog; if (!Cat) return [];
      if (find._ix) return find._ix;
      var where = {}, ix = [];
      Cat.groups.forEach(function (g) {
        ix.push({ g: g.id, t: g.title, s: g.lead, k: norm([g.title, g.short, g.lead, g.term].join(' ')) });
        (g.sections || []).forEach(function (s) { (s.items || []).forEach(function (id) { if (!where[id]) where[id] = g.id; }); });
      });
      Object.keys(Cat.items || {}).forEach(function (id) {
        var it = Cat.items[id]; if (!where[id]) return;
        ix.push({ g: where[id], item: id, t: it.title, s: it.line, k: norm([it.title, it.line, it.term, (it.ex || []).join(' '), ((Cat.synonyms || {})[id] || []).join(' ')].join(' ')) });
      });
      return (find._ix = ix);
    }
    function search(q) {
      q = norm(q); if (q.length < 2) return [];
      var words = q.split(' ').filter(function (w) { return w.length > 1; });
      return index().map(function (r) {
        var sc = 0; words.forEach(function (w) { var stem = w.length > 5 ? w.slice(0, w.length - 2) : w; if (r.k.indexOf(stem) >= 0) sc += r.k.indexOf(stem) < 40 ? 3 : 1; });
        if (norm(r.t).indexOf(q) >= 0) sc += 4;
        return { r: r, sc: sc };
      }).filter(function (x) { return x.sc > 0; }).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 5).map(function (x) { return x.r; });
    }
    function show() {
      hits = search(inp.value);
      list.hidden = !inp.value.trim();
      list.innerHTML = hits.length ? hits.map(function (h, i) { return '<li><button type="button" data-i="' + i + '"><b>' + esc(h.t) + '</b><span>' + esc(h.s) + '</span></button></li>'; }).join('')
        : '<li class="rb-find__none">Aniq mos topilmadi. <button type="button" data-ask>Vazifangizni yozing ' + ARR + '</button></li>';
    }
    function go(h) { list.hidden = true; if (h) open(h.g, h.item); else if (window.prefillAriza) prefillAriza('', inp.value.trim()); }
    catReady.then(function () { if (inp.value) show(); });
    inp.addEventListener('input', show);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Escape') { list.hidden = true; } });
    el.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); if (!inp.value.trim()) { inp.focus(); return; } show(); go(hits[0]); });
    list.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; go(b.hasAttribute('data-ask') ? null : hits[+b.getAttribute('data-i')]); });
    document.addEventListener('click', function (e) { if (!el.contains(e.target)) list.hidden = true; });
    return { destroy: function () { gone = true; if (real && real.destroy) real.destroy(); el.innerHTML = ''; } };
  }

  /* ---------------- mount ---------------- */
  /* the solutions page: the client's own sentences, large, one under another; a tap opens the answer. No pictures, no cards. */
  function talk(root) {
    var ul = root.querySelector('.rb-probs'); if (!ul) return;
    var d = document.createElement('div'); d.className = 'rb-talk';
    d.innerHTML = PROBLEMS.map(function (p, i) { return '<details name="rb-talk"' + (i ? '' : ' open') + '><summary>' + p[0] + '</summary><div><p>' + p[1] + '</p><a href="#yonalish/' + p[2] + '" data-open="' + p[2] + '"><span data-rb-title="' + p[2] + "\">Подробнее</span> " + ARR + '</a></div></details>'; }).join('');
    ul.replaceWith(d); var l = root.querySelector('#muammolar .rb-lead'); if (l) l.textContent = 'Vaziyatni tanlang va tavsiya etiladigan yechimni ko\'ring.'; var h = root.querySelector('#muammolar h2'); if (h) h.textContent = 'Qanday vazifalarni hal qilamiz';
  }
  function state_page(r) { return r.getAttribute('data-page') === 'xizmatlar'; }
  function mount(el, opts) {
    opts = opts || {};
    var root = document.createElement('div'); root.className = 'rb-body'; if (opts.page) root.setAttribute('data-page', opts.page);
    root.innerHTML = staticHTML();
    el.innerHTML = ''; el.appendChild(root);
    // owner, 22 Dec evening: the landing is simple (services, products, form); the rest opens as its own page (../../batafsil)
    var SHOW = { bosh: ['xizmatlar', 'aloqa'], xizmatlar: ['barcha', 'aloqa'], portfolio: ['portfolio', 'aloqa'], yechim: ['muammolar', 'aloqa'], jarayon: ['jarayon', 'xarid', 'kafolat', 'natija', 'aloqa'], savollar: ['savollar', 'aloqa'] }[opts.page || 'bosh'];
    [].forEach.call(root.querySelectorAll('.rb-sec'), function (s) { if (SHOW.indexOf(s.id) < 0) { s.hidden = true; s.style.display = 'none'; } });
    if (opts.page === 'yechim') talk(root);
    if (opts.page === 'xizmatlar') { root.querySelector('#barcha h2').textContent = 'Barcha xizmatlar'; root.querySelector('#barcha .rb-k').textContent = "Услуги"; root.querySelector('#barcha .rb-lead').textContent = "Yo'nalishni tanlang: ichida yechimlar va misollar keltirilgan."; }
    if (opts.page === 'jarayon') root.insertBefore(root.querySelector('#jarayon'), root.querySelector('#xarid'));
    if (!opts.page && window.RonnaPage) { var mo = document.createElement('p'); mo.className = 'rb-morelink'; mo.innerHTML = '<a href="' + RonnaPage('xizmatlar') + '">Barcha xizmatlar ' + ARR + '</a>'; root.querySelector('#xizmatlar').appendChild(mo); }
    var state = {};
    wireForm(root, state);
    wireMotion(root, state, opts);
    wireScenes(root, state);
    copyReady.then(function () {
      [].forEach.call(root.querySelectorAll('[data-rb-cta]'), function (el) { el.textContent = ctaWord(); });
      if (!sloganSet && window.RonnaCopy && RonnaCopy.slogan) api.slogan = RonnaCopy.slogan, sloganSet = false;
      var fn = root.querySelector('.rb-foot__nav'); if (fn) fn.innerHTML = navList().map(function (s) { return '<a href="' + esc(s.href || '#' + s.id) + '">' + esc(s.label) + '</a>'; }).join('');
    });
    state.onTheme = function () { rethemePics(root); };
    document.addEventListener('ronna:theme', state.onTheme);
    catReady.then(function () {
      var Cat = window.RonnaCatalog; if (!Cat) return;
      fillCatalog(root, Cat);
      if (state.watch) state.watch(); else [].forEach.call(root.querySelectorAll('.rb-rv'), function (e) { e.classList.add('in'); });
      mountBlocks(root, Cat, opts, state);
    });
    return {
      el: root,
      destroy: function () {
        document.removeEventListener('ronna:theme', state.onTheme);
        if (state.cat && state.cat.destroy) state.cat.destroy();
        if (state.port && state.port.destroy) state.port.destroy();
        if (state.path && state.path.destroy) state.path.destroy();
        if (state.sio) state.sio.disconnect(); (state.scenes || []).forEach(function (a) { a.destroy(); });
        if (state.io) state.io.disconnect(); if (state.so) state.so.disconnect();
        document.removeEventListener('click', state.onClick); removeEventListener('scroll', state.onScroll);
        root.remove();
      }
    };
  }

  var api = { mount: mount, find: find, version: '1.2.0' };
  Object.defineProperty(api, 'sections', { enumerable: true, get: navList });
  Object.defineProperty(api, 'slogan', {
    enumerable: true,
    get: function () { return slogan; },
    set: function (v) { sloganSet = true; slogan = String(v || ''); [].forEach.call(document.querySelectorAll('[data-rb-slogan]'), function (el) { el.textContent = slogan; el.hidden = !slogan; }); }
  });
  window.RonnaBody = api;
})();
