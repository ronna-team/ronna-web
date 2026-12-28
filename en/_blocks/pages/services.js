/* Ronna block: pages/services (owner's yes, 2026-12-24): thirteen services (digital marketing added 2026-12-25, IT specialists 2026-12-27): our main work (web, mobile, ERP and CRM; HRM was removed 2026-12-25) comes first under its own name. The only source for the new home and for /services/<slug>/.
   ich: [name, one plain sentence, view]; view = ['tur', drawing, product, step?] (../tur) or ['ek', scene] (../ekran). Load after service-types/texts.js and service-types/home-scene.js, before xona/block.js. */
(function () {
  'use strict';
  var T = window.RonnaTur || { fayl: {}, matn: {} }, Y = window.RonnaYangi = {};   // on the home the living screens are not loaded
  Y.yon = ["Advice", "Build", "Make it smart", "Run reliably", "Find customers", "Team extension"];
  Y.X = [
    { id: 'veb', slug: 'web', y: 1, nom: "Web and mobile", gap: "Websites, online stores, iPhone and Android apps and more.", uy: ['veb', 0], tel: ['mobil', 1], ich: [
      ["MVP for startups", "We start with the most essential part to test the idea.", ['ek', 'h-startap']],
      ["Online store", "Choosing, payment and delivery in one place.", ['ek', 'veb']],
      ["Mobile app", "For iPhone and Android, with the most needed action on the first screen.", ['ek', 'mobil']],
      ["Delivery", "Customer and courier see the same order on the map.", ['ek', 'n-kuryer']],
      ["Marketplace", "Many sellers on one platform, each with their own account.", ['ek', 'n-market']],
      ["Booking", "Customers choose a free place and time themselves.", ['ek', 'n-bron']],
      ["Company website", "Who you are, what you do and how to reach you, in one place.", ['ek', 'veb']],
      ["SaaS platform", "Many companies use your software by subscription.", ['ek', 'n-yuk']],
      ["Desktop software", "For Windows, macOS and Linux, works even when the internet is down.", ['ek', 'tizim']],
      ["Games", "Games and game-like apps for phone, browser and computer.", ['ek', 'mobil']]] },
    { id: 'erp', y: 1, nom: "ERP and CRM", gap: "Customers, sales, warehouse and finance in one system.", uy: ['erp', 1], af: 'crm', ich: [
      ["CRM", "See what stage each customer and deal is at.", ['ek', 'n-crm']],
      ["ERP", "Sales, purchasing, warehouse and finance work in one database.", ['ek', 'tizim']],
      ["Warehouse", "See which box is on which shelf and the shortest way to it.", ['ek', 'n-ombor']],
      ["Education", "Inquiries, groups, payments and live lessons in one place.", ['ek', 'h-oquv']],
      ["Electronic documents", "Approval and signing go without paper.", ['ek', 'n-edo']],
      ["HRM", "Staff, attendance, leave and pay in one system.", ['ek', 'x-kadr']],
      ["Finance and accounting", "Income, expenses, debts and budget are clear every day.", ['ek', 'x-hisob']],
      ["Logistics", "Cargo, vehicle and driver are tracked from start to finish.", ['ek', 'n-kuryer']],
      ["Projects and tasks", "Everyone sees who has to finish what and when.", ['ek', 'n-reja']],
      ["Workflows", "Requests and documents go to the right person in order, on their own.", ['ek', 'n-jarayon']]] },
    { id: 'uiux', y: 1, nom: "UI/UX design", gap: "Website and app screens become clear, and people do not get lost.", uy: ['uiux', 0], ich: [
      ["Mobile design", "The most needed action sits within reach of the thumb.", ['ek', 'mobil']],
      ["Web design", "Screens become clear, and people do not get lost.", ['ek', 'dizayn']],
      ["User tracking", "See where people stop and what they are looking for.", ['ek', 'n-sinov']],
      ["Redesign", "Extra fields go, and the task is finished on one screen.", ['tur', 'uiux', 0]],
      ["Design system", "Every page has the same style, and new ones are built faster.", ['ek', 'n-uslub']],
      ["Branding", "Website, app and screens come to one style.", ['ek', 'h-dizayn']],
      ["3D", "A product, logo or scene is shown in volume and turns on every side.", ['ek', 'dizayn']],
      ["Animation", "Motion leads the eye to the right place and explains the work.", ['ek', 'n-uslub']]] },
    { id: 'marketing', y: 4, nom: "Digital marketing", gap: "SMM, SEO and advertising: customers find you online and choose you.", uy: ['tahlil', 0], ich: [
      ["Instagram", "Page, posts, reels and stories follow one style.", ['ek', 'n-mkt'], 'SMM'],
      ["Facebook", "Ongoing dialogue through a page, group and ads.", ['ek', 'n-mkt']],
      ["YouTube", "Channel, long videos and shorts are prepared from idea to release.", ['ek', 'n-mkt']],
      ["Telegram", "Direct contact with customers through a channel, group and bot.", ['ek', 'n-mkt']],
      ["TikTok", "Reach new people with short, lively videos.", ['ek', 'n-mkt']],
      ["SEO", "We optimize your website for Google and Yandex search.", ['ek', 'n-mkt'], "SEO and advertising"],
      ["Map presence", "Address, hours and reviews are correct on Google and Yandex maps.", ['ek', 'n-xarita']],
      ["Targeted ads", "The ad is shown to exactly the people who suit you.", ['ek', 'n-mkt']],
      ["Search ads", "Your ad appears when a customer searches for your service.", ['ek', 'n-mkt']],
      ["Marketing strategy", "Who to reach, where and with what is clear in advance.", ['ek', 'n-mkt'], "Strategy and content"],
      ["Content and video", "Text, photos, design and video are made by one team.", ['ek', 'h-dizayn']],
      ["Dubbing and translation", "Videos and texts sound natural in another language too.", ['ek', 'n-mkt']],
      ["Email and SMS", "The right offer reaches the customer on time.", ['ek', 'n-mkt'], "Ongoing contact"],
      ["Automation", "The next message goes out based on the customer's step.", ['ek', 'n-mkt']]] },
    { id: 'uy', slug: 'home-design', y: 1, nom: "Home design", gap: "See the room, house and yard in 3D before construction.", uy: ['uiux', 2], af: 'uy', ich: [
      ["Interior", "See the room, furniture and colors before the renovation.", ['tur', 'uiux', 2]],
      ["Exterior", "The look and materials of the house exterior.", ['tur', 'uiux', 3]],
      ["Landscape", "A plan of the yard, garden and paths.", ['tur', 'uiux', 4]],
      ["Evening lighting", "Know in advance how the house will look lit up in the evening.", ['tur', 'uiux', 3, 4]]] },
    { id: 'integratsiya', slug: 'integration', y: 1, nom: "Integration", gap: "Your current software stays, and data moves between the programs on its own.", uy: ['ulash', 0], ich: [
      ["1C integration", "Sales, stock and invoices are not entered twice.", ['ek', 'h-ulash']],
      ["Banks and payment systems", "Bank statements and accounts are matched automatically.", ['ek', 'n-tolov']],
      ["Telegram, SMS and calls", "The right message reaches the customer on time.", ['tur', 'ulash', 2]],
      ["API", "Website, till and warehouse talk through one shared channel.", ['ek', 'backend']]] },
    { id: 'ai', y: 2, nom: "Artificial intelligence", gap: "AI does the repetitive work, the decision stays with you.", uy: ['video', 0], ich: [
      ["AI for the whole company", "We hand the repetitive work of your departments to AI. The system is built to order for your company.", ['ek', 'x-agent'], "Custom-built AI"],
      ["AI for sales", "We build a system around your sales that answers customers and processes their orders.", ['ek', 'x-chat']],
      ["AI for phone calls", "We build to order a system that answers calls and passes hard questions to an employee.", ['ek', 'x-operator']],
      ["AI for accounting", "We build a system around your accounting that matches documents with payments and shows errors.", ['ek', 'x-hisob']],
      ["AI for HR", "We build a system to your requirements that helps choose candidates and train new employees.", ['ek', 'x-kadr']],
      ["End-to-end process", "AI handles repetitive work in any department from start to finish. A person only approves.", ['ek', 'h-avto'], "AI automation"],
      ["Software connections", "Works with 1C, CRM, banks and Telegram on its own.", ['ek', 'x-ulan']],
      ["Video stream analysis", "Recognizes and analyzes people, cars, objects and movement in live video.", ['navbat', ['koz', 'yolkam'], ['koz', 'chorraha'], ['ek', 'x-yol']], "AI video systems"],
      ["Video control center", "Watches many cameras on one screen and spots danger on its own.", ['devor', 'turargoh', 'ofis', 'oqim', 'meva']],
      ["Factory, shop and transport", "Sees the worker in a danger zone, the shopper at the shelf and the passenger on board.", ['devor', 'ishchi', 'dokon', 'avtobus']],
      ["Healthcare", "An assistant for doctors and patients, from reception to diagnosis.", ['ek', 'x-rentgen'], "Other industries"],
      ["Agriculture", "A farmer's assistant for planting, irrigation, livestock and harvest.", ['ek', 'x-dala']],
      ["Company knowledge base", "An employee asks, AI finds the answer in company documents.", ['ek', 'h-tahlil'], "Documents, voice and forecasts"],
      ["Document reading", "Reads data from photos and PDFs and enters it into the system.", ['ek', 'n-edo']],
      ["Voice analysis", "Picks out the key points from call and meeting recordings.", ['ek', 'x-operator']],
      ["Forecasting", "Estimates demand and risk in advance from past data.", ['ek', 'malumot']],
      ["Image and video creation", "AI prepares images, video and voice for ads and products.", ['ek', 'h-dizayn'], "Creation and deployment"],
      ["AI on your server", "The AI model runs on your internal server, and data does not leave it.", ['ek', 'h-server']]],
      bosh: [[7, ['koz', 'yolkam']], [0], [1], [2], [5], [8]] },
    { id: 'data', y: 2, nom: "Data and analytics", gap: "Scattered numbers become one clear answer.", uy: ['tahlil', 0], ich: [
      ["Data analytics and BI", "Sales, costs and profit on one page for the manager.", ['ek', 'malumot']],
      ["Data warehouse (DWH)", "Data from every system and file is cleaned and brought into one warehouse.", ['ek', 'n-dwh']],
      ["Data engineering", "Data flows from source to warehouse on its own, and errors show up at once.", ['ek', 'h-ulash']],
      ["Data science", "Churn, demand, pricing and risk are calculated with models.", ['ek', 'h-tahlil']],
      ["Data governance", "Every metric has an owner, a definition and clear access rights.", ['ek', 'xavfsizlik']],
      ["Questions and answers", "You ask a simple question and get a number in reply.", ['ek', 'h-tahlil']],
      ["Branch map", "See at once which city is ahead and which is behind.", ['ek', 'n-xarita']],
      ["Ad analytics", "See which ad brought the customer.", ['ek', 'n-mkt']],
      ["Big data", "Even very large data is quickly collected, cleaned and calculated.", ['ek', 'n-dwh']],
      ["Real-time reports", "The screen shows the numbers as they are right now.", ['ek', 'malumot']],
      ["Forecasting", "Next month's sales, demand and costs are estimated in advance.", ['ek', 'h-tahlil']]] },
    { id: 'himoya', slug: 'security', y: 3, nom: "Cybersecurity", gap: "We find and close weak points before an outsider does.", uy: ['himoya', 0], ich: [
      ["Attack protection", "Fake requests are blocked, real customers carry on.", ['ek', 'x-hujum']],
      ["Antifraud", "A suspicious payment is held and checked with the customer.", ['ek', 'h-qalqon']],
      ["Access control", "Outsiders are stopped, and everyone sees only their own work.", ['ek', 'xavfsizlik']],
      ["Security audit", "Weak points are mapped and closed one by one.", ['ek', 'n-kodx']],
      ["Risk management", "It becomes clear which risk to close first.", ['ek', 'xavfsizlik']],
      ["Compliance", "The system is checked and adapted to legal and industry requirements.", ['ek', 'h-audit']],
      ["24/7 monitoring", "Suspicious activity is watched day and night, and the person in charge is alerted.", ['ek', 'infra']]] },
    { id: 'devops', y: 3, nom: 'DevOps', gap: "Updates go out in order, servers are monitored.", uy: ['devops', 0], ich: [
      ["Servers", "A faulty server is replaced while the site keeps running.", ['ek', 'h-server']],
      ["CI/CD", "A new version is tested, then opened to a few customers first.", ['ek', 'n-reliz']],
      ["Load scaling", "When customers grow, servers scale up on their own.", ['ek', 'n-yuk']],
      ["Monitoring", "A fault is seen before the customer notices it.", ['ek', 'infra']],
      ["Network", "The connection between branches is protected.", ['ek', 'n-tarmoq']],
      ["Docker and Kubernetes", "The software runs the same way on any server.", ['ek', 'n-yuk']],
      ["Database management", "The database runs fast, and a backup is always ready.", ['ek', 'n-baza']],
      ["System migration", "The system moves to a new server or cloud step by step.", ['ek', 'n-eski']]] },
    { id: 'yordam', slug: 'support', y: 3, nom: "Support", gap: "We stay by your side after the system goes live.", uy: ['yordam', 0], ich: [
      ["Legacy upgrade", "The software is updated, your data stays in place.", ['ek', 'n-eski']],
      ["Performance tuning", "Slow queries are found and made faster.", ['ek', 'n-baza']],
      ["Testing", "We find and fix errors before customers do.", ['ek', 'sifat']],
      ["Technical support", "You ask, we find the problem and solve it.", ['tur', 'yordam', 0, 3]]] },
    { id: 'mutaxassis', slug: 'specialists', y: 5, nom: "IT specialists", gap: "We add the right specialist to your team, or give you a whole team.", uy: ['konsalt', 0], ich: [
      ["Staff augmentation", "The specialist you need joins your team and works to your plan.", ['ek', 'x-kadr']],
      ["Dedicated team", "Developers, a tester, a designer and a lead work only on your project.", ['ek', 'tizim']],
      ["Project outsourcing", "You set the task, and we do everything from analysis to launch.", ['ek', 'n-reja']],
      ["Technical lead", "An experienced lead runs the architecture, the quality and the team's work.", ['ek', 'h-audit']]] },
    { id: 'konsalting', slug: 'consulting', y: 0, nom: "IT consulting", gap: "We study your business and show clearly where to start.", uy: ['konsalt', 0], ich: [
      ["System audit", "Extra steps are found and the process gets shorter.", ['ek', 'h-audit']],
      ["Digitalization plan", "The most useful work comes first, the rest follows.", ['ek', 'n-reja']],
      ["Business analysis", "See where work gets stuck.", ['ek', 'n-jarayon']],
      ["Company map", "See which work is manual and which is in a system.", ['tur', 'konsalt', 0, 1]]] }
  ];
  // any view in a host: ['tur', drawing, product, step] | ['ek', scene] | ['koz', clip]; -> { play, pause, destroy }
  var EKF = ['block', 'block2', 'block3', 'block4', 'malumot', 'block5', 'malumot2', 'malumot3', 'block6', 'block7', 'block8', 'block9', 'block10', 'block11', 'block12', 'block13', 'block14'], ekk = null, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = document.createElement('style'); st.textContent = '.yr{cursor:default}.yr.tu-uy:hover{box-shadow:none}.yr-ek{overflow:visible;border-radius:0;inset:var(--ryr,5%)}.yr-koz{border-radius:inherit}.yr-koz .kz{display:block;height:100%;border-radius:0}.yr-koz .kz-v{height:100%;aspect-ratio:auto}.yr-koz .kz-a{position:absolute;left:3.500%;right:auto;bottom:4%;max-width:min(76%,520px);padding:0;border:0;display:block;overflow:visible}.yr-koz .kz-k,.yr-koz .kz-l{display:none!important}.yr-koz .kz-s{min-height:0;padding:12px 16px;border-radius:12px;background:rgba(9,10,12,.82);color:#fff;font-size:clamp(14px,1.1vw,18px)}.yr-koz .kz-s.r{background:#E10014;color:#fff}' +
    '.yo{display:inline-block;flex:none;width:18px;height:18px;vertical-align:-4px}.yo svg{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round;animation:yo 1.5s infinite}@keyframes yo{0%,30%{transform:none;animation-timing-function:cubic-bezier(.5,0,.9,.5)}48%{transform:translateX(5px);animation-timing-function:ease-out}62%{transform:translateX(1px);animation-timing-function:ease-in}74%{transform:translateX(3.5px);animation-timing-function:ease-out}90%,100%{transform:none}}@media (prefers-reduced-motion:reduce){.yo svg{animation:none}}' +
    '.yr-nv,.yr-nv>div{position:absolute;inset:0;border-radius:inherit}.yr-nv>div{opacity:0;transition:opacity .6s;background:#DEDBD4}.yr-nv>.on{opacity:1}.yr-dv.uch>div:first-child{grid-column:1/-1}.yr{--yl:#0B0B0C;--yd:#F2F1EE}' +
    '.yr-dv.tu-uy{position:absolute;inset:0;display:grid;background:none;overflow:visible;border-radius:0;box-shadow:none;grid-template:1fr 1fr auto/1fr 1fr;gap:10px}.yr-dv>div{position:relative;overflow:hidden;border-radius:14px;background:#111;box-shadow:0 0 0 0 #E10014;transition:box-shadow .3s}.yr-dv>div.on{box-shadow:0 0 0 3px #E10014}.yr-dv .kz,.yr-dv .kz-v{height:100%;width:100%;border-radius:0;aspect-ratio:auto}.yr-dv p{grid-column:1/-1;margin:0;display:flex;gap:14px;align-items:center;min-height:50px;padding:10px 18px;border-radius:14px;background:#0b0b0c;color:#fff;font-size:clamp(14px,1.1vw,17px);line-height:1.3}.yr-dv p b{flex:none}.yr-dv p.r{background:#E10014}@media (max-width:900px){.yr-dv{gap:6px}.yr-dv p{display:block;padding:10px 14px}.yr-dv p b{display:none}}'; document.head.appendChild(st);
  // the arrow in every button: it stays in place and taps forward (owner: no flying out and round)
  Y.ok = '<i class="yo" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M3 10h13M11 5l5 5-5 5"/></svg></i>';
  // four cameras at once: every one is watched, the line below tells what was seen
  function devor(L, v) {
    var h = document.createElement('div'), M = [], dead = false, want = false, n = -1, tm = 0; h.className = 'tu-uy yr yr-dv' + (v.length === 4 ? ' uch' : ''); h.innerHTML = v.slice(1).map(function () { return '<div></div>'; }).join('') + '<p aria-live="off"></p>'; L.appendChild(h); var p = h.querySelector('p');
    function xabar() { if (!M.length) return; n = (n + 1) % M.length; var k = v[n + 1], E = RonnaKoz.klip[k], l = M[n].kadr().L, s = l.some(function (x) { return x.s === 'r'; }) ? 'r' : l.some(function (x) { return x.s === 'y'; }) && E.soz.y ? 'y' : 'g'; p.className = s; p.innerHTML = '<b>' + E.kam + '</b>' + (E.soz[s] || E.soz.g); [].forEach.call(h.children, function (d, i) { d.classList.toggle('on', i === n); }); }
    T.bir('koz/block').then(function () { if (dead) return; M = v.slice(1).map(function (k, i) { return RonnaKoz.mount(h.children[i], { klip: k, mini: true, yoz: true, still: RM }); }); if (want) M.forEach(function (m) { m.play(); }); setTimeout(xabar, 500); });
    return { play: function () { want = true; M.forEach(function (m) { m.play(); }); if (!tm && !RM) tm = setInterval(xabar, 1500); }, pause: function () { want = false; clearInterval(tm); tm = 0; M.forEach(function (m) { m.pause(); }); }, destroy: function () { dead = true; clearInterval(tm); M.forEach(function (m) { m.destroy(); }); h.remove(); } };
  }
  // several views one after another in one place
  function navbat(L, v, o) {
    var h = document.createElement('div'), J = null, n = -1, tm = 0, want = false; h.className = 'yr-nv'; L.appendChild(h);
    function kel() { n = (n + 1) % (v.length - 1); var eski = J, e = document.createElement('div'); h.appendChild(e); var w = v[n + 1]; e.setAttribute('data-t', w[0]); J = Y.rasm(e, w, o); J.e = e; if (want) J.play(); requestAnimationFrame(function () { requestAnimationFrame(function () { e.className = 'on'; }); }); if (eski) setTimeout(function () { eski.destroy(); eski.e.remove(); }, 700); }
    kel(); return { play: function () { want = true; J.play(); if (!tm && !RM) tm = setInterval(kel, 8400); }, pause: function () { want = false; clearInterval(tm); tm = 0; J.pause(); }, destroy: function () { want = false; clearInterval(tm); J.destroy(); h.remove(); } };
  }
  Y.rasm = function (L, v, o) {
    o = o || {}; if (v[0] === 'navbat') return navbat(L, v, o); if (v[0] === 'devor') return devor(L, v); if (v[0] === 'tur') return (Y.jonli || T.uyga)(L, v[1], { m: v[2], q: v[3], ms: o.tez ? 1300 : v[3] ? 5600 : 3600, oq: 1 });
    var h = document.createElement('div'), M = null, dead = false, want = false, koz = v[0] === 'koz'; h.className = 'tu-uy yr jonli ' + (koz ? 'yr-koz' : 'yr-ek'); L.appendChild(h);
    (koz ? T.bir('koz/block') : ekk = ekk || EKF.reduce(function (p, f) { return p.then(function () { return T.bir('screens/' + f); }); }, Promise.resolve())).then(function () {
      if (dead) return; M = koz ? RonnaKoz.mount(h, { klip: v[1], katta: innerWidth > 900 && !o.kichik, still: RM }) : RonnaEkran.mount(h, { scene: RonnaEkran.id(v[1]), still: RM, boshi: o.tez ? .3 : 0, tez: o.tez ? 1.9 : 1 }); if (want && M.play) M.play(); });
    return { play: function () { want = true; if (M && M.play) M.play(); }, pause: function () { want = false; if (M && M.pause) M.pause(); }, destroy: function () { dead = true; if (M && M.destroy) M.destroy(); h.remove(); } };
  };
  /* the admin panel says which services are shown and in what order (shared/panel.js). Y.tartib: the order was changed there, so nobody here puts AI first. A hidden service keeps its page */
  var ALL = Y.X.slice(), P = window.RonnaPanel;
  if (P) {
    var slug = function (x) { return x.slug || x.id; }, S = P.services, pos = {}; S.forEach(function (s, i) { pos[s.id] = s.visible ? i : -1; });
    var kept = ALL.filter(function (x) { return pos[slug(x)] !== -1; }), was = kept.slice(), n = function (x) { var i = pos[slug(x)]; return i === undefined ? S.length : i; };
    var first = was.slice().sort(function (a, b) { return (b.id === 'ai') - (a.id === 'ai'); });   // our own order: AI first on the home, the lists as they are here
    kept.sort(function (a, b) { return n(a) - n(b); }); Y.tartib = kept.some(function (x, i) { return x !== first[i]; }); if (kept.length) Y.X = Y.tartib ? kept : was;
  }
  Y.top = function (id) { return ALL.filter(function (x) { return x.id === id; })[0]; };
  // drawings that have no page of their own in /tur/
  function q(n) { var a = []; while (n--) a.push({ nom: '' }); return a; }
  [['konsalt', 'oq', 4], ['devops', 'tun', 5], ['yordam', 'oq', 4], ['fraud', 'tun', 3]].forEach(function (d) { T.fayl[d[0]] = (T.fayl[d[0]] || []).concat(['service-types/' + d[0]]); T.matn[d[0]] = { nom: d[0], fon: d[1], uy: 0, mahsulotlar: [{ id: d[0], nom: d[0], qadamlar: q(d[2]) }] }; });

  var LIVE = /\/ronna-web\//.test(location.pathname);
  Y.vn = +document.documentElement.getAttribute('data-xiz') || 0;   // <html data-xiz="4">: which look the services have on this home (4 = Kino, as on site 6)
  /* the list under "Xizmatlar" in the top bar of the inner pages: every service with its own small icon (owner, 2026-12-27) */
  var BELGI = { veb: 'web', erp: 'erp', uiux: 'uiux', marketing: 'marketing', uy: 'uy', integratsiya: 'integ', ai: 'ai', data: 'data', himoya: 'himoya', devops: 'devops', yordam: 'yordam', mutaxassis: '', konsalting: 'maslahat' };
  var ODAMLAR = '<path class="f" d="M12.5 5.8A4.7 4.7 0 1 1 12.5 15.2A4.7 4.7 0 1 1 12.5 5.8Z"/><path class="f" d="M5.8 26.5C4.5 26.5 3.9 25.8 4.1 24.6C4.7 21 7.9 19 12.5 19S20.3 21 20.9 24.6C21.1 25.8 20.5 26.5 19.2 26.5Z"/><path class="q" d="M20 6.1A4.7 4.7 0 0 1 20 14.9"/><path class="q" d="M22.8 19.6C25.8 20.5 27.7 22.6 28 25.8"/>';   // a group of people, the same as in dust/icons.js
  Y.royxatMenyu = function (cur) { return Y.X.map(function (k) { return '<a href="' + Y.manzil(k.id) + '"' + (k === cur ? ' aria-current="page"' : '') + '>' + (!window.RonnaUI ? '' : BELGI[k.id] ? RonnaUI.svg(BELGI[k.id]) : RonnaUI.svg('odamlar').replace('></svg>', '>' + ODAMLAR + '</svg>')) + '<span>' + k.nom + '</span></a>'; }).join(''); };
  Y.manzil = function (id, k) { return (Y.ildiz || 'services/') + (Y.top(id).slug || id) + '/' + (k == null || k === '' ? '' : '#' + k); };
  // the home blocks ask RonnaTur for their list, sheets and addresses: here they get these services
  if (!window.RonnaTur) Y.rasm = function () { var none = function () { }; return { play: none, pause: none, destroy: none }; };
  if (T.uyga) {
    if (Y.vn && !/[?&]ekran/.test(location.search)) { var jim = function () { }; T.uyga = Y.rasm = function () { return { play: jim, pause: jim, destroy: jim }; }; }   // the services stand as dust signs: the earlier drawn screens are never loaded (owner, 2026-12-24)
    var uyga = T.uyga; Y.jonli = uyga;
    T.uyga = function (L, id) { var x = Y.top(id); if (!x) return uyga(L, id); var r = uyga(L, x.uy[0], { m: x.uy[1], af: x.af, q: x.tel ? 1 : 0, ms: x.tel ? 9e5 : x.uy[0] === 'yordam' ? 4200 : 3600 }); if (!L.lastChild || !x.tel || Y.vn) return r; L.lastChild.setAttribute('data-xiz', id);
      // site and phone together: the phone lies over the corner of the site
      var h = document.createElement('div'); h.className = 'yn-tel'; L.appendChild(h); var t = uyga(h, x.tel[0], { m: x.tel[1], ms: 4200, oq: 1 }); h.lastChild.setAttribute('data-xiz', id);
      return { play: function () { r.play(); t.play(); }, pause: function () { r.pause(); t.pause(); }, destroy: function () { r.destroy(); t.destroy(); h.remove(); } }; };
    T.royxat = function () { return Y.X.map(function (x) { return { id: 'tur-' + x.id, title: x.nom, short: x.nom, en: Y.yon[x.y], lead: x.gap, tag: x.nom, items: [], ekran: 'tur-' + x.id, eg: '', tur: x.ich.map(function (k, i) { return [String(i + 1), k[0]]; }) }; }); };
    T.manzil = function (id, k) { return Y.manzil(id, k); };
    addEventListener('click', function (e) {
      var t = e.target; if (!t.closest || e.button) return; var b = t.closest('[data-enter^="tur-"]'), h = t.closest('.tu-uy[data-xiz]'); if (!b && (!h || t.closest('a'))) return;
      var id = b ? b.getAttribute('data-enter').slice(4) : h.getAttribute('data-xiz'); if (!Y.top(id)) return; e.preventDefault(); e.stopImmediatePropagation();
      h = h || document.querySelector('#xizmatlar .tu-uy[data-xiz="' + id + '"]'); if (h) h.style.viewTransitionName = 'tu-rasm'; location.href = Y.manzil(id, b && b.getAttribute('data-item') || '');
    }, true);
  }
})();
