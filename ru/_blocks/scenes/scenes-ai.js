/* Ronna AI scenes — owner: ronna-b. Separate pack so scenes.js can be edited in parallel.
   Same contract as scenes.js: RonnaScenes.mount(el,{scene,autoplay,controls,start}) -> {play,pause,seek,destroy}.
   Scenes: assistant, llm, kontent, hamkor. Load AFTER scenes.js (+ scenes.css, scenes-ai.css).
   This file wraps window.RonnaScenes so mount()/mountAll()/names cover both packs. If scenes.js is not
   loaded yet, it waits for its 'ronna:scenes-ready' event. Also exposed alone as window.RonnaScenesAI. */
(function () {
  'use strict';
  if (window.RonnaScenesAI) return;
  var W = 560, H = 420;
  var reduceMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  /* ---------- helpers (same as scenes.js) ---------- */
  var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var seg = function (t, a, b) { return cl((t - a) / (b - a)); };
  var eo = function (x) { return 1 - Math.pow(1 - x, 3); };
  var eio = function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var back = function (x) { var c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  var lerp = function (a, b, k) { return a + (b - a) * k; };
  var pulse = function (t, a, b) { var k = seg(t, a, b); return Math.sin(k * Math.PI); };
  function tf(el, x, y, s, r, o) {
    el.style.transform = 'translate3d(' + (x || 0).toFixed(2) + 'px,' + (y || 0).toFixed(2) + 'px,0)' + (s != null && s !== 1 ? ' scale(' + s.toFixed(3) + ')' : '') + (r ? ' rotate(' + r.toFixed(2) + 'deg)' : '');
    if (o != null) el.style.opacity = o.toFixed(3);
  }
  function op(el, o) { el.style.opacity = o.toFixed(3); }
  function sx(el, k) { el.style.transform = 'scaleX(' + cl(k).toFixed(3) + ')'; }
  function txt(el, v) { if (el.__v !== v) { el.textContent = v; el.__v = v; } }
  function cls(el, c) { if (el.__c !== c) { el.setAttribute('class', c); el.__c = c; } }
  function type(el, s, k) { txt(el, k <= 0 ? '' : s.slice(0, Math.ceil(s.length * cl(k)))); }
  function track(keys, t) {
    if (t <= keys[0][0]) return keys[0];
    for (var i = 1; i < keys.length; i++) {
      if (t <= keys[i][0]) { var a = keys[i - 1], b = keys[i], k = eio((t - a[0]) / (b[0] - a[0])); return [t, lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; }
    }
    return keys[keys.length - 1];
  }
  var $ = function (root, s) { return root.querySelector(s); };
  var $$ = function (root, s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
  var CHECK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var LOCK = '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 015 0v2"/></svg>';
  var HAND = '<div class="hand"><svg viewBox="0 0 32 36" width="30" height="34"><path d="M11 3.5c1.7 0 3 1.3 3 3V16l1.2-.4c1.5-.4 3 .4 3.4 1.8l.2.6 1-.3c1.5-.4 3 .4 3.4 1.8l.2.5.7-.2c1.6-.4 3.2.6 3.5 2.2l.6 3.6c.6 3.6-.7 7.2-3.6 9.4H13.4c-1.2-1.6-6.4-8.6-7.3-10-1-1.5-.4-3.4 1.2-4 1-.4 2.1-.1 2.8.6l.9.9V6.5c0-1.7 1.3-3 3-3z" fill="#fff" stroke="#0B0B0C" stroke-width="1.6" stroke-linejoin="round"/></svg></div>';
  /* hand: keys [[t,x,y,opacity]], presses [t0,...] -> short squash at each press */
  function hand(el, keys, presses, t) {
    var p = track(keys, t), s = 1;
    presses.forEach(function (a) { s -= .14 * pulse(t, a, a + .035); });
    tf(el, p[1], p[2], s, 0, p[3]);
  }
  /* status dot: 0 idle, 1 working (spinner), 2 done (check) */
  function st(el, k, base) { cls(el, base + (k === 2 ? ' ok' : k === 1 ? ' run' : '')); }

  var S = {};

  /* ============================ ASSISTANT ============================
     Telegram-like chat: employee asks, assistant answers from HR data and files the request itself. */
  var AS_Q = "23–25-dekabrga ta'til olsam bo'ladimi?";
  var AS_ROWS = [['Ta\'til qoldig\'i tekshirildi', 'HR · 14 kun'], ['Ariza №312 yaratildi', '23–25 dek'], ['Rahbarga yuborildi', 'Tasdiq kutilmoqda'], ['Kalendarga qo\'shildi', 'Jamoa ko\'radi']];
  var AS_RT = [[.2, .27], [.44, .49], [.49, .7], [.72, .76]];
  S.assistant = {
    label: "AI yordamchi: xodim chatda so'raydi, yordamchi javob beradi va arizani o'zi rasmiylashtiradi",
    dur: 11000, still: .86,
    html: function () {
      var h = '<div class="rs-glow" style="left:0"></div>';
      h += '<div class="tg rs-card"><div class="tg-h"><i class="av"></i><b>Ronna yordamchi</b><small>bot · onlayn</small><span class="rs-demo">Demo</span></div><div class="tg-b">';
      h += '<div class="m me m1"><div class="tx">' + AS_Q + '</div><small>09:41 ✓✓</small></div>';
      h += '<div class="m bot m2"><div class="tx">Ha. Sizda <b>14 kun</b> ta\'til qolgan. Shu kunlarga ariza tayyorlaymi?</div><small>09:41</small></div>';
      h += '<div class="kb"><span class="k k1">Ha, tayyorla</span><span class="k k2">Keyinroq</span></div>';
      h += '<div class="m bot m3"><div class="tx">Ariza №312 rahbaringizga yuborildi. Tasdiqlasa, shu yerda yozaman.</div><small>09:42</small></div>';
      h += '<div class="m bot m4"><div class="tx"><em class="ck">' + CHECK + '</em>Rahbar tasdiqladi. Kalendarga qo\'shildi.</div><small>10:05</small></div>';
      h += '<div class="ty"><i></i><i></i><i></i></div>';
      h += '</div><div class="tg-in"><span class="it"></span><i class="snd"></i></div></div>';
      h += '<div class="act rs-card"><b class="hd">Yordamchi bajargan ishlar</b>';
      AS_ROWS.forEach(function (r, i) { h += '<div class="row" style="top:' + (40 + i * 38) + 'px"><i class="sd"></i><b>' + r[0] + '</b><small>' + r[1] + '</small></div>'; });
      h += "</div><div class=\"cal rs-card\"><b class=\"hd\">Декабрь</b><small class=\"sm\">Ta'til · Xodim A</small>";
      ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'].forEach(function (d, i) { h += '<small class="wd" style="left:' + (12 + i * 26) + 'px">' + d + '</small>'; });
      for (var r = 0; r < 2; r++) for (var c = 0; c < 7; c++) {
        var d = 15 + r * 7 + c, on = d >= 23 && d <= 25;
        h += '<b class="dd' + (on ? ' tv' : '') + (c > 4 ? ' we' : '') + '" style="left:' + (12 + c * 26) + 'px;top:' + (66 + r * 30) + 'px"><span>' + d + '</span></b>';
      }
      return h + '</div>' + HAND;
    },
    init: function (r) {
      return { tg: $(r, '.tg'), m1: $(r, '.m1'), m2: $(r, '.m2'), m3: $(r, '.m3'), m4: $(r, '.m4'), kb: $(r, '.kb'), k1: $(r, '.k1'), ty: $(r, '.ty'), tyd: $$(r, '.ty i'),
        it: $(r, '.tg-in .it'), snd: $(r, '.snd'), rows: $$(r, '.act .row'), sd: $$(r, '.act .sd'), act: $(r, '.act'), cal: $(r, '.cal'), tv: $$(r, '.dd.tv'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .94, .99);
      var ty = seg(t, .04, .15);
      txt(q.it, ty > 0 && ty < 1 ? AS_Q.slice(0, Math.ceil(AS_Q.length * ty)) : 'Xabar yozing…');
      cls(q.it, 'it' + (ty > 0 && ty < 1 ? ' on' : ''));
      cls(q.snd, 'snd' + (pulse(t, .15, .18) > .2 ? ' pr' : ''));
      var k1 = back(seg(t, .16, .2)) * rs; tf(q.m1, 16 * (1 - cl(k1)), 0, lerp(.9, 1, cl(k1)), 0, cl(k1));
      var tyOn = (t > .2 && t < .27) || (t > .47 && t < .52) || (t > .66 && t < .72);
      var tyY = t < .3 ? 70 : t < .6 ? 186 : 254;
      tf(q.ty, 0, tyY, 1, 0, tyOn && rs > .5 ? 1 : 0);
      q.tyd.forEach(function (d, i) { tf(d, 0, -3 * Math.max(0, Math.sin(t * 70 - i * .9)), 1); });
      var k2 = eo(seg(t, .27, .31)) * rs; tf(q.m2, 0, 10 * (1 - k2), 1, 0, k2);
      var kk = eo(seg(t, .31, .35)) * rs; tf(q.kb, 0, 6 * (1 - kk), 1, 0, kk * (1 - .55 * seg(t, .45, .5)));
      cls(q.k1, 'k k1' + (t > .42 && t < .9 ? ' on' : '') + (pulse(t, .415, .45) > .2 ? ' pr' : ''));
      var k3 = eo(seg(t, .52, .56)) * rs; tf(q.m3, 0, 10 * (1 - k3), 1, 0, k3);
      var k4 = eo(seg(t, .72, .76)) * rs; tf(q.m4, 0, 10 * (1 - k4), 1, 0, k4);
      // chat scrolls up once the 4th message arrives
      var scr = eio(seg(t, .7, .75)) * rs;
      [q.m1, q.m2, q.kb, q.m3, q.m4].forEach(function (m) { m.style.translate = '0 ' + (-36 * scr).toFixed(1) + 'px'; });
      q.ty.style.translate = '0 ' + (-36 * scr).toFixed(1) + 'px';
      AS_RT.forEach(function (w, i) {
        var s = t < w[0] || rs < .5 ? 0 : t < w[1] ? 1 : 2;
        st(q.sd[i], s, 'sd');
        var a = seg(t, w[0] - .02, w[0] + .02) * rs;
        tf(q.rows[i], 8 * (1 - a), 0, 1, 0, .3 + .7 * a);
      });
      q.sd.forEach(function (d, i) { if (d.__c && d.__c.indexOf('run') > 0) d.style.rotate = ((t * 4000 + i * 40) % 360).toFixed(0) + 'deg'; else d.style.rotate = '0deg'; });
      q.tv.forEach(function (c, i) { var k = seg(t, .74 + i * .02, .77 + i * .02) * rs; cls(c, 'dd tv' + (k > .5 ? ' on' : '')); tf(c, 0, 0, 1 + .18 * pulse(t, .74 + i * .02, .8 + i * .02)); });
      tf(q.act, 0, 3 * Math.sin(t * Math.PI * 2), 1);
      tf(q.cal, 0, -3 * Math.sin(t * Math.PI * 2 + 1.4), 1);
      hand(q.hand, [[.3, 300, 400, 0], [.35, 260, 300, 1], [.41, 73, 216, 1], [.47, 73, 216, 1], [.53, 150, 420, 0]], [.415], t);
    }
  };

  /* =============================== LLM ===============================
     A rough note becomes a finished official letter. The model runs on the company's own server. */
  var LL_N = [['yetkazib beruvchiga xat', 0], ['buyurtma 3 kun kechikdi', 1], ['shartnoma 7-band: jarima', 2], ['muloyim, lekin qat\'iy', 3]];
  var LL_P = [
    ['Hurmatli hamkor! 12-dekabrdagi buyurtmamiz kelishilgan muddatdan 3 kun kech yetkazildi.', .44, .56],
    ['Shartnomaning 7-bandiga ko\'ra, kechikish uchun jarima qo\'llanadi.', .56, .64],
    ['Keyingi yetkazib berishlar o\'z vaqtida bo\'lishini so\'raymiz.', .64, .72]];
  S.llm = {
    label: "Til modeli (LLM): qisqa qoralamadan tayyor rasmiy xat yozadi, kompaniya serverida ishlaydi",
    dur: 10500, still: .86,
    html: function () {
      var h = '<div class="rs-glow" style="left:180px"></div>';
      h += '<div class="note"><b class="hd">Qoralama</b><small class="sm">Rahbar eslatmasi</small>';
      LL_N.forEach(function (n, i) { h += '<div class="ln" style="top:' + (46 + i * 27) + 'px"><i></i><span>' + n[0] + '</span></div>'; });
      h += '</div><div class="req rs-card"><span class="it"></span><i class="snd"></i></div>';
      h += '<div class="srv rs-card"><div class="hd"><em>' + LOCK + '</em>Til modeli · LLM</div><small class="sm">Kompaniya serverida</small>';
      for (var i = 0; i < 18; i++) h += '<i class="bar" style="left:' + (14 + i * 9) + 'px"></i>';
      h += '<small class="ft">Ma\'lumot tashqariga chiqmaydi</small></div>';
      LL_N.forEach(function (n) { h += '<div class="chip">' + n[0].split(':')[0].split(' ').slice(0, 2).join(' ') + '</div>'; });
      h += '<div class="tabs"><span class="tb on">Xat</span><span class="tb">Hisobot</span><span class="tb">Qisqa</span></div>';
      h += '<div class="ltr"><small class="to">«Ta\'minot A» MChJ rahbariga</small><b class="sub"></b>';
      LL_P.forEach(function (p, i) {
        h += '<div class="sk" style="top:' + (92 + i * 58) + 'px"><i style="width:92%"></i><i style="width:84%;top:12px"></i><i style="width:60%;top:24px"></i></div>';
        h += '<div class="pp" style="top:' + (88 + i * 58) + 'px"></div>';
      });
      h += '<small class="sg">Hurmat bilan,<br>ta\'minot bo\'limi</small><svg class="sig" width="70" height="22"><path d="M2 16c8-12 12-12 14-4s6 5 10-3 8-5 10 2 10 2 14-5 8 3 18 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
      h += '<div class="stt"><span class="s0">Yozilmoqda…</span><span class="s1">' + CHECK + ' Tayyor · tekshirishga</span></div></div>';
      return h;
    },
    init: function (r) {
      return { ln: $$(r, '.note .ln'), hl: $$(r, '.note .ln i'), it: $(r, '.req .it'), snd: $(r, '.req .snd'), srv: $(r, '.srv'), bars: $$(r, '.srv .bar'), chips: $$(r, '.chip'),
        sub: $(r, '.ltr .sub'), sk: $$(r, '.ltr .sk'), pp: $$(r, '.ltr .pp'), sg: $(r, '.ltr .sg'), sig: $(r, '.ltr .sig'), s0: $(r, '.stt .s0'), s1: $(r, '.stt .s1'), ltr: $(r, '.ltr'), note: $(r, '.note'), tabs: $$(r, '.tabs .tb') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .94, .99), R = 'Rasmiy xat qilib ber', ty = seg(t, .03, .11);
      txt(q.it, ty > 0 ? R.slice(0, Math.ceil(R.length * ty)) : 'Qoralamadan nima qilay?');
      cls(q.it, 'it' + (ty > 0 && rs > .5 ? ' on' : ''));
      cls(q.snd, 'snd' + (pulse(t, .11, .14) > .2 ? ' pr' : ''));
      tf(q.note, 0, 3 * Math.sin(t * Math.PI * 2), 1, -3);
      LL_N.forEach(function (n, i) {
        var a = .15 + i * .045, hk = eo(seg(t, a, a + .03)) * rs;
        sx(q.hl[i], hk); op(q.hl[i], hk * (1 - .6 * seg(t, .5, .56)));
        var k = seg(t, a + .01, a + .1), e = eio(k);
        var x0 = 34, y0 = 92 + i * 27, x1 = 60, y1 = 330;
        tf(q.chips[i], lerp(x0, x1, e), lerp(y0, y1, e) - 30 * Math.sin(e * Math.PI), 1, 0, k > 0 && k < 1 ? Math.min(1, k * 8, (1 - k) * 5) : 0);
      });
      var work = seg(t, .18, .22) * (1 - seg(t, .72, .76)) * rs;
      cls(q.srv, 'srv rs-card' + (work > .5 ? ' on' : ''));
      q.bars.forEach(function (b, i) { var v = .2 + .8 * work * (.5 + .5 * Math.sin(t * 90 + i * .8)); b.style.transform = 'scaleY(' + v.toFixed(3) + ')'; });
      type(q.sub, 'Mavzu: yetkazib berish muddati buzilgani haqida', seg(t, .38, .44) * (rs > .5 ? 1 : 0));
      LL_P.forEach(function (p, i) {
        var k = seg(t, p[1], p[2]);
        type(q.pp[i], p[0], rs > .5 ? k : 0);
        op(q.sk[i], (1 - seg(t, p[1], p[1] + .02)) * (t > .36 || rs < 1 ? 1 : .55));
        q.sk[i].style.setProperty('--sh', ((t * 3 + i * .3) % 1).toFixed(3));
      });
      var sg = seg(t, .72, .76) * rs; op(q.sg, sg); q.sig.style.strokeDasharray = '120'; q.sig.style.strokeDashoffset = (120 * (1 - seg(t, .74, .8))).toFixed(1); op(q.sig, rs);
      var dn = seg(t, .8, .83) * rs; op(q.s0, (t > .36 ? 1 : 0) * (1 - dn) * rs); tf(q.s1, 0, 4 * (1 - dn), 1, 0, dn);
      tf(q.ltr, 0, -3 * Math.sin(t * Math.PI * 2 + 1), 1);
    }
  };

  /* ============================== KONTENT ==============================
     Product photo + short text -> AI drafts a post, a story and a short video; a person picks one. */
  var POT = '<svg viewBox="0 0 120 100" width="100%" height="100%"><ellipse cx="60" cy="90" rx="38" ry="5" fill="rgba(0,0,0,.18)"/><path d="M96 52c10-2 16-10 18-18" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M26 50c-12-6-16 14-4 22" fill="none" stroke="currentColor" stroke-width="5"/><path d="M28 52c0-14 14-22 32-22s32 8 32 22c0 20-12 34-32 34S28 72 28 52z" fill="currentColor"/><path d="M44 31c2-6 8-9 16-9s14 3 16 9z" fill="currentColor"/><circle cx="60" cy="18" r="4" fill="currentColor"/><path d="M36 54c6 2 42 2 48 0" stroke="#E10014" stroke-width="3" fill="none"/></svg>';
  var KN_V = [['Post', 'kv-a', "Qo'lda ishlangan choynak. Har bir dona — bitta."], ['Story', 'kv-b', 'Bugun yangi: choynak, 189 000 so\'m'], ['Video · 0:15', 'kv-c', 'Choynak qanday yasaladi — 15 soniyada']];
  S.kontent = {
    label: "AI kontent: mahsulot rasmi va matnidan post, story va qisqa video variantlarini tayyorlaydi, odam bittasini tanlaydi",
    dur: 11000, still: .82,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="src rs-card"><b class="hd">Mahsulot</b><div class="ph">' + POT + '</div>';
      h += '<div class="f" style="top:176px"><small>Nomi</small><b>Choynak</b></div><div class="f" style="top:208px"><small>Narxi</small><b>189 000 so\'m</b></div><div class="f" style="top:240px"><small>Ton</small><b>Iliq, qisqa</b></div>';
      h += '<div class="btn">Variantlar yaratish</div><small class="dm">Demo mahsulot</small></div>';
      KN_V.forEach(function (v, i) {
        h += '<div class="kv ' + v[1] + ' rs-card" style="left:' + (204 + i * 116) + 'px"><div class="im"><div class="pot">' + POT + '</div>' + (i === 2 ? '<i class="play"></i><u class="pr"><s></s></u>' : '') + (i === 1 ? '<b class="tag">Yangi</b>' : '') + '</div>';
        h += '<div class="sk"><i></i><i style="top:10px;width:70%"></i></div><div class="cp">' + v[2] + '</div><small class="ty">' + v[0] + '</small><em class="pk">' + CHECK + '</em></div>';
      });
      h += '<div class="pub rs-card"><b class="p0">Inson tanlaydi: qaysi variant chiqadi?</b><b class="p1"><em>' + CHECK + '</em>Story tanlandi · bugun 18:00 da chiqadi</b><small class="ch">Telegram · Instagram</small></div>';
      return h + HAND;
    },
    init: function (r) {
      return { btn: $(r, '.src .btn'), kv: $$(r, '.kv'), im: $$(r, '.kv .im'), sk: $$(r, '.kv .sk'), cp: $$(r, '.kv .cp'), pots: $$(r, '.kv .pot'), pr: $(r, '.kv .pr s'), p0: $(r, '.pub .p0'), p1: $(r, '.pub .p1'), ph: $(r, '.src .ph'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .94, .99);
      cls(q.btn, 'btn' + (pulse(t, .1, .135) > .2 ? ' pr' : '') + (t > .12 && t < .4 && rs > .5 ? ' run' : ''));
      tf(q.ph, 0, 0, 1 + .04 * pulse(t, .1, .2));
      var pick = t > .6 && rs > .5;
      q.kv.forEach(function (c, i) {
        var a = .16 + i * .07, k = seg(t, a, a + .05) * rs, rv = seg(t, a + .06, a + .12) * rs;
        var dim = pick && i !== 1 ? .38 : 1;
        tf(c, 0, 14 * (1 - eo(k)), 1 + (i === 1 ? .04 * eo(seg(t, .6, .64)) * rs : 0), 0, Math.min(k * 1.5, 1) * dim);
        op(q.im[i], rv); op(q.cp[i], rv); op(q.sk[i], 1 - rv);
        cls(c, 'kv ' + KN_V[i][1] + ' rs-card' + (pick && i === 1 ? ' sel' : '') + (t > .48 && t < .6 && i === 0 && rs > .5 ? ' hv' : ''));
      });
      // video variant: slow push-in and a progress bar
      var vp = ((t - .34) / .5); tf(q.pots[2], 0, 0, 1 + .25 * cl(vp), 0);
      q.pr.style.transform = 'scaleX(' + cl(vp).toFixed(3) + ')';
      tf(q.pots[0], 0, 0, 1 + .02 * Math.sin(t * Math.PI * 2));
      tf(q.pots[1], 0, 2 * Math.sin(t * Math.PI * 4), 1);
      var pk = seg(t, .62, .66) * rs; op(q.p0, 1 - pk); tf(q.p1, 0, 6 * (1 - pk), 1, 0, pk);
      hand(q.hand, [[.02, 120, 420, 0], [.07, 92, 320, 1], [.15, 92, 320, 1], [.22, 180, 420, 0], [.44, 330, 420, 0], [.5, 248, 167, 1], [.55, 363, 167, 1], [.64, 363, 167, 1], [.7, 420, 420, 0]], [.1, .595], t);
    }
  };

  /* =============================== HAMKOR ===============================
     Human + AI on one task: AI drafts an offer from CRM data, a person corrects one line and approves. */
  var HK_R = [["Мобильное приложение", '18 000 000'], ['Admin panel', '6 000 000'], ["Поддержка", '3 oy']];
  var HK_L = [[.1, 'ai', 'AI', 'Mijoz tarixi CRMdan olindi'], [.24, 'ai', 'AI', 'Narxlar ro\'yxatdan qo\'yildi'], [.38, 'ai', 'AI', 'Qoralama tayyor'], [.56, 'me', 'Siz', 'Muddat: 30 → 45 kun'], [.74, 'me', 'Siz', 'Tasdiqladingiz']];
  S.hamkor = {
    label: "Inson va AI birga: AI taklifni tayyorlaydi, odam tahrir qiladi va tasdiqlaydi",
    dur: 11500, still: .86,
    html: function () {
      var h = '<div class="rs-glow" style="left:120px"></div>';
      h += '<div class="lg"><span class="la"><i></i>AI tayyorlaydi</span><span class="lm"><i></i>Inson qaror qiladi</span></div>';
      h += '<div class="srcs"><small class="hd">AI manbalari</small>';
      ['CRM · Mijoz A', 'Narxlar ro\'yxati', 'Oldingi takliflar'].forEach(function (s, i) { h += '<div class="sc" style="top:' + (22 + i * 40) + 'px">' + s + '</div>'; });
      h += '</div><div class="doc rs-card"><b class="hd">Tijorat taklifi</b><small class="sm">Mijoz A uchun · demo</small>';
      HK_R.forEach(function (r, i) { h += '<div class="r" style="top:' + (64 + i * 30) + 'px"><span class="sk"></span><b>' + r[0] + '</b><small>' + r[1] + '</small></div>'; });
      h += '<div class="r tot" style="top:168px"><span class="sk"></span><b>Jami</b><small>24 000 000 so\'m</small></div>';
      h += '<div class="r mud" style="top:214px"><span class="sk"></span><b>To\'lov muddati</b><small class="old">30 kun</small><small class="new">45 kun</small><i class="ed"></i></div>';
      h += '<div class="r nt" style="top:250px"><span class="sk"></span><b>Izoh</b><small>Ishga tushirish 6 hafta</small></div>';
      h += '<div class="btn">Tasdiqlash</div><div class="stamp">' + CHECK + ' Tasdiqlandi</div></div>';
      h += '<div class="aic"><i></i>AI</div>';
      h += '<div class="log rs-card"><b class="hd">Kim nima qildi</b>';
      HK_L.forEach(function (l, i) { h += '<div class="e ' + l[1] + '" style="top:' + (36 + i * 48) + 'px"><em>' + l[2] + '</em><span>' + l[3] + '</span></div>'; });
      h += '</div>';
      return h + HAND;
    },
    init: function (r) {
      return { sc: $$(r, '.srcs .sc'), rows: $$(r, '.doc .r'), sk: $$(r, '.doc .r .sk'), old: $(r, '.mud .old'), nw: $(r, '.mud .new'), ed: $(r, '.mud .ed'), mud: $(r, '.mud'),
        btn: $(r, '.doc .btn'), stamp: $(r, '.stamp'), aic: $(r, '.aic'), e: $$(r, '.log .e'), doc: $(r, '.doc'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .94, .99);
      // AI cursor fills rows one by one
      var RT = [.08, .14, .2, .26, .32, .36];
      q.rows.forEach(function (r, i) {
        var k = seg(t, RT[i], RT[i] + .04) * rs;
        op(q.sk[i], 1 - k);
        cls(r, r.getAttribute('class').replace(/ (on|aiw)/g, '') + (k > .02 ? ' on' : '') + (k > 0 && k < 1 ? ' aiw' : ''));
      });
      var ay = [64, 94, 124, 168, 214, 250], ci = 0; for (var i = 0; i < RT.length; i++) if (t > RT[i]) ci = i;
      var ak = seg(t, .06, .08) * (1 - seg(t, .4, .44)) * rs;
      tf(q.aic, 324, 92 + ay[ci] + 6 * Math.sin(t * 40), 1, 0, ak);
      q.sc.forEach(function (s, i) { var on = pulse(t, .08 + i * .1, .18 + i * .1) * rs; cls(s, 'sc' + (on > .3 ? ' on' : '')); });
      // person edits the payment term
      var ed = t > .53 && rs > .5;
      cls(q.mud, 'r mud' + (t > RT[4] + .002 && rs > .5 ? ' on' : '') + (t > RT[4] && t < RT[4] + .04 ? ' aiw' : '') + (t > .48 && t < .56 ? ' hv' : '') + (ed ? ' edt' : ''));
      sx(q.ed, seg(t, .5, .53) * rs);
      var nk = seg(t, .53, .57) * rs; tf(q.nw, 0, 5 * (1 - nk), 1, 0, nk);
      cls(q.btn, 'btn' + (pulse(t, .705, .74) > .2 ? ' pr' : ''));
      var sk = back(seg(t, .74, .79)) * rs; tf(q.stamp, 0, 0, lerp(1.08, 1, cl(sk)), 0, cl(seg(t, .74, .77)) * rs);
      q.e.forEach(function (e, i) { var k = eo(seg(t, HK_L[i][0], HK_L[i][0] + .04)) * rs; tf(e, 10 * (1 - k), 0, 1, 0, k); });
      tf(q.doc, 0, 2 * Math.sin(t * Math.PI * 2), 1);
      hand(q.hand, [[.42, 330, 430, 0], [.47, 350, 330, 1], [.5, 338, 272, 1], [.6, 338, 272, 1], [.68, 257, 365, 1], [.75, 257, 365, 1], [.82, 330, 440, 0]], [.5, .705], t);
    }
  };

  /* =============================== engine (same as scenes.js) =============================== */
  var live = [], raf = 0, last = 0;
  function loop(now) {
    raf = 0;
    var dt = Math.min(50, now - (last || now)); last = now;
    var any = false;
    for (var i = 0; i < live.length; i++) {
      var s = live[i];
      if (s.playing && s.visible && !document.hidden) { any = true; s.e = (s.e + dt) % s.def.dur; s.render(s.e / s.def.dur); }
    }
    if (any) raf = requestAnimationFrame(loop); else last = 0;
  }
  function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
  document.addEventListener('visibilitychange', kick);
  var IO = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var s = e.target.__rs; if (s && s.ai) { s.visible = e.isIntersecting; if (s.visible) kick(); } });
  }, { rootMargin: '80px' }) : null;
  var RO = 'ResizeObserver' in window ? new ResizeObserver(function (es) {
    es.forEach(function (e) { var s = e.target.__rs; if (s && s.ai) s.fit(e.contentRect.width, e.contentRect.height); });
  }) : null;
  var ICON_PAUSE = '<svg viewBox="0 0 12 12" fill="currentColor"><rect x="2" y="1" width="3" height="10" rx="1"/><rect x="7" y="1" width="3" height="10" rx="1"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 12 12" fill="currentColor"><path d="M3 1.5v9l7.5-4.5z"/></svg>';

  function mount(el, opts) {
    opts = opts || {};
    if (el.__rs) return el.__rs.api;
    var name = opts.scene || el.getAttribute('data-scene'), def = S[name];
    if (!def) return null;
    el.classList.add('rn-scene');
    el.setAttribute('role', 'img'); el.setAttribute('aria-label', el.getAttribute('aria-label') || def.label);
    var stage = document.createElement('div'); stage.className = 'rs-stage s-' + name; stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = def.html(); el.appendChild(stage);
    var btn = null;
    if (opts.controls !== false) { btn = document.createElement('button'); btn.type = 'button'; btn.className = 'rs-pp'; el.appendChild(btn); }
    var refs = def.init(stage);
    var s = { ai: true, def: def, e: 0, visible: !IO, playing: false, render: function (t) { s.t = t; def.frame(refs, t); },
      fit: function (w, h) { if (!w || !h) return; var k = Math.min(w / W, h / H); stage.style.transform = 'translate(-50%,-50%) scale(' + k.toFixed(4) + ')'; el.classList.toggle('rs-sm', w < 400); } };
    function sync() {
      el.classList.toggle('rs-paused', !s.playing);
      if (btn) { btn.innerHTML = s.playing ? ICON_PAUSE : ICON_PLAY; btn.setAttribute('aria-label', s.playing ? "Animatsiyani to'xtatish" : 'Animatsiyani davom ettirish'); }
    }
    var api = {
      play: function () { s.playing = true; sync(); kick(); return api; },
      pause: function () { s.playing = false; sync(); return api; },
      seek: function (p) { p = ((+p % 1) + 1) % 1; s.e = p * def.dur; s.render(p); return api; },
      destroy: function () { s.playing = false; var i = live.indexOf(s); if (i >= 0) live.splice(i, 1); if (IO) IO.unobserve(el); if (RO) RO.unobserve(el); stage.remove(); if (btn) btn.remove(); el.classList.remove('rs-paused', 'rs-sm'); delete el.__rs; },
      get progress() { return s.t || 0; }
    };
    s.api = api; el.__rs = s;
    if (btn) btn.addEventListener('click', function () { s.playing ? api.pause() : api.play(); });
    live.push(s);
    if (RO) RO.observe(el); else s.fit(el.clientWidth, el.clientHeight);
    if (IO) IO.observe(el);
    var reduced = reduceMQ.matches;
    api.seek(opts.start != null ? opts.start : (reduced ? def.still : 0));
    var ap = opts.autoplay != null ? opts.autoplay : el.getAttribute('data-autoplay') !== 'false';
    if (!reduced && ap) api.play(); else sync();
    return api;
  }
  var NAMES = Object.keys(S);
  function own(root) { return $$(root || document, '.rn-scene[data-scene], [data-scene].rn-scene-auto').filter(function (e) { return !e.__rs && S[e.getAttribute('data-scene')]; }); }
  function mountAll(root) { return own(root).map(function (e) { return mount(e); }); }
  window.RonnaScenesAI = { mount: mount, mountAll: mountAll, names: NAMES, version: '1.0.0' };

  /* join the shared RonnaScenes API */
  function wrap(base) {
    if (!base || base.__ai) return;
    var bm = base.mount, ba = base.mountAll;
    base.mount = function (el, o) { var n = (o && o.scene) || el.getAttribute('data-scene'); return S[n] ? mount(el, o) : bm(el, o); };
    base.mountAll = function (root) { return mountAll(root).concat(ba(root)); };
    base.names = base.names.concat(NAMES.filter(function (n) { return base.names.indexOf(n) < 0; }));
    base.__ai = true;
  }
  if (window.RonnaScenes) wrap(window.RonnaScenes);
  else window.addEventListener('ronna:scenes-ready', function (e) { wrap(e.detail || window.RonnaScenes); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mountAll(); });
  else mountAll();
})();
