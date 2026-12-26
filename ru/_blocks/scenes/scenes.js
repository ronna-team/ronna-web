/* Ronna service scenes — RonnaScenes.mount(el) -> {play, pause, seek, destroy}
   Each scene is a pure function of time t in [0,1): frame(refs, t). One shared rAF loop drives
   only scenes that are visible and playing. No layout reads in the loop; resize via ResizeObserver. */
(function () {
  'use strict';
  if (window.RonnaScenes) return;
  var W = 560, H = 420;
  var reduceMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  /* ---------- math helpers ---------- */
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
  function txt(el, v) { if (el.__v !== v) { el.textContent = v; el.__v = v; } }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  /* keyframe track: [[t,x,y,o],...] -> eased position */
  function track(keys, t) {
    if (t <= keys[0][0]) return keys[0];
    for (var i = 1; i < keys.length; i++) {
      if (t <= keys[i][0]) {
        var a = keys[i - 1], b = keys[i], k = eio((t - a[0]) / (b[0] - a[0]));
        return [t, lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)];
      }
    }
    return keys[keys.length - 1];
  }
  function gear(cx, cy, r, teeth, d) {
    var p = '', n = teeth * 4;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2, rr = (i % 4 < 2) ? r + d : r;
      p += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(2) + ' ' + (cy + Math.sin(a) * rr).toFixed(2);
    }
    return p + 'Z';
  }
  var $ = function (root, s) { return root.querySelector(s); };
  var $$ = function (root, s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
  var CHECK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  var S = {};

  /* =============================== MOBIL =============================== */
  S.mobil = {
    label: "Mobil ilova: buyurtma, to'lov va push-xabarnoma",
    dur: 8000, still: .82,
    html: function () {
      return '<div class="rs-glow"></div><div class="rs-floor" style="top:388px"></div>' +
        '<div class="m-chip m-c1"><i></i>iPhone · Android</div>' +
        '<div class="m-chip m-c2"><b>Buyurtma #2048</b><small>Demo · kuryer yo\'lda</small><span class="bar"><i></i></span></div>' +
        '<div class="m-phone"><div class="m-scr">' +
          '<div class="m-sb"><b>9:41</b><span class="m-isl"></span><i class="m-bat"></i></div>' +
          '<div class="m-track">' +
            '<section class="m-s m-a">' +
              "<div class=\"m-h\"><small>Demo Food</small><b>Меню</b></div>" +
              "<div class=\"m-cat\"><span class=\"on\">Все</span><span>Taomlar</span><span>Ichimlik</span></div>" +
              item(110, 'i1', "Lag'mon", "38 000 so'm", 'q1', true) + item(162, 'i2', 'Somsa', "12 000 so'm", '', false) + item(214, 'i3', 'Choy', "10 000 so'm", '', false, '0') +
              '<div class="m-tot">Jami<b class="m-sum">50 000 so\'m</b></div>' +
              '<div class="m-btn m-b1">Buyurtma berish</div>' +
            '</section>' +
            '<section class="m-s m-b">' +
              '<div class="m-h"><small>2 / 3 qadam</small><b>To\'lov</b></div>' +
              '<div class="m-bcard"><i class="chip"></i><span class="num">•••• 4821</span><span class="nm2">DEMO KARTA</span></div>' +
              '<div class="m-amt"><small>To\'lov summasi</small><b>88 000 so\'m</b></div>' +
              '<div class="m-row" style="top:246px">Taomlar<b>88 000</b></div><div class="m-row" style="top:264px">Yetkazish<b>Bepul</b></div>' +
              '<div class="m-btn m-b2"><span class="lb">To\'lash</span><i class="sp"></i></div>' +
            '</section>' +
            '<section class="m-s m-cc">' +
              '<svg class="m-ok" viewBox="0 0 56 56" width="56" height="56"><circle cx="28" cy="28" r="25" fill="#E9F6EE" /><circle class="okc" cx="28" cy="28" r="25" fill="none" stroke="#157F3C" stroke-width="3" stroke-dasharray="158" stroke-dashoffset="158" transform="rotate(-90 28 28)"/><path class="okp" d="M17 29l7 7 15-16" fill="none" stroke="#157F3C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="40" stroke-dashoffset="40"/></svg>' +
              '<div class="m-okt">To\'lov qabul qilindi</div><div class="m-oks">Buyurtma #2048 · demo</div>' +
              '<div class="m-map"><svg width="156" height="120"><g stroke="#fff" stroke-width="7" fill="none" opacity=".9"><path d="M-10 30H170M40 -10V130M110 -10V130M-10 88H170"/></g><path d="M20 104 C40 104 40 88 60 88 H110 V30 H140" fill="none" stroke="#DAD8D2" stroke-width="3" stroke-linecap="round"/><path class="rt" d="M20 104 C40 104 40 88 60 88 H110 V30 H140" fill="none" stroke="#E10014" stroke-width="3" stroke-linecap="round" stroke-dasharray="200" stroke-dashoffset="200"/><circle cx="140" cy="30" r="6" fill="#0B0B0C"/><circle cx="140" cy="30" r="2.5" fill="#fff"/></svg><i class="m-cour"></i></div>' +
              "<div class=\"m-trk\"><i class=\"ln\"></i><i class=\"fl\"></i><i class=\"d on\" style=\"left:0\"></i><i class=\"d d2\" style=\"left:66px\"></i><i class=\"d d3\" style=\"right:0\"></i><small style=\"left:0\">Qabul</small><small style=\"left:52px\">Готово</small><small style=\"right:0\">Yo'lda</small></div>" +
            '</section>' +
          '</div>' +
          '<div class="m-push"><i></i><b>Demo Food</b><small>Kuryer yo\'lda — 12 daqiqa</small><em>hozir</em></div>' +
          '<div class="m-fing"><i class="m-rip"></i></div>' +
        '</div></div>';
      function item(y, img, n, p, cls, plus, q) {
        return '<div class="m-item" style="top:' + y + 'px"><i class="m-img ' + img + '"></i><div class="nm"><b>' + n + '</b><small>' + p + '</small></div>' +
          '<div class="m-step"><span>−</span><em class="' + cls + '">' + (q || '1') + '</em><span class="pl' + (plus ? ' p1' : '') + '">+</span></div></div>';
      }
    },
    init: function (r) {
      $(r, '.m-cour').style.offsetPath = "path('M20 104 C40 104 40 88 60 88 H110 V30 H140')";
      return { phone: $(r, '.m-phone'), trk: $(r, '.m-track'), q1: $(r, '.q1'), sum: $(r, '.m-sum'), p1: $(r, '.p1'),
        b1: $(r, '.m-b1'), b2: $(r, '.m-b2'), lb: $(r, '.m-b2 .lb'), sp: $(r, '.m-b2 .sp'), okc: $(r, '.okc'), okp: $(r, '.okp'),
        rt: $(r, '.rt'), cour: $(r, '.m-cour'), fl: $(r, '.m-trk .fl'), d2: $(r, '.d2'), d3: $(r, '.d3'), push: $(r, '.m-push'),
        fing: $(r, '.m-fing'), rip: $(r, '.m-rip'), c1: $(r, '.m-c1'), c2: $(r, '.m-c2'), c2b: $(r, '.m-c2 .bar i'), okt: $(r, '.m-okt') };
    },
    frame: function (q, t) {
      var sway = Math.sin(t * Math.PI * 2);
      q.phone.style.transform = 'perspective(1100px) rotateY(' + (-16 + 5 * sway).toFixed(2) + 'deg) rotateX(7deg) rotateZ(' + (1.5 + .6 * sway).toFixed(2) + 'deg) translateY(' + (3 * sway).toFixed(2) + 'px)';
      var idx = eio(seg(t, .27, .35)) + eio(seg(t, .53, .61)) - 2 * eio(seg(t, .955, 1));
      tf(q.trk, -180 * idx, 0);
      var added = t >= .125 && t < .955;
      txt(q.q1, added ? '2' : '1'); txt(q.sum, added ? "88 000 so'm" : "50 000 so'm");
      tf(q.p1, 0, 0, 1 - .3 * pulse(t, .11, .15));
      tf(q.b1, 0, 0, 1 - .05 * pulse(t, .235, .275));
      tf(q.b2, 0, 0, 1 - .05 * pulse(t, .44, .48));
      var spin = t > .46 && t < .53;
      op(q.lb, spin ? 0 : 1); q.sp.style.opacity = spin ? 1 : 0; q.sp.style.transform = 'rotate(' + (t * 4000 % 360) + 'deg)';
      q.okc.style.strokeDashoffset = 158 * (1 - eo(seg(t, .6, .68)));
      q.okp.style.strokeDashoffset = 40 * (1 - eo(seg(t, .66, .72)));
      var route = eio(seg(t, .68, .92));
      q.rt.style.strokeDashoffset = 200 * (1 - route);
      q.cour.style.offsetDistance = (route * 100).toFixed(2) + '%';
      var fill = eio(seg(t, .7, .9)); q.fl.style.transform = 'scaleX(' + fill.toFixed(3) + ')';
      q.d2.classList.toggle('on', fill > .5); q.d3.classList.toggle('on', fill > .98);
      var pin = back(seg(t, .74, .8)) - eio(seg(t, .92, .96));
      tf(q.push, 0, lerp(-70, 32, pin), 1, 0, cl(pin * 1.4));
      // finger, in screen coordinates (180 x 372)
      var f = track([[0, 110, 260, 0], [.04, 110, 250, 1], [.11, 152, 133, 1], [.18, 152, 133, 1], [.235, 90, 337, 1], [.29, 90, 337, 1], [.32, 100, 300, 0], [.36, 100, 290, 0], [.39, 96, 300, 1], [.44, 90, 337, 1], [.49, 90, 337, 1], [.52, 110, 360, 0], [1, 110, 360, 0]], t);
      var press = Math.max(pulse(t, .11, .15), pulse(t, .235, .275), pulse(t, .44, .48));
      tf(q.fing, f[1], f[2], 1 - .2 * press, 0, f[3]);
      var rk = Math.max(seg(t, .125, .19) * (t < .19 ? 1 : 0), seg(t, .255, .32) * (t > .255 && t < .32 ? 1 : 0), seg(t, .46, .53) * (t > .46 && t < .53 ? 1 : 0));
      tf(q.rip, 0, 0, .5 + 1.2 * rk, 0, rk > 0 ? 1 - rk : 0);
      tf(q.c1, 0, 4 * Math.sin(t * Math.PI * 4), 1);
      var c2 = eo(seg(t, .62, .7)) * (1 - seg(t, .94, .98));
      tf(q.c2, lerp(-20, 0, c2), 0, 1, 0, c2); q.c2b.style.transform = 'scaleX(' + (.15 + .85 * route).toFixed(3) + ')';
    }
  };

  /* =============================== VEB =============================== */
  S.veb = {
    label: "Web-platforma: boshqaruv paneli o'zini quradi",
    dur: 8000, still: .74,
    html: function () {
      var nav = ['Panel', 'Buyurtmalar', "Продукты", "Склад", "Клиенты"].map(function (n, i) { return '<div class="nv' + (i ? '' : ' on') + '" style="top:' + (52 + i * 26) + 'px">' + n + '</div>'; }).join('');
      var stats = [["Buyurtmalar", 1284, '+12%'], ["Daromad, mln", 92, '+8%'], ["Клиенты", 3410, '+5%']].map(function (s, i) {
        return '<div class="blk st" style="left:' + (108 + i * 133) + 'px"><i class="wf"></i><div class="ct"><small>' + s[0] + '</small><b data-v="' + s[1] + '">0</b><em>' + s[2] + '</em></div></div>';
      }).join('');
      var prods = [['#E10014', '86%'], ['var(--rs-ink)', '64%'], ['#9a9aa0', '42%'], ['#DAD8D2', '28%']].map(function (p, i) {
        return '<div class="pr" style="top:' + (30 + i * 19) + 'px"><i style="background:' + p[0] + '"></i><span style="--w:' + p[1] + '"></span></div>';
      }).join('');
      var rows = [['#1043', 'Mijoz A', "420 000", 'Yetkazildi', 'ok'], ['#1042', 'Mijoz B', "185 000", "Yo'lda", 'in'], ['#1041', 'Mijoz C', "96 000", 'Yangi', 'nw']];
      var pillC = { ok: 'background:#E9F6EE;color:#157F3C', in: 'background:var(--rs-sunk);color:var(--rs-ink)', nw: 'background:var(--rs-sig-soft);color:#E10014' };
      var trs = rows.map(function (r, i) { return '<div class="tr r' + i + '" style="top:' + (24 + i * 20) + 'px"><span style="left:6px" class="rs-mono">' + r[0] + '</span><span style="left:64px">' + r[1] + '</span><span style="left:170px">' + r[2] + '</span><span class="pill" style="left:268px;' + pillC[r[4]] + '">' + r[3] + '</span></div>'; }).join('');
      return '<div class="rs-glow"></div><div class="v3"><div class="v-win">' +
        '<div class="v-bar"><i></i><i></i><i></i><div class="v-url">Do\'kon paneli</div></div>' +
        '<div class="blk side"><i class="wf"></i><div class="ct"><i class="lg"></i>' + nav + '</div></div>' +
        '<div class="blk hd"><i class="wf"></i><div class="ct"><b>Boshqaruv paneli</b><span class="rs-demo">Demo</span><span class="nb">+ Yangi buyurtma</span></div></div>' +
        stats +
        '<div class="blk ch"><i class="wf"></i><div class="ct"><small>Savdo, 30 kun</small><svg width="234" height="76"><defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E10014" stop-opacity=".22"/><stop offset="1" stop-color="#E10014" stop-opacity="0"/></linearGradient></defs>' +
          '<g stroke="var(--rs-line)" stroke-width="1"><path d="M0 18H234M0 42H234M0 66H234"/></g>' +
          '<path class="ar" d="M0 60 C20 58 26 44 46 46 S80 56 98 38 S132 30 150 34 S186 14 204 18 S226 8 234 6 V76 H0Z" fill="url(#vg)"/>' +
          '<path class="cl" d="M0 60 C20 58 26 44 46 46 S80 56 98 38 S132 30 150 34 S186 14 204 18 S226 8 234 6" fill="none" stroke="#E10014" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="300" stroke-dashoffset="300"/>' +
          '<circle class="cd" cx="234" cy="6" r="4" fill="#E10014" stroke="var(--rs-card)" stroke-width="2"/></svg></div></div>' +
        '<div class="blk sd"><i class="wf"></i><div class="ct"><small>Top mahsulotlar</small>' + prods + '</div></div>' +
        '<div class="blk tb"><i class="wf"></i><div class="ct"><div class="th"><span style="left:0">№</span><span style="left:58px">Mijoz</span><span style="left:164px">Summa</span><span style="left:262px">Holat</span></div>' + trs +
          '<div class="tr nw rn" style="top:24px;opacity:0"><span style="left:6px" class="rs-mono">#1044</span><span style="left:64px">Mijoz D</span><span style="left:170px">250 000</span><span class="pill" style="left:268px;' + pillC.nw + '">Yangi</span></div></div></div>' +
        '</div>' +
                '<div class="toast"><i></i><b>Buyurtma yaratildi</b><small>#1044 · demo</small></div>' +
        '<div class="cur"><svg width="18" height="22" viewBox="0 0 18 22"><path d="M1 1l15 9.5-6.6 1.4L13 19.5l-3 1.4-3.6-7.6L1 17z" fill="#0B0B0C" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg><i class="clk"></i></div>' +
        '<div class="pop"><small>Bugun · demo</small><b class="pv">0</b><span>buyurtma</span><div class="pb">' + [5, 8, 6, 11, 9, 14, 12].map(function (h, i) { return '<i style="left:' + i * 9 + 'px;height:' + h * 2 + 'px"></i>'; }).join('') + '</div></div></div>';
    },
    init: function (r) {
      var blks = $$(r, '.blk');
      var offs = [[-40, 0], [0, -24], [-20, 30], [0, 34], [20, 30], [-30, 30], [36, 10], [0, 40]];
      return { blks: blks.map(function (b, i) { return { el: b, wf: $(b, '.wf'), ct: $(b, '.ct'), o: offs[i] || [0, 20] }; }),
        nums: $$(r, '.st b'), cl: $(r, '.cl'), ar: $(r, '.ar'), cd: $(r, '.cd'), bars: $$(r, '.sd .pr span'), rows: $$(r, '.tr:not(.rn)'),
        rn: $(r, '.tr.rn'), cur: $(r, '.cur'), clk: $(r, '.clk'), toast: $(r, '.toast'), nb: $(r, '.nb'), win: $(r, '.v-win'), v3: $(r, '.v3'), pop: $(r, '.pop'), pv: $(r, '.pv'), pbs: $$(r, '.pop .pb i') };
    },
    frame: function (q, t) {
      var reset = 1 - seg(t, .955, .995);
      q.blks.forEach(function (b, i) {
        var a = i * .014, p = t < a ? 0 : back(seg(t, a, a + .07));
        tf(b.el, b.o[0] * (1 - p), b.o[1] * (1 - p), lerp(.9, 1, cl(p)), 0, (t < a ? 0 : Math.max(.001, cl(seg(t, a, a + .04)))) * reset);
        var f = eo(seg(t, .1 + i * .022, .16 + i * .022));
        op(b.ct, f); op(b.wf, 1 - f);
      });
      var nk = eo(seg(t, .2, .38));
      q.nums.forEach(function (n) { var v = +n.getAttribute('data-v'); txt(n, v > 1000 ? fmt(v * nk) : (v * nk).toFixed(1).replace('.', ',')); });
      var ck = eio(seg(t, .24, .46));
      q.cl.style.strokeDashoffset = 300 * (1 - ck); op(q.ar, ck); op(q.cd, seg(t, .44, .48));
      q.bars.forEach(function (b, i) { b.style.setProperty('--k', eo(seg(t, .28 + i * .03, .38 + i * .03)).toFixed(3)); });
      q.rows.forEach(function (row, i) { var k = eo(seg(t, .3 + i * .04, .38 + i * .04)); var push = eio(seg(t, .66, .71)); tf(row, 30 * (1 - k), 20 * push, 1, 0, k); });
      var nr = eo(seg(t, .67, .72)) * reset; tf(q.rn, -20 * (1 - nr), 0, 1, 0, nr);
      var c = track([[0, 470, 430, 0], [.46, 470, 430, 0], [.5, 430, 380, 1], [.62, 482, 82, 1], [.68, 482, 82, 1], [.78, 330, 200, 1], [.86, 330, 200, 1], [.92, 360, 260, 0], [1, 360, 260, 0]], t);
      var press = pulse(t, .62, .66);
      tf(q.cur, c[1], c[2], 1 - .12 * press, 0, c[3]);
      var ck2 = seg(t, .64, .7); tf(q.clk, 0, 0, .4 + 1.4 * ck2, 0, ck2 > 0 && ck2 < 1 ? 1 - ck2 : 0);
      tf(q.nb, 0, 0, 1 - .06 * press);
      var ts = back(seg(t, .69, .74)) * (1 - eio(seg(t, .9, .94)));
      q.v3.style.transform = 'perspective(1500px) rotateX(' + (7 + 1.5 * Math.sin(t * Math.PI * 2)).toFixed(2) + 'deg) rotateY(' + (-9 + 2 * Math.sin(t * Math.PI * 2)).toFixed(2) + 'deg)';
      var pk = back(seg(t, .3, .36)) * reset;
      q.pop.style.transform = 'translate3d(' + (-24 * (1 - pk)).toFixed(2) + 'px,' + (4 * Math.sin(t * Math.PI * 4)).toFixed(2) + 'px,60px) scale(' + lerp(.8, 1, cl(pk)).toFixed(3) + ')'; op(q.pop, cl(pk));
      txt(q.pv, String(Math.round(48 * eo(seg(t, .32, .5)))));
      q.pbs.forEach(function (b, i) { b.style.transform = 'scaleY(' + eo(seg(t, .33 + i * .015, .4 + i * .015)).toFixed(3) + ')'; });
      tf(q.toast, 0, 20 * (1 - ts), lerp(.92, 1, cl(ts)), 0, cl(ts));
    }
  };

  /* =============================== AVTO =============================== */
  var AV_P = ['M166 88 C210 88 200 190 238 204', 'M166 208 C200 208 205 212 238 212', 'M166 328 C210 328 200 232 238 220', 'M358 212 C374 212 376 212 392 212'];
  var AV_S = [.02, .2, .38];               // start of each item's trip
  var AV_LINES = [['Fakturalar', '12'], ['Buyurtmalar', '38'], ["Склад", 'Joyida'], ['Buxgalteriyaga yuborildi', '✓']];
  S.avto = {
    label: "Avtomatlashtirish: hujjatlar, xabarlar va jadvaldan tayyor hisobot",
    dur: 8500, still: .9,
    html: function () {
      var g1 = gear(0, 0, 24, 10, 7), g2 = gear(0, 0, 14, 7, 6);
      return '<div class="rs-glow" style="left:120px"></div>' +
        '<svg width="560" height="420" style="left:0;top:0">' + AV_P.map(function (d) { return '<path class="ln" d="' + d + '"/>'; }).join('') +
          AV_P.map(function (d) { return '<path class="pu" d="' + d + '"/>'; }).join('') + '</svg>' +
        '<div class="in doc"><i class="pg"><i style="top:8px"></i><i style="top:15px"></i><i style="top:22px;right:14px"></i><i style="top:29px"></i></i><b>Faktura №031</b><small>Pochta · 2 daq oldin</small><span class="tg">Hujjat</span><i class="sent"></i></div>' +
        '<div class="in tgm"><i class="av"><svg width="14" height="12" viewBox="0 0 14 12"><path d="M1 5.5L13 1 10.5 11 7 8.2 5 10V7.5L11 2.5 4.2 6.8z" fill="#fff"/></svg></i><b>Telegram bot</b><small>Yangi buyurtma</small><div class="bub">3 ta "Lag\'mon", Chilonzor,<br>to\'lov: Payme</div><i class="sent"></i></div>' +
        '<div class="in sht"><div class="gh">Savdo jadvali</div>' +
          '<div class="r" style="top:22px"><span style="left:10px">1</span><span style="left:42px">Somsa</span><span style="right:10px">48</span></div>' +
          '<div class="r hl" style="top:40px"><span style="left:10px">2</span><span style="left:42px">Lag\'mon</span><span style="right:10px">31</span></div>' +
          '<div class="r" style="top:58px"><span style="left:10px">3</span><span style="left:42px">Choy</span><span style="right:10px">76</span></div>' +
          '<div class="r" style="top:76px;border:0"><span style="left:10px">4</span><span style="left:42px">…</span></div><i class="sent"></i></div>' +
        '<div class="hub"><i class="ring"></i><svg width="124" height="124"><circle cx="62" cy="62" r="56" fill="none" stroke="var(--rs-line)" stroke-width="3"/><circle class="prg" cx="62" cy="62" r="56" fill="none" stroke="#E10014" stroke-width="3" stroke-linecap="round" stroke-dasharray="352" stroke-dashoffset="352" transform="rotate(-90 62 62)"/>' +
          '<g class="g1" transform="translate(54 66)"><path d="' + g1 + '" fill="var(--rs-ink)"/><circle r="9" fill="var(--rs-card)"/><circle r="3.5" fill="#E10014"/></g>' +
          '<g class="g2" transform="translate(88 36)"><path d="' + g2 + '" fill="#E10014"/><circle r="5" fill="var(--rs-card)"/></g>' +
          '<g class="leds"><circle cx="86" cy="94" r="3"/><circle cx="96" cy="94" r="3"/><circle cx="106" cy="94" r="3"/></g></svg><small>Ronna bot</small></div>' +
        '<div class="mt k1"><i class="pg"></i></div><div class="mt k2"><i class="bb"></i></div><div class="mt k3"><i class="rw"></i></div>' +
        [0, 1, 2, 3].map(function (i) { return '<i class="tok to o' + i + '"></i>'; }).join('') +
        '<div class="rep"><i class="top"></i><b class="t">Kunlik hisobot</b><span class="rs-demo">Demo</span>' +
          '<div class="bars">' + [32, 48, 26, 60, 40, 70].map(function (h, i) { return '<i' + (i === 5 ? ' class="h"' : '') + ' style="left:' + (i * 21) + 'px;height:' + h + 'px"></i>'; }).join('') + '</div>' +
          AV_LINES.map(function (r, i) { return '<div class="it" style="top:' + (150 + i * 26) + 'px"><i></i><u></u><span>' + r[0] + '</span><em>' + r[1] + '</em></div>'; }).join('') +
          "<div class=\"stamp\">Готово</div></div>";
    },
    init: function (r) {
      var mts = $$(r, '.mt'), outs = $$(r, '.tok.to');
      mts.forEach(function (k, i) { k.style.offsetPath = "path('" + AV_P[i] + "')"; });
      outs.forEach(function (k) { k.style.offsetPath = "path('" + AV_P[3] + "')"; });
      return { pu: $$(r, '.pu'), g1: $(r, '.g1'), g2: $(r, '.g2'), ring: $(r, '.ring'), hub: $(r, '.hub'), prg: $(r, '.prg'), leds: $$(r, '.leds circle'),
        mts: mts, outs: outs, ins: $$(r, '.in'), sent: $$(r, '.in .sent'),
        top: $(r, '.rep .top'), bars: $$(r, '.rep .bars i'), its: $$(r, '.rep .it'), stamp: $(r, '.stamp') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .95, .99);
      q.pu.forEach(function (p, i) { p.style.strokeDashoffset = (-t * 16 * 34 - i * 5).toFixed(1); });
      // gears: steady 2 turns per loop + one extra burst turn split over the 3 processing windows (seamless: total 3 turns)
      var burst = 0, proc = 0, prog = 0;
      AV_S.forEach(function (s, i) { var k = eio(seg(t, s + .12, s + .2)); burst += k / 3; proc = Math.max(proc, pulse(t, s + .11, s + .21)); if (t >= s + .12) prog = (i + seg(t, s + .12, s + .2)) / 3; });
      var spin = t * 720 + burst * 360;
      q.g1.setAttribute('transform', 'translate(54 66) rotate(' + spin.toFixed(1) + ')');
      q.g2.setAttribute('transform', 'translate(88 36) rotate(' + (-spin * 10 / 7 + 12).toFixed(1) + ')');
      q.prg.style.strokeDashoffset = (352 * (1 - prog * rs)).toFixed(1);
      q.leds.forEach(function (l, i) { l.setAttribute('fill', proc > .1 && Math.sin(t * 120 + i * 2) > 0 ? '#E10014' : 'var(--rs-line)'); });
      tf(q.hub, 0, 0, 1 + .05 * proc); tf(q.ring, 0, 0, 1 + .12 * proc, 0, proc * .7);
      // inputs travel as mini cards, shrink into the hub
      q.mts.forEach(function (k, i) {
        var s = AV_S[i], p = seg(t, s, s + .13);
        k.style.offsetDistance = (eio(p) * 100).toFixed(2) + '%';
        k.style.transform = 'scale(' + lerp(1, .45, seg(p, .7, 1)).toFixed(3) + ')';
        k.style.opacity = (p > 0 && p < 1 ? Math.min(1, p * 8, (1 - p) * 5) : 0).toFixed(3);
        tf(q.ins[i], 6 * pulse(t, s - .01, s + .05), 0, 1 + .03 * pulse(t, s - .01, s + .05), 0, 1 - .35 * seg(t, s + .02, s + .06) * rs);
        q.sent[i].style.transform = 'scale(' + (back(seg(t, s + .03, s + .07)) * rs).toFixed(3) + ')';
      });
      // outputs: one per item + a final "sent to 1C"
      var outS = [AV_S[0] + .2, AV_S[1] + .2, AV_S[2] + .2, .66];
      q.outs.forEach(function (k, i) {
        var p = seg(t, outS[i], outS[i] + .07);
        k.style.offsetDistance = (eio(p) * 100).toFixed(2) + '%';
        k.style.opacity = (p > 0 && p < 1 ? Math.min(1, p * 6, (1 - p) * 6) : 0).toFixed(3);
      });
      q.top.style.transform = 'scaleX(' + (.08 + .92 * eo(seg(t, outS[0] + .06, .78)) * rs).toFixed(3) + ')';
      q.its.forEach(function (it, i) {
        var k = seg(t, outS[i] + .06, outS[i] + .11) * rs;
        it.firstChild.style.transform = 'scale(' + back(k).toFixed(3) + ')';
        it.style.setProperty('--f', k.toFixed(3));
        tf(it, 8 * (1 - eo(k)) * (k > 0 ? 1 : 0), 0, 1);
      });
      q.bars.forEach(function (b, i) { var line = Math.min(3, Math.floor(i / 2) + (i > 3 ? 1 : 0)); var k = back(seg(t, outS[line] + .07 + (i % 2) * .02, outS[line] + .13 + (i % 2) * .02)); b.style.transform = 'scaleY(' + (.25 + .75 * k * rs).toFixed(3) + ')'; b.classList.toggle('on', k * rs > .5); });
      var st = back(seg(t, .78, .82)) * rs;
      q.stamp.style.transform = 'rotate(-6deg) scale(' + lerp(1.6, 1, cl(st)).toFixed(3) + ')'; op(q.stamp, cl(st));
    }
  };

  /* =============================== BANK =============================== */
  var BK_ARC = 'M192 300 C230 236 330 236 368 300';
  S.bank = {
    label: "Bank va fintech: karta, o'tkazma va xavfsiz tasdiqlash",
    dur: 8000, still: .86,
    html: function () {
      return '<div class="rs-glow" style="top:0"></div><div class="rs-floor" style="top:176px;left:170px;width:220px;height:24px"></div>' +
        '<div class="bc-wrap"><div class="bc">' +
          '<div class="face fr"><div class="bn">Demo Bank<small>NAMUNA KARTA</small></div><i class="chip"></i><i class="nfc"></i><div class="no">8600 •••• •••• 4821</div><div class="hn">DEMO MIJOZ</div><div class="ex">12/29</div><div class="ci">KARTA</div></div>' +
          '<div class="face bk"><i class="mg"></i><i class="sg"></i><div class="cv">•••</div><small>Faqat namoyish uchun · haqiqiy karta emas</small></div>' +
        '</div></div>' +
        '<div class="otp"><small>SMS kod</small>' + [0, 1, 2, 3].map(function (i) { return '<i style="left:' + (78 + i * 16) + 'px"></i>'; }).join('') + '<em></em></div>' +
        '<svg width="560" height="420" style="left:0;top:0"><path class="arc" d="' + BK_ARC + '"/><path class="trail" d="' + BK_ARC + '" stroke-dasharray="260 400" stroke-dashoffset="260"/></svg>' +
        '<div class="ac a1"><i class="ic"></i><b class="n">Asosiy hisob</b><small>•••• 4821</small><div class="bal"><b class="v">4 250 000</b><span>so\'m</span></div><div class="dl">− 500 000</div></div>' +
        '<div class="ac a2"><i class="ic"></i><b class="n">Jamg\'arma</b><small>•••• 0937</small><div class="bal"><b class="v">1 200 000</b><span>so\'m</span></div><div class="dl">+ 500 000</div></div>' +
        '<div class="coin">500 000</div>' +
        '<div class="shd"><i class="rg"></i><svg width="64" height="76" viewBox="0 0 64 76"><path d="M32 3L58 13V36C58 54 46 66 32 73 18 66 6 54 6 36V13Z" fill="var(--rs-card)" stroke="var(--rs-line)" stroke-width="2"/>' +
          '<path class="sp" d="M32 3L58 13V36C58 54 46 66 32 73 18 66 6 54 6 36V13Z" fill="none" stroke="var(--rs-ok)" stroke-width="3" stroke-linejoin="round" stroke-dasharray="210" stroke-dashoffset="210"/>' +
          '<path class="sc" d="M20 38l8 8 16-17" fill="none" stroke="var(--rs-ok)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="40" stroke-dashoffset="40"/></svg></div>' +
        '<div class="shl">Xavfsiz tasdiqlandi<small>HIMOYALANGAN TO\'LOV</small></div>';
    },
    init: function (r) {
      $(r, '.coin').style.offsetPath = "path('" + BK_ARC + "')";
      return { bc: $(r, '.bc'), fr: $(r, '.fr'), bk: $(r, '.bk'), dots: $$(r, '.otp i'), oe: $(r, '.otp em'), otp: $(r, '.otp'), trail: $(r, '.trail'), coin: $(r, '.coin'),
        v1: $(r, '.a1 .v'), v2: $(r, '.a2 .v'), d1: $(r, '.a1 .dl'), d2: $(r, '.a2 .dl'), a1: $(r, '.a1'), a2: $(r, '.a2'),
        sp: $(r, '.shd .sp'), sc: $(r, '.shd .sc'), rg: $(r, '.shd .rg'), shl: $(r, '.shl'), shd: $(r, '.shd') };
    },
    frame: function (q, t) {
      var flip = 180 * eio(seg(t, .04, .15)) + 180 * eio(seg(t, .2, .31));
      var fl = Math.sin(t * Math.PI * 2);
      q.bc.style.transform = 'translateY(' + (4 * fl).toFixed(2) + 'px) rotateX(' + (10 + 3 * fl).toFixed(2) + 'deg) rotateY(' + (flip - 8 + 4 * fl).toFixed(2) + 'deg)';
      var sh = (-60 + 160 * seg(t, .3, .42)) + '%'; q.fr.style.setProperty('--sh', sh);
      var rs = 1 - seg(t, .95, .99);
      q.dots.forEach(function (d, i) { var k = seg(t, .33 + i * .025, .345 + i * .025) * rs; d.style.background = k > .5 ? 'var(--rs-ink)' : ''; tf(d, 0, 0, 1 + .5 * pulse(t, .33 + i * .025, .36 + i * .025)); });
      q.oe.style.transform = 'scale(' + (back(seg(t, .43, .47)) * rs).toFixed(3) + ')';
      var tr = seg(t, .47, .6);
      q.coin.style.offsetDistance = (eio(tr) * 100).toFixed(2) + '%';
      op(q.coin, tr > 0 && tr < 1 ? Math.min(1, tr * 6, (1 - tr) * 6) : 0);
      q.trail.style.strokeDashoffset = (260 * (1 - eio(tr)) - 260 * eio(seg(t, .64, .78))).toFixed(1);
      tf(q.a1, 0, 0, 1 - .03 * pulse(t, .46, .52));
      var bk = eo(seg(t, .56, .7)) * rs;
      txt(q.v1, fmt(4250000 - 500000 * bk)); txt(q.v2, fmt(1200000 + 500000 * bk));
      tf(q.a2, 0, 0, 1 + .04 * pulse(t, .58, .66));
      var dk = seg(t, .58, .64) * (1 - seg(t, .88, .94)); tf(q.d1, 0, 6 * (1 - dk), 1, 0, dk); tf(q.d2, 0, 6 * (1 - dk), 1, 0, dk);
      q.sp.style.strokeDashoffset = 210 * (1 - eo(seg(t, .64, .74)) * rs);
      q.sc.style.strokeDashoffset = 40 * (1 - eo(seg(t, .72, .78)) * rs);
      var rg = seg(t, .76, .9); tf(q.rg, 0, 0, .7 + .6 * rg, 0, rg > 0 && rg < 1 ? (1 - rg) * .9 : 0);
      tf(q.shd, 0, 0, 1 + .08 * pulse(t, .72, .8));
      var lb = eo(seg(t, .74, .8)) * rs; tf(q.shl, 0, 8 * (1 - lb), 1, 0, lb);
    }
  };

  /* =============================== CRM =============================== */
  var CRM_X = [8, 108, 208, 308], CRM_Y = 176;          // in board coordinates
  var CRM_HOP = [[.06, .17], [.36, .47], [.58, .69]];  // move windows col i -> i+1
  var CRM_N = [48, 26, 14, 9];
  S.crm = {
    label: "Savdo tizimi: bitim voronka bo'ylab yopiladi",
    dur: 8500, still: .84,
    html: function () {
      var cols = [['Yangi', 12, '#9a9aa0'], ['Muzokara', 7, '#4a4a50'], ['Taklif', 4, '#E10014'], ['Yopildi', 3, '#157F3C']];
      var cards = [[['Mijoz A', '8 mln', 'Sayt'], ['Mijoz B', '3 mln', 'Instagram']], [['Mijoz C', '15 mln', "Qo'ng'iroq"], ['Mijoz D', '6 mln', 'Sayt']], [['Mijoz E', '22 mln', 'Tavsiya']], [['Mijoz F', '9 mln', 'Sayt']]];
      var h = '<div class="rs-glow" style="left:60px"></div><div class="hdr"><b>Savdo voronkasi</b><span class="rs-demo">Demo</span></div>';
      h += '<div class="b3"><div class="bd"></div>';
      cols.forEach(function (c, i) {
        h += '<div class="col" style="left:' + CRM_X[i] + 'px"><span class="h">' + c[0] + '<em>' + c[1] + '</em></span><i class="dot" style="background:' + c[2] + '"></i>';
        cards[i].forEach(function (k, j) { h += '<div class="kc" style="top:' + (20 + j * 72) + 'px"><b>' + k[0] + '</b><small>' + k[1] + " so'm</small><i class=\"av\"></i><span class=\"tg\">" + k[2] + '</span></div>'; });
        h += '<div class="kc ghost" style="top:' + CRM_Y + 'px;height:70px"></div></div>';
      });
      h += "<div class=\"kc deal\"><i class=\"dsh\"></i><b>Demo loyiha</b><small>Мобильное приложение</small><span class=\"amt\">24 mln</span><span class=\"tg\">Issiq</span><i class=\"won\"></i></div>";
      h += '<div class="call"><i class="ph"></i><b>Qo\'ng\'iroq</b><small class="tm">00:00</small><div class="wv">' + [0, 1, 2, 3, 4].map(function (i) { return '<i style="left:' + i * 6 + 'px"></i>'; }).join('') + '</div></div>';
      h += '<div class="offer"><i></i><b>Taklif</b><small>yuborildi</small></div>';
      h += '</div>';
      h += '<div class="side3"><div class="fh">Voronka</div><div class="fn">';
      var lays = [[118, 'Murojaatlar'], [96, 'Muzokara'], [74, 'Taklif'], [52, 'Yopildi']];
      lays.forEach(function (l, i) {
        var w = l[0], w2 = lays[i + 1] ? lays[i + 1][0] : 40, x = (118 - w) / 2, x2 = (118 - w2) / 2;
        h += '<div class="lay l' + i + '" style="top:' + (i * 46) + 'px"><svg width="118" height="42"><path d="M' + x + ' 0H' + (x + w) + 'L' + (x2 + w2) + ' 42H' + x2 + 'Z" fill="var(--rs-card)" stroke="var(--rs-line)"/>' +
          '<path class="fl" d="M' + x + ' 0H' + (x + w) + 'L' + (x2 + w2) + ' 42H' + x2 + 'Z" fill="#E10014" opacity="0"/></svg><span>' + l[1] + '<em>' + CRM_N[i] + '</em></span></div>';
      });
      h += '</div><div class="tot"><small>Oylik savdo · demo</small><b class="tv">96 mln</b><em>▲ yangi bitim</em></div></div>';
      return h;
    },
    init: function (r) {
      return { deal: $(r, '.deal'), dsh: $(r, '.deal .dsh'), won: $(r, '.won'), call: $(r, '.call'), tm: $(r, '.call .tm'), wv: $$(r, '.call .wv i'), offer: $(r, '.offer'),
        ghosts: $$(r, '.kc.ghost'), lays: $$(r, '.fn .lay'), fls: $$(r, '.fn .fl'), cnt: $$(r, '.fn .lay em'), tv: $(r, '.tv'), tot: $(r, '.tot'), tem: $(r, '.tot em'),
        b3: $(r, '.b3'), side: $(r, '.side3') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .95, .99), sw = Math.sin(t * Math.PI * 2);
      q.b3.style.transform = 'perspective(1300px) rotateX(' + (14 + 1.5 * sw).toFixed(2) + 'deg) rotateY(' + (6 - 1.5 * sw).toFixed(2) + 'deg) rotateZ(-1.5deg)';
      q.side.style.transform = 'translate3d(0,' + (-4 * Math.sin(t * Math.PI * 2 + 1.2)).toFixed(2) + 'px,0)';
      // deal card position across columns
      var col = 0, x = CRM_X[0], arc = 0;
      CRM_HOP.forEach(function (w, i) { if (t >= w[0]) { var k = eio(seg(t, w[0], w[1])); x = lerp(CRM_X[i], CRM_X[i + 1], k); arc = Math.max(arc, Math.sin(k * Math.PI)); if (k > .5) col = i + 1; } });
      // lifted from pick-up (.03) until final drop (.72); returns home during reset
      var lift = eio(seg(t, .02, .06)) * (1 - eio(seg(t, .7, .75)));
      var home = eio(seg(t, .95, 1));
      if (home > 0) x = lerp(CRM_X[3], CRM_X[0], home);
      var bob = lift * 3 * Math.sin(t * Math.PI * 10);
      var z = 26 * lift + 30 * arc, tilt = lift * (-4 + 8 * arc * (arc > 0 ? 1 : 0)) ;
      q.deal.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + (CRM_Y + 12 - 26 * arc - 8 * lift + bob).toFixed(2) + 'px,' + z.toFixed(1) + 'px) rotate(' + tilt.toFixed(2) + 'deg) scale(' + (1 + .06 * lift + .04 * arc).toFixed(3) + ')';
      q.dsh.style.opacity = Math.min(1, lift + arc * .5).toFixed(3);
      q.deal.style.opacity = (1 - pulse(t, .95, 1) * .9).toFixed(3);
      q.won.style.transform = 'scale(' + (back(seg(t, .74, .78)) * (1 - seg(t, .93, .96))).toFixed(3) + ')';
      // target slot highlights while the card is above it
      q.ghosts.forEach(function (g, i) { var on = i === col && lift > .3 && t < .74; g.style.borderColor = on ? '#E10014' : ''; g.style.background = on ? 'var(--rs-sig-soft)' : ''; });
      // call bubble follows the card while in "Muzokara"
      var cb = back(seg(t, .18, .22)) * (1 - eio(seg(t, .33, .36)));
      tf(q.call, x + 56, CRM_Y - 40 + bob, lerp(.6, 1, cl(cb)), -3 * (1 - cl(cb)), cl(cb));
      var secs = Math.floor(84 * seg(t, .19, .34)); txt(q.tm, '0' + Math.floor(secs / 60) + ':' + ('0' + (secs % 60)).slice(-2));
      q.wv.forEach(function (b, i) { b.style.transform = 'scaleY(' + (.25 + .75 * Math.abs(Math.sin(t * 90 + i * 1.3))).toFixed(3) + ')'; });
      // offer document flies out in "Taklif"
      var of = back(seg(t, .49, .53)) * (1 - eio(seg(t, .56, .59)));
      tf(q.offer, x + 50 + 20 * seg(t, .49, .58), CRM_Y - 34 - 16 * seg(t, .49, .58), lerp(.6, 1, cl(of)), 4, cl(of));
      // funnel reacts on each arrival
      var arrive = [.04, CRM_HOP[0][1], CRM_HOP[1][1], CRM_HOP[2][1]];
      q.fls.forEach(function (f, i) {
        var on = seg(t, arrive[i], arrive[i] + .04) * rs, flash = pulse(t, arrive[i], arrive[i] + .08);
        f.setAttribute('opacity', (on * (.85 - i * .1) + .15 * flash).toFixed(3));
        q.lays[i].classList.toggle('on', on > .5);
        q.lays[i].style.transform = 'scale(' + (1 + .08 * flash).toFixed(3) + ')';
        txt(q.cnt[i], String(CRM_N[i] + (i > 0 && on > .5 ? 1 : 0)));
      });
      var tk = eo(seg(t, .74, .88)) * rs; txt(q.tv, fmt(96 + 24 * tk) + ' mln');
      tf(q.tot, 0, 0, 1 + .06 * pulse(t, .73, .83)); op(q.tem, seg(t, .76, .82) * rs);
    }
  };

  /* =============================== AI =============================== */
  var AI_F = [['Mijoz', 'Mijoz A', 74], ['Summa', "48 000 000 so'm", 118], ['Sana', '12.03.2026', 162], ['Muddat', '90 kun', 206]];
  var AI_A = "To'lov 10.06.2026 gacha — shartnomaning 4-bandi, 90 kun.";
  S.ai = {
    label: "Sun'iy intellekt: hujjatni o'qiydi va savolga javob beradi",
    dur: 8500, still: .86,
    html: function () {
      var h = '<div class="rs-glow" style="left:0"></div><div class="doc"><div class="t">SHARTNOMA № 17<small>NAMUNA · DEMO HUJJAT</small></div>';
      AI_F.forEach(function (f, i) {
        h += '<div class="l" style="top:' + (f[2] - 14) + 'px;width:' + (150 + (i * 23) % 40) + 'px"></div>';
        h += '<div class="fld" style="top:' + (f[2] - 4) + 'px"><i></i><span>' + f[0] + ': </span><b>' + f[1] + '</b></div>';
        h += '<div class="l" style="top:' + (f[2] + 24) + 'px;width:' + (170 - (i * 17) % 50) + 'px"></div>';
      });
      [236, 244, 252, 260].forEach(function (y, i) { h += '<div class="l" style="top:' + y + 'px;width:' + (190 - i * 22) + 'px"></div>'; });
      h += '<i class="stp"></i><svg class="sig" width="70" height="24"><path d="M2 18c8-14 12-14 14-4s6 6 10-4 8-6 10 2 10 2 14-6 8 4 18 2" fill="none" stroke="#2559E0" stroke-width="1.6" stroke-linecap="round"/></svg>';
      h += '</div><i class="scan"></i>';
      h += '<div class="pan"><div class="h">Ajratilgan ma\'lumot</div><span class="rs-demo">Demo</span>';
      AI_F.forEach(function (f, i) { h += '<div class="row" style="top:' + (40 + i * 35) + 'px"><small>' + f[0].toLowerCase() + '</small><u></u><b>' + f[1] + '</b></div>'; });
      h += '</div>';
      AI_F.forEach(function (f) { h += '<div class="chipf">' + f[1] + '</div>'; });
      h += '<div class="chat"><div class="sys">Hujjat yuklandi · Shartnoma №17</div><div class="sug"><span class="rs-f">Summa qancha?</span><span class="rs-f">Kim imzolagan?</span><span class="rs-f">To\'lov muddati?</span></div><div class="q">To\'lov muddati qachon tugaydi?</div><div class="a"><i class="bot"></i><span class="tx rs-f"></span><div class="ty"><i style="left:0"></i><i style="left:10px"></i><i style="left:20px"></i></div></div><div class="inp"><span class="it rs-f">Hujjat bo\'yicha savol bering…</span></div></div>';
      return h;
    },
    init: function (r) {
      return { scan: $(r, '.scan'), hl: $$(r, '.fld i'), chips: $$(r, '.chipf'), vals: $$(r, '.pan .row b'), skel: $$(r, '.pan .row u'), rows: $$(r, '.pan .row'),
        q: $(r, '.q'), a: $(r, '.a'), tx: $(r, '.a .tx'), ty: $(r, '.a .ty'), tyd: $$(r, '.a .ty i'), doc: $(r, '.doc'), pan: $(r, '.pan'), chat: $(r, '.chat'),
        sys: $(r, '.sys'), inp: $(r, '.inp .it'), sug: $(r, '.sug') };
    },
    frame: function (q, t) {
      var sc = seg(t, .02, .24), rs = 1 - seg(t, .95, .99);
      tf(q.scan, 0, lerp(40, 360, eio(sc)), 1, -3, sc > 0 && sc < 1 ? 1 : 0);
      tf(q.doc, 0, 3 * Math.sin(t * Math.PI * 2), 1, -3);
      q.pan.style.transform = 'perspective(1000px) rotateY(-9deg) rotateX(3deg) translate3d(0,' + (-4 * Math.sin(t * Math.PI * 2 + 1)).toFixed(2) + 'px,0)';
      q.chat.style.transform = 'perspective(1000px) rotateY(-9deg) rotateX(3deg) translate3d(0,' + (-3 * Math.sin(t * Math.PI * 2 + 2.2)).toFixed(2) + 'px,0)';
      var ans = seg(t, .58, .62) * rs;   // answer cites the "Muddat" field
      AI_F.forEach(function (f, i) {
        var hit = .02 + .22 * (f[2] / 320);
        var hk = eo(seg(t, hit, hit + .03)) * rs;
        var cite = i === 3 ? pulse(t, .58, .8) : 0;
        q.hl[i].style.transform = 'scaleX(' + hk.toFixed(3) + ')'; op(q.hl[i], Math.min(1, hk * (1 - .5 * seg(t, .5, .56)) + cite));
        var s = .16 + i * .065, k = seg(t, s, s + .1), e = eio(k);
        var x0 = 50, y0 = 30 + f[2] - 4 + (i * -3), x1 = 412, y1 = 70 + i * 35;
        tf(q.chips[i], lerp(x0, x1, e), lerp(y0, y1, e) - 46 * Math.sin(e * Math.PI), 1 + .12 * Math.sin(e * Math.PI), 0, k > 0 && k < 1 ? Math.min(1, k * 8, (1 - k) * 4) : 0);
        var v = seg(t, s + .085, s + .11) * rs;
        op(q.vals[i], v); op(q.skel[i], 1 - v);
        q.skel[i].style.transform = 'scaleX(' + (.75 + .25 * Math.sin(t * 40 + i)).toFixed(3) + ')';
        tf(q.rows[i], 0, 0, 1 + .05 * pulse(t, s + .08, s + .14));
      });
      op(q.sys, 1 - seg(t, .44, .48) * rs);
      var sg = seg(t, .4, .47) * rs; tf(q.sug, 0, -6 * sg, 1, 0, 1 - sg);
      // question is typed into the input, then sent
      var Q = "To'lov muddati qachon tugaydi?", qt = seg(t, .4, .47);
      txt(q.inp, qt > 0 && qt < 1 ? Q.slice(0, Math.ceil(Q.length * qt)) : "Hujjat bo'yicha savol bering…");
      var qk = back(seg(t, .48, .52)) * rs; tf(q.q, 14 * (1 - cl(qk)), 0, lerp(.85, 1, cl(qk)), 0, cl(qk));
      var ak = eo(seg(t, .53, .56)) * rs; tf(q.a, 0, 10 * (1 - ak), 1, 0, ak);
      op(q.ty, t > .53 && t < .59 ? 1 : 0);
      q.tyd.forEach(function (d, i) { tf(d, 0, -3 * Math.max(0, Math.sin(t * 60 - i * .9)), 1); });
      var n = Math.floor(AI_A.length * seg(t, .59, .76));
      txt(q.tx, t < .59 || rs <= 0 ? '' : AI_A.slice(0, n));
    }
  };

  /* ==== PACK2 BEGIN ==== */
  /* ============================ PACK 2 helpers ============================ */
  function cls(el, c) { if (el.__c !== c) { el.setAttribute("class", c); el.__c = c; } }
  var HAND = '<svg viewBox="0 0 32 36" width="30" height="34"><path d="M11 3.5c1.7 0 3 1.3 3 3V16l1.2-.4c1.5-.4 3 .4 3.4 1.8l.2.6 1-.3c1.5-.4 3 .4 3.4 1.8l.2.5.7-.2c1.6-.4 3.2.6 3.5 2.2l.6 3.6c.6 3.6-.7 7.2-3.6 9.4H13.4c-1.2-1.6-6.4-8.6-7.3-10-1-1.5-.4-3.4 1.2-4 1-.4 2.1-.1 2.8.6l.9.9V6.5c0-1.7 1.3-3 3-3z" fill="#fff" stroke="#0B0B0C" stroke-width="1.6" stroke-linejoin="round"/></svg>';

  /* =============================== AGENT =============================== */
  var AG_T = [[503, 62, "Клиенты", 'Mijoz A · faol'], [503, 150, 'Bank', '1 200 000 so\'m'], [503, 238, "Почта", 'Xat yuborildi']];
  var AG_P = ['M400 134 C432 104 436 62 462 62', 'M402 150 L462 150', 'M400 166 C432 196 436 238 462 238'];
  var AG_S = [['Mijozni bazadan tekshirish', "Клиенты"], ['To\'lovni tayyorlash', 'Bank'], ['Mijozga javob xati', "Почта"], ['Rahbarga hisobot', 'Hisobot']];
  /* step active windows [start, done] */
  var AG_W = [[.15, .27], [.29, .58], [.6, .7], [.72, .8]];
  /* tool call windows [tool, start] (token out 0.05, back 0.05) */
  var AG_C = [[0, .16], [1, .30], [1, .5], [2, .61]];
  var AG_L = [['09:41', 'Topshiriq qabul qilindi', 0], ['09:41', 'Mijoz A bazadan topildi', .27], ['09:41', 'Bank · ruxsat so\'raldi', .38],
    ['09:42', 'Bank · to\'lov tayyorlandi', .58], ['09:42', 'Pochta · xat yuborildi', .7], ['09:42', 'Hisobot rahbarga yuborildi', .8]];
  S.agent = {
    label: "AI agent: topshiriqni rejalashtiradi, tizimlarda bajaradi va muhim qadamda ruxsat so'raydi",
    dur: 9500, still: .86,
    html: function () {
      var h = '<div class="rs-glow" style="left:180px;top:20px"></div>';
      h += '<div class="tk rs-card"><i class="ic"></i><b>Yangi ariza #A-17</b><small>Mijoz A · to\'lov so\'rovi · demo</small><span class="bd">Yangi</span></div>';
      h += '<div class="pl rs-card"><div class="hd">Reja<span class="ct">0/4</span></div>';
      AG_S.forEach(function (s, i) {
        h += '<div class="sk" style="top:' + (40 + i * 26) + 'px;width:' + (150 - i * 14) + 'px"></div>' +
          '<div class="st" style="top:' + (34 + i * 26) + 'px"><i class="o"></i><i class="sp"></i><i class="ok">' + CHECK + '</i><span>' + s[0] + '</span><em>' + s[1] + '</em></div>';
      });
      h += '</div>';
      h += '<div class="lg rs-card"><div class="hd">Bajarilgan ishlar<span class="rs-demo">demo</span></div>';
      AG_L.forEach(function (l, i) { h += '<div class="li" style="top:' + (30 + i * 18) + 'px"><code>' + l[0] + '</code>' + l[1] + '</div>'; });
      h += '</div>';
      h += '<svg width="560" height="420" style="left:0;top:0">';
      AG_P.forEach(function (p) { h += '<path class="ln" d="' + p + '"/><path class="lh" d="' + p + '" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>'; });
      h += '</svg>';
      AG_T.forEach(function (tl, i) { h += '<div class="tl tl' + i + '" style="top:' + (tl[1] - 32) + 'px"><i class="ti"></i><b>' + tl[2] + '</b><small>' + tl[3] + '</small><i class="tk2">' + CHECK + '</i></div>'; });
      AG_C.forEach(function () { h += '<i class="pk"></i>'; });
      h += '<div class="core"><svg class="rg" width="112" height="112" viewBox="0 0 112 112"><circle cx="56" cy="56" r="52" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="90 237"/></svg>' +
        '<div class="nd"><i></i></div></div><div class="cs"><b>AI agent</b><small>Reja tuzmoqda</small></div>';
      h += '<div class="ap rs-card"><div class="v0"><i class="sh"></i><b>Inson nazorati</b><small>Muhim qadamlarda agent sizdan ruxsat so\'raydi</small></div>' +
        '<div class="v1"><div class="ah"><i></i>Ruxsat so\'raladi</div><b class="am">1 200 000 so\'m</b><small>To\'lov · Mijoz A · demo</small>' +
        '<span class="no">Rad etish</span><span class="yes">Tasdiqlash</span></div>' +
        '<div class="v2"><i class="okb">' + CHECK + '</i><b>Tasdiqlandi</b><small>Siz · 09:42</small></div></div>';
      h += '<div class="hand">' + HAND + '</div>';
      return h;
    },
    init: function (r) {
      $$(r, '.pk').forEach(function (p, i) { p.style.offsetPath = "path('" + AG_P[AG_C[i][0]] + "')"; });
      return { st: $$(r, '.pl .st'), sk: $$(r, '.pl .sk'), ct: $(r, '.pl .ct'), li: $$(r, '.lg .li'), lh: $$(r, '.lh'), tl: $$(r, '.tl'), pk: $$(r, '.pk'),
        rg: $(r, '.core .rg'), core: $(r, '.core'), cs: $(r, '.cs small'), nd: $(r, '.core .nd'), bd: $(r, '.tk .bd'), tk: $(r, '.tk'),
        ap: $(r, '.ap'), v0: $(r, '.ap .v0'), v1: $(r, '.ap .v1'), v2: $(r, '.ap .v2'), yes: $(r, '.ap .yes'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .95, .995);
      /* task card */
      tf(q.tk, 0, 0, 1 + .03 * pulse(t, 0, .06));
      var bs = t < .12 ? 'Yangi' : t < .8 ? 'Jarayonda' : 'Bajarildi';
      if (rs < .5) bs = 'Yangi';
      txt(q.bd, bs); cls(q.bd, 'bd' + (bs === 'Bajarildi' ? ' ok' : bs === 'Jarayonda' ? ' run' : ''));
      /* plan steps reveal + status */
      var done = 0;
      q.st.forEach(function (s, i) {
        var a = seg(t, .02 + i * .025, .06 + i * .025) * rs;
        tf(s, 8 * (1 - a), 0, 1, 0, a); op(q.sk[i], 1 - a);
        var w = AG_W[i], act = t >= w[0] && t < w[1], ok = t >= w[1] && rs > .5;
        if (ok) done++;
        var wait = i === 1 && t >= .38 && t < .5;
        cls(s, 'st' + (act ? ' on' : '') + (ok ? ' dn' : '') + (wait ? ' wt' : ''));
        var spr = act ? (t * 2400) % 360 : 0;
        q.st[i].children[1].style.transform = 'rotate(' + spr.toFixed(1) + 'deg)';
        op(q.st[i].children[1], act && !wait ? 1 : 0);
        tf(q.st[i].children[2], 0, 0, ok ? back(seg(t, w[1], w[1] + .03)) : 0);
      });
      txt(q.ct, done + '/4');
      /* log lines */
      q.li.forEach(function (l, i) { var k = seg(t, AG_L[i][2], AG_L[i][2] + .025) * (i === 0 ? 1 : rs); tf(l, 0, 5 * (1 - k), 1, 0, i === 0 ? 1 : k); cls(l, 'li' + (t >= AG_L[i][2] && t < AG_L[i][2] + .08 && i ? ' nw' : '')); });
      /* tool calls: line highlight + packet */
      var tAct = [0, 0, 0];
      q.pk.forEach(function (p, i) {
        var c = AG_C[i], ti = c[0], a = c[1];
        var go = seg(t, a, a + .05), bk = seg(t, a + .06, a + .1);
        var d = go < 1 ? eio(go) : 1 - eio(bk);
        p.style.offsetDistance = (d * 100).toFixed(1) + '%';
        op(p, (go > 0 && bk < 1) ? 1 : 0);
        cls(p, 'pk' + (go >= 1 ? ' rt' : ''));
        tAct[ti] = Math.max(tAct[ti], pulse(t, a, a + .1));
      });
      q.lh.forEach(function (l, i) { l.style.strokeDashoffset = (100 * (1 - Math.min(1, tAct[i] * 2))).toFixed(1); });
      var tDone = [t >= .27, t >= .58, t >= .7];
      q.tl.forEach(function (el, i) {
        tf(el, -3 * tAct[i], 0, 1 + .06 * tAct[i]);
        cls(el, 'tl tl' + i + (tAct[i] > .2 ? ' on' : '') + (tDone[i] && rs > .5 ? ' dn' : ''));
      });
      /* core */
      var wait = t >= .38 && t < .5, fin = t >= .8 && rs > .5;
      var rot = wait ? 0 : t * 1440;
      q.rg.style.transform = 'rotate(' + rot.toFixed(1) + 'deg)';
      cls(q.core, 'core' + (wait ? ' wt' : '') + (fin ? ' dn' : ''));
      tf(q.nd, 0, 0, 1 + .05 * Math.sin(t * Math.PI * 24) * (wait || fin ? 0 : 1) + .08 * pulse(t, .8, .86));
      var cs = t < .15 ? 'Reja tuzmoqda' : t < .29 ? 'Mijoz tekshirilmoqda' : t < .38 ? 'Bankka ulanmoqda' : t < .5 ? 'Ruxsat kutilmoqda' : t < .6 ? 'To\'lov tayyorlanmoqda' : t < .72 ? 'Xat yozilmoqda' : t < .8 ? 'Hisobot tuzmoqda' : 'Topshiriq bajarildi';
      if (rs < .5) cs = 'Reja tuzmoqda';
      txt(q.cs, cs);
      /* approval card: standby -> request -> approved -> standby */
      var r1 = seg(t, .37, .4), r2 = seg(t, .5, .53), r3 = seg(t, .95, .99);
      op(q.v0, Math.max(1 - r1, r3));
      tf(q.v1, 0, 8 * (1 - r1), 1, 0, r1 * (1 - r2));
      tf(q.v2, 0, 8 * (1 - r2), 1, 0, r2 * (1 - r3));
      q.ap.style.transform = 'translate3d(0,' + (-6 * r1 * (1 - r3)).toFixed(2) + 'px,0) scale(' + (1 + .03 * r1 * (1 - r2) - .03 * pulse(t, .47, .5)).toFixed(3) + ')';
      cls(q.ap, 'ap rs-card' + (wait ? ' req' : '') + (t >= .5 && t < .95 ? ' okc' : ''));
      cls(q.yes, 'yes' + (t >= .485 && t < .53 ? ' pr' : ''));
      /* hand */
      var hp = track([[.41, 548, 440, 0], [.46, 454, 371, 1], [.5, 454, 371, 1], [.55, 530, 440, 0]], t);
      var press = pulse(t, .465, .5);
      tf(q.hand, hp[1], hp[2], 1 - .14 * press, -8, hp[3]);
    }
  };

  /* =============================== VOICE =============================== */
  /* words: [text, highlight group or -1] */
  var VO_W = [['Assalomu', -1], ['alaykum.', -1], ['Ertaga', 2], ['soat', 2], ['o\'nga', 2], ['ikkita', 1], ['tort', 1], ['buyurtma', 0], ['qilmoqchiman.', -1]];
  var VO_C = [['Niyat: buyurtma', 32], ['Tort × 2', 128], ['Ertaga 10:00', 186]];
  /* form fields: [label, value, chip index or -1 (prefilled)] */
  var VO_F = [['Niyat', 'Buyurtma', 0], ['Mahsulot', 'Tort', 1], ['Soni', '2 ta', 1], ['Vaqt', 'Ertaga, 10:00', 2], ["Телефон", '+998 •• ••• •• 17', -1]];
  var VO_R = 'Rahmat! 2 ta tort ertaga soat 10:00 da tayyor bo\'ladi. Tasdiq SMS orqali yuborildi.';
  function wave(n, w, h) { var s = ''; for (var i = 0; i < n; i++) s += '<i style="left:' + (i * w).toFixed(1) + 'px;height:' + h + 'px"></i>'; return s; }
  S.voice = {
    label: "Ovozli AI: qo'ng'iroqni tinglaydi, niyatni tushunadi, buyurtmani o'zi rasmiylashtiradi",
    dur: 9000, still: .9,
    html: function () {
      var h = '<div class="rs-glow" style="left:-40px;top:20px"></div>';
      h += '<div class="cl"><i class="r1"></i><i class="r2"></i><div class="av"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></div>' +
        '<small class="cn">Kiruvchi qo\'ng\'iroq · demo</small><b class="nm">+998 •• ••• •• 17</b><code class="tm">00:00</code>' +
        '<span class="ss">Jiringlamoqda</span>' +
        '<div class="wv">' + wave(40, 5.45, 56) + '</div>' +
        '<small class="lb l1">Jonli matn</small><div class="tr">';
      VO_W.forEach(function (w) { h += '<span class="rs-f w' + (w[1] >= 0 ? ' g' + w[1] : '') + '">' + w[0] + '</span> '; });
      h += '</div><small class="lb l2">Aniqlangan niyat</small>';
      VO_C.forEach(function (c, i) { h += '<span class="ch c' + i + '" style="left:' + (c[1] - 16) + 'px">' + c[0] + '</span>'; });
      h += '</div>';
      h += '<div class="fm rs-card"><div class="hd">Buyurtma formasi<span class="rs-demo">demo</span></div><span class="sv">' + CHECK + 'Saqlandi</span>';
      VO_F.forEach(function (f, i) { h += '<div class="fd" style="top:' + (42 + i * 41) + 'px"><small>' + f[0] + '</small><div class="vb"><u></u><b>' + (f[2] < 0 ? f[1] : '') + '</b></div></div>'; });
      h += '</div>';
      VO_F.forEach(function (f) { if (f[2] >= 0) h += '<span class="gh">' + f[1] + '</span>'; });
      h += '<div class="rp rs-card"><div class="hd">AI ovozli javob</div><i class="spk"></i><div class="wv2">' + wave(30, 7.4, 30) + '</div><p class="rt"></p></div>';
      return h;
    },
    init: function (r) {
      return { r1: $(r, '.cl .r1'), r2: $(r, '.cl .r2'), av: $(r, '.cl .av'), tm: $(r, '.cl .tm'), ss: $(r, '.cl .ss'), bars: $$(r, '.cl .wv i'), w: $$(r, '.tr .w'),
        ch: $$(r, '.cl .ch'), fd: $$(r, '.fm .fd'), fv: $$(r, '.fm .fd b'), fu: $$(r, '.fm .fd u'), gh: $$(r, '.gh'), sv: $(r, '.fm .sv'), fm: $(r, '.fm'),
        rb: $$(r, '.rp .wv2 i'), rt: $(r, '.rp .rt'), rp: $(r, '.rp') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .95, .995);
      /* ringing */
      var ring = t < .05 || rs < 1;
      [q.r1, q.r2].forEach(function (el, i) { var k = ((t * 9 + i * .5) % 1); tf(el, 0, 0, 1 + .9 * k, 0, ring ? (1 - k) * .6 : 0); });
      tf(q.av, 0, 0, 1, ring ? 10 * Math.sin(t * 260) : 0);
      var sec = Math.round(42 * seg(t, .05, .9) * rs);
      txt(q.tm, '00:' + (sec < 10 ? '0' : '') + sec);
      var st = t < .05 || rs < .5 ? 'Jiringlamoqda' : t < .36 ? 'Mijoz gapirmoqda' : t < .66 ? 'Niyat aniqlanmoqda' : t < .9 ? 'AI javob bermoqda' : 'Yakunlandi · 0:42';
      txt(q.ss, st); cls(q.ss, 'ss' + (t >= .66 && t < .9 && rs > .5 ? ' ai' : t >= .9 && rs > .5 ? ' dn' : ''));
      /* caller waveform */
      var env = seg(t, .06, .09) * (1 - seg(t, .34, .37));
      var ph = t * 9000 / 16;
      for (var i = 0; i < q.bars.length; i++) {
        var n = Math.abs(Math.sin(i * .9 + ph * .21) * Math.sin(i * .37 - ph * .13 + 1.3)) * (.6 + .4 * Math.sin(ph * .05 + i * .2));
        q.bars[i].style.transform = 'scaleY(' + (.06 + env * (.15 + .85 * n)).toFixed(3) + ')';
      }
      /* live words + highlights */
      var hl = seg(t, .37, .42) * rs;
      q.w.forEach(function (el, i) {
        var k = seg(t, .08 + i * .029, .1 + i * .029) * rs;
        el.style.opacity = (.12 + .88 * k).toFixed(3);
        var g = VO_W[i][1];
        if (g >= 0) el.style.setProperty('--h', (hl * seg(t, .37 + g * .02, .4 + g * .02)).toFixed(3));
      });
      q.ch.forEach(function (c, i) {
        var k = seg(t, .39 + i * .03, .44 + i * .03) * rs;
        tf(c, 0, 0, 1 + .12 * pulse(t, .39 + i * .03, .46 + i * .03), 0, .45 + .55 * k);
        cls(c, 'ch c' + i + (k < .5 ? ' gh' : ''));
      });
      /* chips fly into fields */
      var gi = 0, filled = 1;
      VO_F.forEach(function (f, i) {
        var fv = q.fv[i], fu = q.fu[i];
        if (f[2] < 0) { op(fu, 0); return; }
        var a = .47 + gi * .045, fl = seg(t, a, a + .07);
        var g = q.gh[gi]; gi++;
        var sx = VO_C[f[2]][1], sy = 334, ex = 296, ey = 71 + i * 41;
        var e = eio(fl);
        tf(g, lerp(sx, ex, e), lerp(sy, ey, e) - 40 * Math.sin(e * Math.PI), 1, 0, fl > 0 && fl < 1 ? Math.min(1, fl * 5, (1 - fl) * 5) : 0);
        var k = seg(t, a + .065, a + .1) * rs;
        txt(fv, f[1].slice(0, Math.round(f[1].length * k)));
        op(fu, 1 - k);
        cls(q.fd[i], 'fd' + (k > 0 && k < 1 ? ' on' : '') + (k >= 1 ? ' dn' : ''));
        if (k >= 1) filled++;
      });
      var sv = seg(t, .66, .7) * rs;
      tf(q.sv, 0, 0, back(sv), 0, sv);
      cls(q.fm, 'fm rs-card' + (t >= .66 && t < .9 && rs > .5 ? ' ok' : ''));
      tf(q.fm, 0, 0, 1 + .025 * pulse(t, .66, .72));
      /* AI reply */
      var env2 = seg(t, .68, .7) * (1 - seg(t, .86, .89));
      for (var j = 0; j < q.rb.length; j++) {
        var m = Math.abs(Math.sin(j * 1.1 + ph * .27) * Math.cos(j * .41 - ph * .17));
        q.rb[j].style.transform = 'scaleY(' + (.1 + env2 * (.2 + .8 * m)).toFixed(3) + ')';
      }
      var rk = seg(t, .69, .86) * rs;
      txt(q.rt, VO_R.slice(0, Math.round(VO_R.length * rk)));
      cls(q.rp, 'rp rs-card' + (env2 > .1 ? ' on' : ''));
    }
  };

  /* =============================== AUTOPAY =============================== */
  var AP_M = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь"];
  var AP_L = [[0, '15.02', '2 000 000 so\'m yechildi'], [.2, '15.03', '2 000 000 so\'m yechildi'], [.38, '15.04', 'Rad etildi: mablag\' yetmadi'],
    [.43, '15.04', 'Eslatma SMS yuborildi'], [.64, '16.04', 'Qayta urinish: yechildi'], [.84, '15.05', '2 000 000 so\'m yechildi']];
  var AP_RC = 2 * Math.PI * 56;
  function apState(i, t) {
    if (i < 2) return ['paid', 'To\'landi'];
    if (i === 2) return t < .06 ? ['due', 'Bugun'] : t < .2 ? ['proc', 'Yechilmoqda'] : ['paid', 'To\'landi'];
    if (i === 3) return t < .27 ? ['plan', 'Rejada'] : t < .32 ? ['due', 'Bugun'] : t < .38 ? ['proc', 'Yechilmoqda'] : t < .58 ? ['fail', 'Mablag\' yetmadi'] : t < .64 ? ['proc', 'Qayta urinish'] : ['paid', '2-urinishda'];
    if (i === 4) return t < .7 ? ['plan', 'Rejada'] : t < .74 ? ['due', 'Bugun'] : t < .82 ? ['proc', 'Yechilmoqda'] : ['paid', 'To\'landi'];
    return ['plan', 'Rejada'];
  }
  S.autopay = {
    label: "Kredit to'lovi: kredit to'lovlari jadval bo'yicha avtomatik yechiladi, yetmasa eslatma va qayta urinish",
    dur: 9500, still: .9,
    html: function () {
      var h = '<div class="rs-glow" style="left:-60px;top:0"></div>';
      h += '<div class="lc rs-card"><div class="hd">Kredit<span class="rs-demo">demo</span></div><small class="sb">12 000 000 so\'m · 6 oy</small>' +
        '<svg class="rg" width="140" height="140" viewBox="0 0 140 140"><circle cx="70" cy="70" r="56" class="bgc"/><circle cx="70" cy="70" r="56" class="fg" stroke-dasharray="' + AP_RC.toFixed(1) + '" transform="rotate(-90 70 70)"/></svg>' +
        '<div class="cv"><small>Qoldiq</small><b>8 000 000</b><small>so\'m</small></div></div>';
      h += '<div class="acc rs-card"><i class="ic"></i><small>Hisob •••• 4821</small><b>2 350 000 <span>so\'m</span></b><em class="dl"></em></div>';
      h += '<div class="au rs-card"><div class="hd">To\'lovlar tarixi<span class="ct">1</span></div>';
      AP_L.forEach(function (l) { h += '<div class="li"><code>' + l[1] + '</code>' + l[2] + '</div>'; });
      h += '</div>';
      h += '<div class="sc rs-card"><div class="hd">To\'lov jadvali<span class="dt">Bugun · 15.03</span></div><div class="cols"><span>Oy</span><span>Summa</span><span>Holat</span></div>';
      AP_M.forEach(function (m, i) {
        h += '<div class="rw" style="top:' + (58 + i * 39) + 'px"><b>' + m + '</b><small>15.0' + (i + 1) + '</small><span class="sm">2 000 000</span><span class="ps"><i class="sp"></i><i class="ok">' + CHECK + '</i><em></em></span></div>';
      });
      h += '</div>';
      h += '<div class="nt rs-card"><div class="v0"><i class="tg"></i><b>Avto-yechish yoqilgan</b><small>Har oy 15-sanada · 09:00</small></div>' +
        '<div class="v1"><i class="sms"></i><b>SMS · Demo Bank</b><small>Mablag\' yetarli emas. Hisobni to\'ldiring — ertaga qayta urinamiz.</small></div></div>';
      h += '<div class="coin">2 000 000</div>';
      return h;
    },
    init: function (r) {
      return { fg: $(r, '.lc .fg'), cv: $(r, '.lc .cv b'), lc: $(r, '.lc'), ab: $(r, '.acc b'), dl: $(r, '.acc .dl'), acc: $(r, '.acc'), au: $$(r, '.au .li'), act: $(r, '.au .ct'),
        dt: $(r, '.sc .dt'), rw: $$(r, '.sc .rw'), ps: $$(r, '.sc .ps'), pe: $$(r, '.sc .ps em'), sp: $$(r, '.sc .ps .sp'), v0: $(r, '.nt .v0'), v1: $(r, '.nt .v1'), nt: $(r, '.nt'), coin: $(r, '.coin') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .95, .995), ts = rs < .5 ? 0 : t;
      /* money */
      var pd = eo(seg(t, .14, .22)) + eo(seg(t, .6, .67)) + eo(seg(t, .78, .85));
      var rem = 8e6 - 2e6 * pd * rs;
      txt(q.cv, fmt(rem));
      q.fg.style.strokeDashoffset = (AP_RC * (1 - rem / 12e6)).toFixed(1);
      tf(q.lc, 0, 0, 1 + .02 * (pulse(t, .18, .26) + pulse(t, .64, .72) + pulse(t, .82, .9)));
      var bal = 2350000 + (-2e6 * eo(seg(t, .1, .18)) + 4.5e6 * eo(seg(t, .5, .54)) - 2e6 * eo(seg(t, .58, .64)) - 2e6 * eo(seg(t, .76, .82))) * rs;
      txt(q.ab.firstChild, fmt(bal) + ' ');
      var dlTxt = t < .3 ? '− 2 000 000' : t < .56 ? '+ 4 500 000' : '− 2 000 000';
      var dk = pulse(t, .09, .22) + pulse(t, .49, .58) + pulse(t, .57, .68) + pulse(t, .75, .86);
      txt(q.dl, dlTxt); cls(q.dl, 'dl' + (dlTxt.charAt(0) === '+' ? ' up' : ''));
      tf(q.dl, 0, -6 * Math.min(1, dk), 1, 0, Math.min(1, dk * 1.6));
      cls(q.acc, 'acc rs-card' + (t >= .36 && t < .54 && rs > .5 ? ' low' : ''));
      /* coin: [start, end, fail] */
      var cy = 0, co = 0, cf = false;
      [[.1, .2], [.32, .4, 1], [.58, .66], [.76, .84]].forEach(function (c) {
        var k = seg(t, c[0], c[1]);
        if (k > 0 && k < 1) {
          if (c[2]) { var up = eo(Math.min(1, k * 2)) * .45; cy = up; co = k < .7 ? 1 : (1 - k) / .3; cf = k > .45; }
          else { cy = eio(k); co = Math.min(1, k * 6, (1 - k) * 6); }
        }
      });
      var shake = cf ? Math.sin(t * 900) * 5 * (1 - seg(t, .36, .4)) : 0;
      tf(q.coin, shake, -128 * cy, 1 - .25 * cy, 0, co);
      cls(q.coin, 'coin' + (cf ? ' no' : ''));
      /* date */
      txt(q.dt, 'Bugun · ' + (ts < .27 ? '15.03' : ts < .56 ? '15.04' : ts < .7 ? '16.04' : '15.05'));
      tf(q.dt, 0, 0, 1 + .12 * (pulse(t, .26, .3) + pulse(t, .55, .59) + pulse(t, .69, .73)));
      /* rows */
      q.rw.forEach(function (rw, i) {
        var s = apState(i, ts);
        cls(rw, 'rw ' + s[0]);
        txt(q.pe[i], s[1]);
        q.sp[i].style.transform = s[0] === 'proc' ? 'rotate(' + ((t * 3000) % 360).toFixed(0) + 'deg)' : '';
        var hi = s[0] === 'due' || s[0] === 'proc' || s[0] === 'fail';
        tf(rw, hi ? -4 : 0, 0, hi ? 1.03 : 1);
      });
      /* notice card */
      var n1 = seg(t, .41, .45) * (1 - seg(t, .6, .64));
      op(q.v0, 1 - n1); tf(q.v1, 0, 8 * (1 - n1), 1, 0, n1);
      cls(q.nt, 'nt rs-card' + (n1 > .5 ? ' warn' : ''));
      tf(q.nt, 0, -6 * n1, 1 + .03 * pulse(t, .41, .47));
      /* audit list: show latest two */
      var nf = 1;
      for (var k = 1; k < AP_L.length; k++) nf += seg(t, AP_L[k][0], AP_L[k][0] + .03) * rs;
      txt(q.act, String(Math.round(nf)));
      q.au.forEach(function (li, k) {
        var p = k - nf + 2; /* 1 = newest slot, 0 = older slot */
        var o = p > 1 ? Math.max(0, 2 - p) : p < 0 ? Math.max(0, 1 + 4 * p) : 1;
        tf(li, 0, 30 + p * 16, 1, 0, o);
        cls(li, 'li' + (p > .5 && p <= 1.2 && k ? ' nw' : ''));
      });
    }
  };

  /* =============================== RAG =============================== */
  var RG_D = [['Ta\'til nizomi', 'HUJJAT'], ['Ichki tartib', 'HUJJAT'], ['Shartnoma №12', 'HUJJAT'], ['Kadrlar tartibi', 'HUJJAT'], ["Безопасность", 'HUJJAT'], ['Narxlar', 'JADVAL'],
    ['Ariza shakli', 'HUJJAT'], ['Yillik hisobot', 'HUJJAT'], ['Katalog', 'HUJJAT'], ['Ta\'minot', 'HUJJAT'], ['Ish qoidalari', 'HUJJAT'], ['Buyruq №7', 'HUJJAT']];
  var RG_M = [[0, '4-bet', '1'], [3, '2-bet', '2'], [6, '1-bet', '3']];
  var RG_Q = 'Yillik ta\'til necha kun?';
  var RG_A = [['Xodimga yillik 21 kunlik asosiy ta\'til beriladi', 0], [' Ariza kamida 14 kun oldin yoziladi', 1], [' va bo\'lim rahbari bilan kelishiladi', 2], ['.', -1]];
  var RG_AL = RG_A.reduce(function (s, a) { return s + a[0].length; }, 0);
  function rgPos(i) { return [22 + (i % 3) * 92, 42 + Math.floor(i / 3) * 90]; }
  S.rag = {
    label: "Bilim bazasi: AI ichki hujjatlardan qidirib, manbasini ko'rsatib javob beradi",
    dur: 9500, still: .88,
    html: function () {
      var h = '<div class="rs-glow" style="left:-60px"></div><div class="wh">Ichki hujjatlar <span>· 1 248 sahifa · demo</span></div><div class="wl">';
      RG_D.forEach(function (d, i) {
        var p = rgPos(i);
        h += '<div class="dc" style="left:' + p[0] + 'px;top:' + p[1] + 'px"><code>' + d[1] + '</code><b>' + d[0] + '</b>' +
          '<i class="l" style="top:34px;width:56px"></i><i class="l" style="top:42px;width:48px"></i><i class="l" style="top:50px;width:58px"></i><i class="l" style="top:58px;width:36px"></i>' +
          '<i class="hl"></i><span class="sc"></span></div>';
      });
      h += '<i class="ring"></i></div>';
      h += '<svg class="lk" width="560" height="420" style="left:0;top:0">';
      RG_M.forEach(function () { h += '<path pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>'; });
      h += '</svg>';
      h += '<div class="pn rs-card"><div class="hd">Bilim bazasi AI<span class="rs-demo">demo</span></div>' +
        "<div class=\"hn\"><small>Ulangan manbalar</small><span class=\"rs-f\">Disk</span><span class=\"rs-f\">Yo'riqnomalar</span><span class=\"rs-f\">Почта</span><span class=\"rs-f\">Mijozlar bazasi</span><p class=\"rs-f\">Javob faqat sizning hujjatlaringizdan, manbasi bilan.</p></div>" +
        '<div class="q">' + RG_Q + '</div><div class="a"><i class="bot"></i><div class="ty"><i style="left:0"></i><i style="left:9px"></i><i style="left:18px"></i></div><p class="tx">';
      RG_A.forEach(function (a) { h += '<span class="rs-f"></span>' + (a[1] >= 0 ? '<sup>' + (a[1] + 1) + '</sup>' : ''); });
      h += '</p></div><small class="sl">Manbalar</small>';
      RG_M.forEach(function (m, k) { h += '<div class="src" style="top:' + (230 + k * 27) + 'px"><i>' + (k + 1) + '</i><b>' + RG_D[m[0]][0] + '</b><small>' + m[1] + '</small></div>'; });
      h += '<div class="inp"><span class="it rs-f"></span></div></div><div class="fq">' + RG_Q + '</div>';
      return h;
    },
    init: function (r) {
      return { dc: $$(r, '.wl .dc'), hl: $$(r, '.wl .hl'), sc: $$(r, '.wl .sc'), ring: $(r, '.wl .ring'), lk: $$(r, '.lk path'), q: $(r, '.pn .q'), a: $(r, '.pn .a'),
        ty: $(r, '.pn .ty'), tyd: $$(r, '.pn .ty i'), sp: $$(r, '.pn .tx span'), sup: $$(r, '.pn .tx sup'), src: $$(r, '.pn .src'), it: $(r, '.pn .it'), fq: $(r, '.fq'), sl: $(r, '.pn .sl'), hn: $(r, '.pn .hn') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .95, .995);
      /* typing the question in the input */
      var qk = seg(t, .02, .12) * (1 - seg(t, .13, .14));
      txt(q.it, qk > 0 ? RG_Q.slice(0, Math.round(RG_Q.length * qk)) : 'Hujjatlar bo\'yicha savol bering…');
      cls(q.it, 'it rs-f' + (qk > 0 ? ' on' : ''));
      /* question flies into the wall */
      var fk = seg(t, .13, .22), fe = eio(fk);
      tf(q.fq, lerp(330, 112, fe), lerp(366, 200, fe) - 50 * Math.sin(fe * Math.PI), 1 - .5 * fe, 0, fk > 0 && fk < 1 ? Math.min(1, fk * 8, (1 - fk) * 4) : 0);
      /* scan ring */
      var rk = seg(t, .2, .34);
      tf(q.ring, 0, 0, .05 + 2.6 * rk, 0, rk > 0 && rk < 1 ? (1 - rk) * .9 : 0);
      var match = {};
      RG_M.forEach(function (m, k) { match[m[0]] = k; });
      var lit = seg(t, .32, .38) * rs, fw = eio(seg(t, .38, .5)) * rs;
      q.dc.forEach(function (d, i) {
        var p = rgPos(i), dx = p[0] + 40 - 152, dy = p[1] + 41 - 200, dist = Math.sqrt(dx * dx + dy * dy) / 260;
        var scan = pulse(t, .2 + dist * .14, .26 + dist * .14);
        var fl = Math.sin(t * Math.PI * 2 + i * 1.7) * 2;
        var k = match[i];
        if (k == null) {
          tf(d, 0, fl, 1, 0, 1 - .6 * lit);
          op(q.hl[i], scan * .6); op(q.sc[i], 0);
        } else {
          var tx = 196 - p[0], ty = 52 + k * 110 - p[1];
          var cite = pulse(t, [.56, .66, .75][k], [.56, .66, .75][k] + .08);
          d.style.transform = 'translate3d(' + (tx * fw).toFixed(1) + 'px,' + (ty * fw + fl).toFixed(1) + 'px,0) scale(' + (1 + .32 * fw + .06 * cite).toFixed(3) + ')';
          d.style.opacity = 1;
          d.style.zIndex = fw > .01 ? 3 : '';
          op(q.hl[i], Math.max(scan * .6, lit));
          txt(q.sc[i], RG_M[k][2]); tf(q.sc[i], 0, 0, back(seg(t, .34 + k * .02, .38 + k * .02)) * rs, 0, lit);
          cls(d, 'dc m' + (lit > .5 ? ' on' : '') + (cite > .3 ? ' ct' : ''));
        }
      });
      /* answer panel */
      var hn = 1 - seg(t, .42, .46) * rs; tf(q.hn, 0, -6 * (1 - hn), 1, 0, hn);
      var qa = seg(t, .46, .5) * rs;
      tf(q.q, 0, 8 * (1 - qa), 1, 0, qa);
      var aa = seg(t, .49, .52) * rs;
      tf(q.a, 0, 8 * (1 - aa), 1, 0, aa);
      var typing = t > .5 && t < .54;
      op(q.ty, typing ? 1 : 0);
      q.tyd.forEach(function (d, i) { tf(d, 0, -3 * Math.max(0, Math.sin(t * 160 - i)), 1); });
      var n = Math.round(RG_AL * seg(t, .54, .8) * rs), acc = 0;
      RG_A.forEach(function (a, i) {
        var s = Math.max(0, Math.min(a[0].length, n - acc)); acc += a[0].length;
        txt(q.sp[i], a[0].slice(0, s));
        if (a[1] >= 0) { var on = s >= a[0].length; var sup = q.sup[a[1]]; tf(sup, 0, 0, on ? back(Math.min(1, (n - acc + 1) / 4)) : 0, 0, on ? 1 : 0); }
      });
      /* sources + link lines */
      var acc2 = 0;
      RG_M.forEach(function (m, k) {
        acc2 += RG_A[k][0].length;
        var on = n >= acc2;
        var s = seg(t, .4 + k * .03, .46 + k * .03) * rs;
        tf(q.src[k], 8 * (1 - s), 0, 1, 0, s);
        cls(q.src[k], 'src' + (on ? ' on' : ''));
        var lk = q.lk[k];
        lk.setAttribute('d', 'M330 ' + (255 + k * 27) + ' C300 ' + (255 + k * 27) + ' 330 ' + (93 + k * 110) + ' 292 ' + (93 + k * 110));
        lk.style.strokeDashoffset = (100 - 100 * eo(seg(t, .4 + k * .03, .5 + k * .03)) * rs).toFixed(1);
        cls(lk, on ? 'on' : '');
      });
      op(q.sl, seg(t, .4, .44) * rs);
    }
  };

  /* =============================== MARKET =============================== */
  var MK_P = [['Choynak', 189000, 0, '#EDEBE6', '#4a4a50'], ['Ryukzak', 259000, 2, '#E3E1DB', '#0B0B0C'], ['Quloqchin', 349000, 1, '#E6E4DE', '#0B0B0C'],
    ["Часы", 420000, 1, '#F2F1EE', '#6a6a70'], ['Krossovka', 510000, 2, '#FBE3E5', '#E10014'], ['Lampa', 129000, 0, '#E9E7E2', '#2a2a2f']];
  var MK_S = ['A', 'B', 'C'];
  function mkCard(i) { return [168 + (i % 2) * 107, 80 + Math.floor(i / 2) * 104]; }
  var MK_ROUTE = 'M8 40 C30 40 34 14 60 16 S96 44 120 12';
  S.market = {
    label: "Marketpleys: sotuvchi, xaridor, to'lov va yetkazib berish bitta tizimda",
    dur: 9500, still: .9,
    html: function () {
      var h = '<div class="rs-glow" style="left:80px"></div><small class="sh">Sotuvchilar</small>';
      MK_S.forEach(function (s, i) { h += '<div class="sl rs-card" style="top:' + (40 + i * 62) + 'px"><i>' + s + '</i><b>Sotuvchi ' + s + '</b><small>' + (12 + i * 7) + ' mahsulot · demo</small></div>'; });
      h += '<div class="os rs-card"><div class="hd">Buyurtma #M-1024</div>';
      ['Savat', 'To\'lov', 'Kuryer', 'Yetkazildi'].forEach(function (s, i) { h += '<div class="sp" style="top:' + (34 + i * 15) + 'px"><i></i>' + s + '</div>'; });
      h += '<i class="bar"><u></u></i></div>';
      h += '<div class="sf"><div class="hd">Demo Market</div><div class="se">Qidirish…</div>';
      MK_P.forEach(function (p, i) {
        var c = mkCard(i);
        h += (i >= 4 ? '<i class="slot" style="left:' + (c[0] - 160) + 'px;top:' + (c[1] - 16) + 'px"></i>' : '');
      });
      h += '</div>';
      MK_P.forEach(function (p, i) {
        var c = mkCard(i);
        h += '<div class="pc" style="left:' + c[0] + 'px;top:' + c[1] + 'px"><div class="im" style="background:' + p[3] + '"><i class="i' + i + '" style="--c:' + p[4] + '"></i></div><b>' + p[0] + '</b><small>' + fmt(p[1]) + ' so\'m</small><span class="pl">+</span><em>' + MK_S[p[2]] + '</em></div>';
      });
      h += '<div class="gh"><div class="im" style="background:' + MK_P[2][3] + '"><i class="i2" style="--c:#0B0B0C"></i></div></div>';
      h += '<div class="ct rs-card"><div class="hd">Savat<span class="n">0</span></div><div class="emp">Savat bo\'sh</div>' +
        '<div class="row"><div class="im" style="background:' + MK_P[2][3] + '"><i class="i2" style="--c:#0B0B0C"></i></div><b>Quloqchin</b><small>349 000 so\'m</small></div>' +
        '<div class="tot"><small>Jami</small><b>0 so\'m</b></div><div class="pay"><span class="lb">To\'lash</span><i class="spn"></i></div></div>';
      h += '<div class="cr rs-card"><div class="hd">Kuryer</div><svg class="mp" width="128" height="52" viewBox="0 0 128 52"><path class="rd" d="' + MK_ROUTE + '"/><path class="rd2" d="' + MK_ROUTE + '" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/><circle cx="8" cy="40" r="4" class="a"/><circle cx="120" cy="12" r="4" class="b"/></svg><i class="dot"></i><small class="cs">Kutilmoqda</small></div>';
      h += '<div class="bl rs-card"><small>Sotuvchi B balansi</small><b>2 450 000</b><em>+ 349 000</em><div class="bars">';
      [.45, .6, .4, .7, .55, .8, .3].forEach(function (v, i) { h += '<i style="left:' + (i * 18) + 'px;height:' + Math.round(v * 34) + 'px"></i>'; });
      h += '</div></div>';
      h += '<div class="hand">' + HAND + '</div>';
      return h;
    },
    init: function (r) {
      $(r, '.cr .dot').style.offsetPath = "path('" + MK_ROUTE + "')";
      return { sl: $$(r, '.sl'), pc: $$(r, '.pc'), slot: $$(r, '.sf .slot'), gh: $(r, '.gh'), n: $(r, '.ct .n'), emp: $(r, '.ct .emp'), row: $(r, '.ct .row'), tot: $(r, '.ct .tot b'),
        pay: $(r, '.ct .pay'), lb: $(r, '.ct .pay .lb'), spn: $(r, '.ct .pay .spn'), ct: $(r, '.ct'), rd2: $(r, '.cr .rd2'), dot: $(r, '.cr .dot'), cs: $(r, '.cr .cs'), cr: $(r, '.cr'),
        bv: $(r, '.bl b'), be: $(r, '.bl em'), bars: $$(r, '.bl .bars i'), bl: $(r, '.bl'), hand: $(r, '.hand'), sp: $$(r, '.os .sp'), bar: $(r, '.os .bar u'), pl: $$(r, '.pc .pl') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .95, .995), ts = rs < .5 ? 0 : t;
      /* new products flow in from sellers */
      q.pc.forEach(function (p, i) {
        var fl = Math.sin(t * Math.PI * 2 + i) * 1.5;
        if (i < 4) { tf(p, 0, fl, 1 + .05 * (i === 2 ? pulse(t, .24, .3) : 0)); return; }
        var a = i === 4 ? .03 : .1, k = seg(t, a, a + .1) * rs, e = eio(k);
        var c = mkCard(i), s = MK_P[i][2], sx = 16 + 20 - c[0], sy = 40 + s * 62 + 6 - c[1];
        tf(p, sx * (1 - e), sy * (1 - e) - 30 * Math.sin(e * Math.PI) + fl * e, .5 + .5 * e, -8 * (1 - e), k > 0 ? Math.min(1, k * 5) : 0);
        op(q.slot[i - 4], 1 - k);
      });
      q.sl.forEach(function (s, i) { tf(s, 4 * (pulse(t, .02, .1) * (i === 2) + pulse(t, .09, .17) * (i === 0)), 0, 1); cls(s, 'sl rs-card' + ((i === 2 && t > .02 && t < .12) || (i === 0 && t > .09 && t < .19) || (i === 1 && t > .78 && t < .92) ? ' on' : '')); });
      cls(q.pl[2], 'pl' + (t > .255 && t < .29 ? ' pr' : ''));
      /* hand: tap + on Quloqchin, then To'lash */
      var hp = track([[.16, 300, 440, 0], [.24, 241, 261, 1], [.3, 241, 261, 1], [.38, 458, 142, 1], [.44, 458, 142, 1], [.5, 520, 300, 0]], t);
      var press = pulse(t, .255, .29) + pulse(t, .4, .44);
      tf(q.hand, hp[1], hp[2], 1 - .14 * press, -8, hp[3]);
      /* ghost to cart */
      var gk = seg(t, .28, .36), ge = eio(gk);
      tf(q.gh, lerp(174, 404, ge), lerp(190, 58, ge) - 40 * Math.sin(ge * Math.PI), 1 - .55 * ge, 0, gk > 0 && gk < 1 ? 1 : 0);
      var inCart = ts >= .36;
      txt(q.n, inCart ? '1' : '0'); tf(q.n, 0, 0, 1 + .5 * pulse(t, .35, .4));
      op(q.emp, inCart ? 0 : 1); tf(q.row, 0, inCart ? 0 : 6, 1, 0, seg(t, .35, .38) * rs);
      txt(q.tot, (inCart ? '364 000' : '0') + ' so\'m');
      var paying = ts >= .43 && ts < .5, paid = ts >= .5;
      txt(q.lb, paid ? 'To\'landi' : paying ? 'To\'lanmoqda' : 'To\'lash');
      cls(q.pay, 'pay' + (paying ? ' ld' : '') + (paid ? ' ok' : '') + (inCart ? '' : ' off'));
      q.spn.style.transform = 'rotate(' + ((t * 3000) % 360).toFixed(0) + 'deg)';
      /* courier */
      var ck = seg(t, .52, .78) * rs;
      q.dot.style.offsetDistance = (eio(ck) * 100).toFixed(1) + '%';
      q.rd2.style.strokeDashoffset = (100 - 100 * eio(ck)).toFixed(1);
      txt(q.cs, ts < .5 ? 'Kutilmoqda' : ts < .52 ? 'Kuryer tayinlandi' : ts < .78 ? 'Yo\'lda · 12 daq' : 'Yetkazildi');
      cls(q.cr, 'cr rs-card' + (ts >= .78 ? ' dn' : ts >= .5 ? ' on' : ''));
      /* seller balance */
      var bk = eo(seg(t, .8, .88)) * rs;
      txt(q.bv, fmt(2450000 + 349000 * bk));
      tf(q.be, 0, 6 * (1 - seg(t, .8, .84)), 1, 0, seg(t, .8, .84) * rs);
      q.bars[6].style.transform = 'scaleY(' + (1 + 1.8 * bk).toFixed(3) + ')';
      cls(q.bl, 'bl rs-card' + (t > .8 && t < .92 ? ' on' : ''));
      /* order stepper */
      var st = ts < .36 ? -1 : ts < .5 ? 0 : ts < .52 ? 1 : ts < .78 ? 2 : 3;
      q.sp.forEach(function (s, i) { cls(s, 'sp' + (i <= st ? ' dn' : '') + (i === st + 1 && st >= 0 ? ' nx' : '')); });
      q.bar.style.transform = 'scaleY(' + Math.max(0, (st + seg(t, [.36, .5, .52, .78][Math.max(0, st)], [.4, .52, .58, .82][Math.max(0, st)])) / 3).toFixed(3) + ')';
    }
  };

  /* =============================== DEVOPS =============================== */
  var DV_N = [['Commit', 'a3f9c2e'], ['AI review', '1 izoh'], ['Testlar', '0/128'], ['Deploy', 'v1.4.2']];
  var DV_L = [[0, '09:12', 'Commit a3f9c2e · Dev A'], [.16, '09:13', 'AI review: 1 izoh'], [.27, '09:13', 'Izoh tuzatildi'], [.42, '09:15', 'Testlar o\'tdi · 128/128'],
    [.47, '09:16', 'Deploy v1.4.2 boshlandi'], [.64, '09:18', 'Ogohlantirish: xatolar 4.8%'], [.68, '09:18', 'Avto-rollback → v1.4.1'], [.82, '09:19', 'Barqaror · xatolar 0.3%']];
  var DV_CW = 230, DV_WIN = .32, DV_TW = DV_CW / DV_WIN;
  function dvV(t) {
    t = ((t % 1) + 1) % 1;
    var sp = eo(seg(t, .6, .645)) * (1 - eio(seg(t, .72, .82)));
    return .32 + .07 * Math.sin(t * 97) + .05 * Math.sin(t * 213 + 1) + 4.5 * sp + .25 * sp * Math.sin(t * 300);
  }
  function dvY(v) { return 88 - v * 13; }
  function dvPath() {
    var d = '';
    for (var i = 0; i <= 260; i++) { var tt = -DV_WIN + i * (1 + DV_WIN) / 260; d += (i ? 'L' : 'M') + ((tt + DV_WIN) * DV_TW).toFixed(1) + ' ' + dvY(dvV(tt)).toFixed(1); }
    return d;
  }
  S.devops = {
    label: "DevOps: kod tekshiruvi, testlar, serverlarga deploy, ogohlantirish va avtomatik qaytarish",
    dur: 10000, still: .9,
    html: function () {
      var h = '<div class="rs-glow" style="top:-40px"></div><svg class="pl" width="560" height="120" style="left:0;top:0">';
      for (var i = 0; i < 3; i++) h += '<path class="cn" d="M' + (126 + i * 138) + ' 58 L' + (154 + i * 138) + ' 58"/>';
      h += '</svg>';
      DV_N.forEach(function (n, i) {
        h += '<div class="nd n' + i + '" style="left:' + (16 + i * 138) + 'px"><i class="ic"></i><b>' + n[0] + '</b><small>' + n[1] + '</small><i class="st"></i>' +
          (i === 2 ? '<i class="pb"><u></u></i>' : '') + '</div>';
      });
      for (var j = 0; j < 3; j++) h += '<i class="pk"></i>';
      h += '<div class="cm"><code>pay.js:42</code>Null tekshiruvi qo\'shing<span>' + CHECK + ' Tuzatildi</span></div>';
      h += "<div class=\"svs rs-card\"><div class=\"hd\">Серверы<span class=\"rs-demo\">demo</span></div>";
      for (var k = 0; k < 6; k++) h += '<div class="sv" style="left:' + (12 + (k % 3) * 78) + 'px;top:' + (36 + Math.floor(k / 3) * 56) + 'px"><b>srv-' + (k + 1) + '</b><em>v1.4.1</em><i class="ld"></i><i class="ln" style="top:28px"></i><i class="ln" style="top:36px"></i></div>';
      h += '</div>';
      h += '<div class="ch rs-card"><div class="hd">Xatolar ulushi<span class="vv">0.3%</span></div><div class="cw"><i class="th"></i><small class="tl">chegara 2%</small>' +
        '<svg class="sr" width="' + Math.ceil((1 + DV_WIN) * DV_TW + 4) + '" height="96"><path class="ar" d="' + dvPath() + '"/></svg><i class="now"></i></div>' +
        '<div class="al">' + '<i></i>Ogohlantirish · xatolar 4.8%</div></div>';
      h += '<div class="lg rs-card"><div class="hd">Hodisalar</div>';
      DV_L.forEach(function (l) { h += '<div class="li"><code>' + l[1] + '</code>' + l[2] + '</div>'; });
      h += '</div><div class="stb"><i></i><span>Barqaror</span></div>';
      return h;
    },
    init: function (r) {
      $$(r, '.pk').forEach(function (p, i) { p.style.offsetPath = "path('M" + (126 + i * 138) + " 58 L" + (154 + i * 138) + " 58')"; });
      return { nd: $$(r, '.nd'), ns: $$(r, '.nd small'), pk: $$(r, '.pk'), pb: $(r, '.n2 .pb u'), cm: $(r, '.cm'), cmo: $(r, '.cm span'), sv: $$(r, '.sv'), se: $$(r, '.sv em'),
        sr: $(r, '.ch .sr'), now: $(r, '.ch .now'), vv: $(r, '.ch .vv'), ch: $(r, '.ch'), al: $(r, '.ch .al'), li: $$(r, '.lg .li'), stb: $(r, '.stb'), sts: $(r, '.stb span') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .95, .995), ts = rs < .5 ? 0 : t;
      /* pipeline */
      var wins = [[0, .1], [.1, .28], [.3, .42], [.46, .62]];
      q.nd.forEach(function (n, i) {
        var w = wins[i], act = ts >= w[0] && ts < w[1], dn = ts >= w[1];
        var bad = i === 3 && ts >= .64;
        cls(n, 'nd n' + i + (act ? ' on' : '') + (dn && !bad ? ' dn' : '') + (bad ? ' bad' : ''));
        tf(n, 0, -4 * pulse(t, w[0], w[0] + .06), 1);
      });
      var tests = Math.round(128 * seg(t, .3, .42) * rs);
      txt(q.ns[2], tests + '/128');
      q.pb.style.transform = 'scaleX(' + (tests / 128).toFixed(3) + ')';
      txt(q.ns[1], ts >= .27 ? '1 izoh · tuzatildi' : ts >= .16 ? '1 izoh' : 'tahlil…');
      txt(q.ns[3], ts >= .72 ? 'v1.4.1 · qaytarildi' : ts >= .46 ? 'v1.4.2' : 'kutilmoqda');
      [.08, .28, .42].forEach(function (a, i) {
        var k = seg(t, a, a + .04);
        q.pk[i].style.offsetDistance = (k * 100).toFixed(1) + '%'; op(q.pk[i], k > 0 && k < 1 ? 1 : 0);
      });
      /* AI review comment */
      var c1 = seg(t, .15, .19) * (1 - seg(t, .34, .38));
      tf(q.cm, 0, 8 * (1 - c1), .9 + .1 * c1, 0, c1);
      tf(q.cmo, 0, 0, back(seg(t, .26, .3)), 0, seg(t, .26, .28));
      /* rolling deploy + rollback */
      q.sv.forEach(function (s, i) {
        var up = .48 + i * .022, rb = .68 + (5 - i) * .012;
        var st = ts < up ? 'old' : ts < up + .02 ? 'upd' : ts < .64 ? 'new' : ts < rb ? 'bad' : ts < rb + .015 ? 'upd' : 'old';
        cls(s, 'sv ' + st);
        txt(q.se[i], st === 'new' || st === 'bad' ? 'v1.4.2' : 'v1.4.1');
        tf(s, 0, st === 'upd' ? -3 : 0, st === 'upd' ? 1.04 : 1);
      });
      /* metric chart: scroll the precomputed series (transform only) */
      var x = (t + DV_WIN) * DV_TW - DV_CW;
      q.sr.style.transform = 'translate3d(' + (-x).toFixed(1) + 'px,0,0)';
      var v = dvV(t);
      tf(q.now, 0, dvY(v), 1);
      txt(q.vv, v.toFixed(1) + '%');
      var alert = ts >= .64 && ts < .8;
      cls(q.ch, 'ch rs-card' + (alert ? ' bad' : ''));
      var ak = seg(t, .64, .66) * (1 - seg(t, .8, .83));
      tf(q.al, 0, 6 * (1 - ak), .9 + .1 * back(ak), 0, ak);
      /* status */
      var stx = ts < .46 ? 'Pipeline ishlamoqda' : ts < .64 ? 'Deploy: v1.4.2' : ts < .68 ? 'Ogohlantirish' : ts < .8 ? 'Qaytarilmoqda' : 'Barqaror · v1.4.1';
      txt(q.sts, stx); cls(q.stb, 'stb' + (ts >= .64 && ts < .8 ? ' bad' : ts >= .8 || ts < .46 ? ' ok' : ''));
      /* log: last three */
      var nf = 1;
      for (var k = 1; k < DV_L.length; k++) nf += seg(t, DV_L[k][0], DV_L[k][0] + .03) * rs;
      q.li.forEach(function (li, k) {
        var p = k - nf + 3;
        var o = p > 2 ? Math.max(0, 3 - p) : p < 0 ? Math.max(0, 1 + 4 * p) : 1;
        tf(li, 0, 32 + p * 16, 1, 0, o);
        cls(li, 'li' + (p > 1.5 && k ? (k === 5 ? ' nw bad' : ' nw') : ''));
      });
    }
  };

  /* =============================== VISION =============================== */
  var VI_N = 7, VI_D = 3, VI_SP = 100, VI_L = 700, VI_OFF = 430;
  function viX(i, t) { return ((i * VI_SP + VI_L * t + VI_OFF) % VI_L + VI_L) % VI_L - 120; }
  var VI_C = ['#0B0B0C', '#9a9aa0', '#E10014', '#0B0B0C', '#6a6a70', '#9a9aa0', '#E10014'];
  S.vision = {
    label: "Kompyuter ko'rish: kamera konveyerdagi mahsulotni taniydi, nuqsonlisini ajratib oladi",
    dur: 10000, still: .52,
    html: function () {
      var h = '<div class="rs-glow" style="left:0"></div><div class="vp"><i class="bg"></i><i class="belt"><u></u></i><i class="belt2"></i>';
      for (var i = 0; i < VI_N; i++) {
        h += '<div class="it' + (i === VI_D ? ' df' : '') + '"><i class="cap" style="background:' + VI_C[i] + '"></i><i class="nk"></i><i class="bd"><u style="background:' + VI_C[i] + '"></u></i>' + (i === VI_D ? '<svg class="ck" width="30" height="40" viewBox="0 0 30 40"><path d="M14 0 L10 9 L17 15 L9 24 L15 30 L11 40 M17 15 L25 19 M9 24 L2 27" fill="none" stroke="#1b1b1f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>' : '') +
          '<div class="bb"><span>' + (i === VI_D ? 'Nuqson' : 'Yaroqli') + '</span></div></div>';
      }
      h += '<div class="arm"><i class="rod"></i><i class="hd2"></i></div><div class="bin"><span>Brak</span></div>' +
        '<i class="scan"></i><i class="cn c1"></i><i class="cn c2"></i><i class="cn c3"></i><i class="cn c4"></i>' +
        '<div class="hud"><i class="rec"></i>KAMERA 2 · JONLI</div><div class="hud2">demo</div><div class="flag">Nuqson aniqlandi</div></div>';
      h += '<div class="ln rs-card"><small>Liniya</small><b class="sp">Daqiqada 70 dona</b><span class="ok">Ishlamoqda</span><div class="tk">';
      for (var k = 0; k < 14; k++) h += '<i style="left:' + (k * 11) + 'px"></i>';
      h += '</div></div>';
      h += '<div class="qs rs-card"><div class="hd">Sifat nazorati<span class="rs-demo">demo</span></div>' +
        '<div class="kp k1"><small>Tekshirildi</small><b>1 280</b></div><div class="kp k2"><small>Nuqson</small><b>2</b></div>' +
        '<small class="lt">So\'nggi aniqlashlar</small>';
      for (var j = 0; j < 3; j++) h += '<div class="dt" style="top:' + (126 + j * 42) + 'px"><i class="th"><u></u></i><b></b><small></small></div>';
      h += '<div class="ev0"><i class="tg"></i><b>Avto-ajratish</b><small>Nuqsonli mahsulot liniyadan o\'zi chiqariladi</small></div><div class="ev"><i>' + CHECK + '</i><b>Ajratildi</b><small>#1287 · brak qutisiga</small></div></div>';
      return h;
    },
    init: function (r) {
      return { it: $$(r, '.vp .it'), bb: $$(r, '.vp .it .bb'), belt: $(r, '.vp .belt u'), arm: $(r, '.vp .arm'), scan: $(r, '.vp .scan'), rec: $(r, '.vp .rec'), flag: $(r, '.vp .flag'),
        vp: $(r, '.vp'), k1: $(r, '.qs .k1 b'), k2: $(r, '.qs .k2 b'), kp2: $(r, '.qs .k2'), dt: $$(r, '.qs .dt'), ev: $(r, '.qs .ev'), ev0: $(r, '.qs .ev0'), tk: $$(r, '.ln .tk i'), bin: $(r, '.vp .bin') };
    },
    frame: function (q, t) {
      /* belt texture: 700px per loop, stripe period 35px -> seamless */
      q.belt.style.transform = 'translate3d(' + ((VI_L * t) % 35 - 35).toFixed(1) + 'px,0,0)';
      var push = seg(t, .49, .57);
      q.it.forEach(function (it, i) {
        var x = viX(i, t), y = 0, r = 0, o = 1;
        if (i === VI_D) {
          if (t >= .49 && t < .955) { var pe = eio(push); y = 92 * pe; r = 24 * pe; o = 1 - seg(t, .55, .6); x = viX(i, Math.min(t, .49)); }
        }
        tf(it, x, y, 1, r, o);
        /* bounding box shows inside the camera zone */
        var inZone = cl(Math.min((x - 6) / 30, (330 - x) / 30));
        var b = q.bb[i];
        op(b, i === VI_D && t >= .49 ? 1 - seg(t, .5, .54) : inZone);
        if (i === VI_D) cls(b, 'bb' + (x >= 110 || t >= .49 ? ' bad' : ' chk'));
      });
      /* pusher arm */
      var ad = eio(seg(t, .465, .5)) * (1 - eio(seg(t, .54, .6)));
      q.arm.style.transform = 'translate3d(0,' + (-70 + 70 * ad).toFixed(1) + 'px,0)';
      tf(q.bin, 0, 0, 1 + .06 * pulse(t, .55, .62));
      /* hud */
      var sy = (t * 6 % 1);
      tf(q.scan, 0, 300 * sy, 1, 0, .7 * Math.sin(sy * Math.PI));
      op(q.rec, Math.sin(t * Math.PI * 20) > 0 ? 1 : .2);
      var fk = seg(t, .3, .33) * (1 - seg(t, .56, .6));
      tf(q.flag, 0, -6 * (1 - fk), 1, 0, fk);
      cls(q.vp, 'vp' + (t >= .3 && t < .58 ? ' alert' : ''));
      /* stats */
      txt(q.k1, fmt(1280 + Math.floor(t * 10)));
      var caught = t >= .3;
      txt(q.k2, caught ? '3' : '2'); tf(q.kp2, 0, 0, 1 + .06 * pulse(t, .3, .36));
      cls(q.kp2, 'kp k2' + (caught && t < .62 ? ' bad' : ''));
      /* recent detections: newest first */
      var rows = caught ? [['Nuqson', '#1287 · yorilgan', 1], ['Yaroqli', '#1286', 0], ['Yaroqli', '#1285', 0]] : [['Yaroqli', '#1286', 0], ['Yaroqli', '#1285', 0], ['Yaroqli', '#1284', 0]];
      q.dt.forEach(function (d, j) {
        var rw = rows[j]; txt(d.children[1], rw[0]); txt(d.children[2], rw[1]);
        cls(d, 'dt' + (rw[2] ? ' bad' : ''));
        tf(d, caught ? 8 * (1 - seg(t, .3 + j * .01, .34 + j * .01)) : 0, 0, 1, 0, caught ? seg(t, .3 + j * .01, .34 + j * .01) : 1);
      });
      var ek = seg(t, .57, .61) * (1 - seg(t, .9, .94));
      tf(q.ev, 0, 8 * (1 - ek), 1, 0, ek); op(q.ev0, 1 - ek);
      /* line ticks: recent items, one red */
      q.tk.forEach(function (k, i) { cls(k, i === 13 && caught && t < .95 ? 'bad' : i === 13 ? 'nw' : ''); });
    }
  };

  /* =============================== ML =============================== */
  var ML_N = 34, ML_T = 220;
  function mlF(x) { return 172 - x * .26 - 26 * Math.sin(x / 24); }
  var ML_G0 = mlF(ML_T);
  function mlG(x) { return ML_G0 - (x - ML_T) * .5; }
  function mlB(x) { return (x - ML_T) * .3 + 4; }
  var ML_P = (function () {
    var s = 7, rnd = function () { s = (s * 16807) % 2147483647; return s / 2147483647; }, a = [];
    for (var i = 0; i < ML_N; i++) { var x = 6 + i * (ML_T - 10) / (ML_N - 1); a.push([x, mlF(x) + (rnd() - .5) * 22, 10 + rnd() * 320, 20 + rnd() * 200]); }
    return a;
  })();
  function mlPath(a, b, fn, st) { var d = ''; for (var x = a; x <= b + .01; x += st) d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + fn(x).toFixed(1); return d; }
  var ML_FT = [['Mavsum', .82], ['Narx', .64], ['Bayramlar', .48], ['Ob-havo', .3]];
  S.ml = {
    label: "Bashorat: AI ma'lumotdan o'rganadi, bashorat qiladi va xavfni oldindan belgilaydi",
    dur: 10000, still: .88,
    html: function () {
      var bandD = 'M' + ML_T + ' ' + ML_G0.toFixed(1);
      for (var x = ML_T; x <= 330; x += 5) bandD += 'L' + x + ' ' + (mlG(x) - mlB(x)).toFixed(1);
      for (x = 330; x >= ML_T; x -= 5) bandD += 'L' + x + ' ' + (mlG(x) + mlB(x)).toFixed(1);
      bandD += 'Z';
      var h = '<div class="rs-glow" style="left:0"></div><div class="cp rs-card"><div class="hd">Talab bashorati<span class="rs-demo">demo</span></div>' +
        '<svg class="pl" width="340" height="240" viewBox="0 0 340 240">' +
        '<g class="gr"><path d="M0 60H340M0 120H340M0 180H340"/></g>' +
        '<path class="cap" d="M0 60H340"/><text class="capt" x="4" y="54">Ombor sig\'imi</text>' +
        '<path class="td" d="M' + ML_T + ' 0V240"/><text class="tdt" x="' + (ML_T + 5) + '" y="234">Bugun</text>' +
        '<g class="fc"><path class="bnd" d="' + bandD + '"/><path class="med" d="' + mlPath(ML_T, 330, mlG, 5) + '"/></g>' +
        '<path class="fit" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" d="' + mlPath(0, ML_T, mlF, 4) + '"/>' +
        '</svg>';
      ML_P.forEach(function () { h += '<i class="pt"></i>'; });
      h += '<div class="flag" style="left:' + (14 + 300) + 'px;top:' + (40 + mlG(300) - mlB(300)).toFixed(1) + 'px"><i class="rg"></i><i class="dt"></i><span>Xavf · 3-hafta</span></div><small class="ax">Haftalar →</small></div>';
      h += '<div class="stp rs-card">';
      ['Ma\'lumot', 'O\'rganish', "Прогноз", 'Xavf'].forEach(function (s, i) { h += '<div class="sp" style="left:' + (14 + i * 88) + 'px"><i></i><b>' + s + '</b></div>'; });
      h += '<i class="tr"><u></u></i></div>';
      h += '<div class="md rs-card"><div class="hd">O\'rganish</div><small class="ep">Tayyorlik 0%</small><svg class="ls" width="122" height="44" viewBox="0 0 122 44"><path pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" d="M0 4 C14 8 18 26 34 30 S70 38 122 40"/></svg>' +
        '<div class="mt"><small>Aniqlik (demo)</small><b>75.9%</b></div><small class="fl">Omillar ta\'siri</small>';
      ML_FT.forEach(function (f, i) { h += '<div class="ft" style="top:' + (176 + i * 26) + 'px"><span>' + f[0] + '</span><i><u style="width:' + Math.round(f[1] * 100) + '%"></u></i></div>'; });
      h += "<div class=\"s0\"><small>Ma'lumot manbalari</small><span class=\"rs-f\">Продажи</span><span class=\"rs-f\">Склад</span><span class=\"rs-f\">Kalendar</span><span class=\"rs-f\">Narxlar</span></div><div class=\"rk\"><b>Zaxira yetmasligi xavfi</b><small>3-haftada talab sig'imdan oshadi. Buyurtmani oldindan oshiring.</small></div></div>";
      return h;
    },
    init: function (r) {
      return { pt: $$(r, '.cp .pt'), fit: $(r, '.cp .fit'), fc: $(r, '.cp .fc'), flag: $(r, '.cp .flag'), frg: $(r, '.cp .flag .rg'), cap: $(r, '.cp .cap'),
        sp: $$(r, '.stp .sp'), tr: $(r, '.stp .tr u'), ep: $(r, '.md .ep'), ls: $(r, '.md .ls path'), mt: $(r, '.md .mt b'), ft: $$(r, '.md .ft u'), rk: $(r, '.md .rk'), s0: $(r, '.md .s0'), md: $(r, '.md'), cp: $(r, '.cp') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .94, .995);
      /* points: scattered -> organised along the series */
      q.pt.forEach(function (p, i) {
        var d = ML_P[i], k = eio(seg(t, .03 + i * .004, .17 + i * .004)) * rs;
        var x = lerp(d[2], d[0], k), y = lerp(d[3], d[1], k) + Math.sin(t * Math.PI * 4 + i) * 3 * (1 - k);
        tf(p, x, y, 1, 0, .55 + .45 * k);
      });
      var fit = eio(seg(t, .24, .42)) * rs; q.fit.style.strokeDashoffset = (100 - 100 * fit).toFixed(1); op(q.fit, fit > 0 ? 1 : 0);
      var fk = eo(seg(t, .46, .62)) * rs;
      q.fc.style.transform = 'scaleX(' + fk.toFixed(3) + ')';
      /* risk flag */
      var rk = seg(t, .64, .68) * rs;
      tf(q.flag, 0, 6 * (1 - rk), .8 + .2 * back(rk), 0, rk);
      var rr = (t * 3) % 1; tf(q.frg, 0, 0, .6 + 1.4 * rr, 0, rk * (1 - rr));
      cls(q.cap, rk > .5 ? 'cap on' : 'cap');
      cls(q.cp, 'cp rs-card' + (t > .64 && t < .94 ? ' risk' : ''));
      /* model panel */
      var tk = seg(t, .2, .44) * rs;
      txt(q.ep, 'Tayyorlik ' + Math.round(100 * tk) + '%');
      q.ls.style.strokeDashoffset = (100 - 100 * tk).toFixed(1); op(q.ls, tk > 0 ? 1 : 0);
      txt(q.mt, (75.9 + 17.8 * eo(tk)).toFixed(1) + '%');
      q.ft.forEach(function (f, i) { f.style.transform = 'scaleX(' + eo(seg(t, .44 + i * .03, .56 + i * .03) * rs).toFixed(3) + ')'; });
      var rc = seg(t, .68, .72) * rs;
      tf(q.rk, 0, 8 * (1 - rc), 1, 0, rc); op(q.s0, 1 - rc);
      /* stepper */
      var ph = t < .2 ? 0 : t < .44 ? 1 : t < .64 ? 2 : 3;
      if (rs < .5) ph = 0;
      q.sp.forEach(function (s, i) { cls(s, 'sp' + (i < ph ? ' dn' : i === ph ? ' on' : '') + (i === 3 && ph === 3 ? ' bad' : '')); });
      var pr = (ph + [seg(t, .0, .2), seg(t, .2, .44), seg(t, .44, .64), 0][ph]) / 3;
      q.tr.style.transform = 'scaleX(' + Math.min(1, pr * rs).toFixed(3) + ')';
    }
  };

  /* =============================== STREAM =============================== */
  var ST_R = [['Yuqori', 'Televizor'], ['Yaxshi', 'Noutbuk'], ['O\'rta', "Телефон"], ['Tejamkor', 'Sekin aloqa']];
  var ST_P = ['M166 191 C182 191 180 86 196 86', 'M166 217 C180 217 182 236 196 236', 'M166 191 C186 191 186 166 212 166 L430 166', 'M166 243 C186 243 186 170 212 170 L430 170', 'M91 132 L91 146'];
  function stVid(cls2) { return '<div class="vd ' + (cls2 || '') + '"><i class="sk"></i><i class="sn"></i><i class="m1"></i><i class="m2"></i><i class="px"></i></div>'; }
  S.stream = {
    label: "Video va streaming: jonli efir sifat darajalariga bo'linib, televizor, noutbuk va telefonda uzilishsiz ko'rsatiladi",
    dur: 10000, still: .5,
    html: function () {
      var h = '<div class="rs-glow" style="left:120px"></div><svg class="ln" width="560" height="420" style="left:0;top:0">';
      ST_P.forEach(function (p, i) { h += '<path class="pa p' + i + '" d="' + p + '"/>'; });
      h += '</svg>';
      ST_P.forEach(function (p, i) { for (var k = 0; k < 3; k++) h += '<i class="pk k' + i + '"></i>'; });
      h += '<div class="src rs-card"><span class="lv"><i></i>JONLI</span><code class="tc">00:41:00</code>' + stVid() + '<small>Kamera 1 · jonli efir</small></div>';
      h += '<div class="tr rs-card"><div class="hd">Sifat darajalari<span class="rs-demo">demo</span></div>';
      ST_R.forEach(function (r, i) { h += '<div class="rg" style="top:' + (34 + i * 26) + 'px"><b>' + r[0] + '</b><small>' + r[1] + '</small><i class="bar"><u></u></i></div>'; });
      h += '</div>';
      h += '<div class="tv"><div class="sc">' + stVid() + '<span class="q">Yuqori</span></div><i class="stand"></i><small class="dl">Televizor</small></div>';
      h += '<div class="lp"><div class="sc">' + stVid() + '<span class="q">Yaxshi</span></div><i class="base"></i><small class="dl">Noutbuk</small></div>';
      h += '<div class="ph"><div class="sc">' + stVid('pv') + '<span class="q">Yuqori</span><b class="tt">Efir · demo</b><i class="pr"><u></u></i>' +
        "<small class=\"nl\">Internet</small><code class=\"nv\">kuchli</code><i class=\"sl\"><u></u></i><i class=\"kn\"></i></div><small class=\"dl\">Телефон</small></div>";
      h += '<div class="toast">Sifat moslashdi</div>';
      h += '<div class="lib rs-card"><div class="hd">Kutubxona<span class="rs-demo">demo</span></div>';
      ['Efir #12 · 58:20', 'Efir #13 · 1:04:12', 'Efir #14 · 47:05'].forEach(function (n, i) { h += '<div class="th" style="left:' + (14 + i * 126) + 'px"><i class="im"></i><b>' + n + '</b></div>'; });
      h += '<i class="slot"></i><div class="th nw"><i class="im"></i><b>Efir #15 · 42:10</b><span>Yangi</span></div></div>';
      h += '<div class="hand">' + HAND + '</div>';
      return h;
    },
    init: function (r) {
      $$(r, '.pk').forEach(function (p) { var i = +p.className.match(/k(\d)/)[1]; p.style.offsetPath = "path('" + ST_P[i] + "')"; });
      return { pk: $$(r, '.pk'), m1: $$(r, '.vd .m1'), sn: $$(r, '.vd .sn'), tc: $(r, '.src .tc'), lv: $(r, '.src .lv i'), rg: $$(r, '.tr .rg'), bars: $$(r, '.tr .rg u'),
        pq: $(r, '.ph .q'), px: $(r, '.ph .px'), nv: $(r, '.ph .nv'), sl: $(r, '.ph .sl u'), kn: $(r, '.ph .kn'), pr: $$(r, '.sc .pr u'), toast: $(r, '.toast'), hand: $(r, '.hand'),
        p2: $(r, '.ln .p2'), p3: $(r, '.ln .p3'), nw: $(r, '.lib .nw'), slot: $(r, '.lib .slot'), ph: $(r, '.ph') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .95, .995), ts = rs < .5 ? 0 : t;
      var low = seg(t, .44, .47) * rs; /* phone switched to 480p */
      /* video content: same motion on every screen (seamless loop) */
      var a = t * Math.PI * 2;
      q.m1.forEach(function (m) { tf(m, 10 * Math.sin(a * 2), 0, 1); });
      q.sn.forEach(function (s) { tf(s, 6 * Math.cos(a), 3 * Math.sin(a * 2), 1 + .08 * Math.sin(a * 3)); });
      var sec = Math.floor(t * 60);
      txt(q.tc, '00:41:' + (sec < 10 ? '0' : '') + sec);
      op(q.lv, Math.sin(t * Math.PI * 20) > 0 ? 1 : .3);
      /* packets: 5 loops per scene loop on each path */
      var pi = 0;
      q.pk.forEach(function (p) {
        var i = +p.className.match(/k(\d)/)[1], k = pi % 3; pi++;
        var d = ((t * 5 + k / 3) % 1);
        p.style.offsetDistance = (d * 100).toFixed(1) + '%';
        var vis = Math.min(1, d * 8, (1 - d) * 8);
        if (i === 2) vis *= 1 - low; if (i === 3) vis *= low;
        op(p, vis);
      });
      op(q.p2, .25 + .75 * (1 - low)); op(q.p3, .25 + .75 * low);
      /* rung activity bars */
      q.bars.forEach(function (b, i) { b.style.transform = 'scaleX(' + (.35 + .55 * Math.abs(Math.sin(a * 3 + i * 1.3)) * (i === 3 ? .5 : 1)).toFixed(3) + ')'; });
      q.rg.forEach(function (g, i) { cls(g, 'rg' + ((i === 0 && low < .5) || i === 1 || (i === 2 && low >= .5) ? ' on' : '')); });
      /* phone: viewer lowers bandwidth */
      var dr = eio(seg(t, .28, .42)) * rs;
      q.kn.style.transform = 'translate3d(' + (-60 * dr).toFixed(1) + 'px,0,0)';
      q.sl.style.transform = 'scaleX(' + (1 - .75 * dr).toFixed(3) + ')';
      txt(q.nv, dr < .33 ? 'kuchli' : dr < .66 ? 'o\'rtacha' : 'zaif');
      txt(q.pq, low >= .5 ? 'O\'rta' : 'Yuqori');
      cls(q.pq, 'q' + (t > .44 && t < .6 ? ' sw' : ''));
      op(q.px, .55 * low);
      var tk = seg(t, .46, .5) * (1 - seg(t, .66, .7));
      tf(q.toast, 0, 6 * (1 - tk), 1, 0, tk);
      /* progress bars keep moving: no stall */
      q.pr.forEach(function (p) { p.style.transform = 'scaleX(' + (.3 + .6 * t).toFixed(3) + ')'; });
      var hp = track([[.2, 560, 330, 0], [.27, 510, 208, 1], [.42, 450, 208, 1], [.48, 520, 330, 0]], t);
      tf(q.hand, hp[1], hp[2], 1 - .1 * Math.min(1, seg(t, .27, .29) * (1 - seg(t, .42, .44))), -8, hp[3]);
      /* recording lands in the library */
      var fk = seg(t, .7, .8), fe = eio(fk);
      var land = fk * rs;
      tf(q.nw, lerp(-74, 0, fe), lerp(-262, 0, fe) - 40 * Math.sin(fe * Math.PI), lerp(1.6, 1, fe), 0, fk > 0 ? Math.min(1, fk * 6) * rs : 0);
      op(q.slot, 1 - land);
    }
  };

  /* ==== PACK2 END ==== */


  /* ==== PACK3 BEGIN ==== */
  /* ============================ PACK 3 helpers ============================ */
  /* polyline with cumulative lengths: at(P, f) -> [x, y] at fraction f of its length */
  function pline(pts) {
    var L = [0];
    for (var i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { p: pts, L: L, len: L[L.length - 1], d: 'M' + pts.map(function (q) { return q[0] + ' ' + q[1]; }).join(' L') };
  }
  function at(P, f) {
    var s = cl(f) * P.len, i = 1;
    while (i < P.L.length - 1 && P.L[i] < s) i++;
    var a = P.p[i - 1], b = P.p[i], k = (s - P.L[i - 1]) / Math.max(1e-6, P.L[i] - P.L[i - 1]);
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  }
  function clock(h, m) { m = Math.floor(m); h += Math.floor(m / 60); m = m % 60; return h + ':' + (m < 10 ? '0' : '') + m; }
  var TRUCK = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M1.5 4h8v7h-8zM9.5 6.5h3l2 2.5v2h-5"/><circle cx="4.5" cy="12.5" r="1.2"/><circle cx="12" cy="12.5" r="1.2"/></svg>';

  /* =============================== LOGISTIKA =============================== */
  var LG_R = [
    pline([[56, 340], [56, 262], [170, 262], [170, 132], [296, 132]]),
    pline([[56, 340], [204, 340], [204, 210], [300, 210], [300, 300]]),
    pline([[56, 340], [56, 182], [112, 182], [112, 82], [244, 82]])
  ];
  /* [name, destination, colour class, start, arrive, minutes at start] */
  var LG_T = [['T-12', 'Chilonzor', 'c0', .06, .64, 26], ['T-14', 'Yunusobod', 'c1', .12, .82, 31], ['T-07', 'Sergeli', 'c2', .02, .46, 19]];
  S.logistika = {
    label: "Logistika: dispetcher xaritasida yuk mashinalari marshrut bo'ylab harakatlanadi, yetib kelish vaqti va holati jonli yangilanadi",
    dur: 11000, still: .5,
    html: function () {
      var h = '<div class="rs-glow" style="left:40px"></div><div class="map rs-card"><svg class="mp" width="352" height="396">';
      h += '<path class="pk" d="M232 228 h60 v54 h-60z"/><path class="rv" d="M0 120 C70 110 90 40 150 30 S260 20 352 40"/>';
      [82, 132, 182, 210, 262, 340].forEach(function (y) { h += '<path class="rd" d="M0 ' + y + 'H352"/>'; });
      [56, 112, 170, 204, 244, 300].forEach(function (x) { h += '<path class="rd" d="M' + x + ' 40V396"/>'; });
      LG_R.forEach(function (P, i) { h += '<path class="rb c' + i + '" d="' + P.d + '"/><path class="rt c' + i + '" pathLength="1" d="' + P.d + '"/>'; });
      h += '</svg><div class="hd"><b>Dispetcher</b><span class="rs-demo">demo</span><code class="ck">14:00</code></div>';
      h += "<div class=\"dp\" style=\"left:40px;top:324px\"><i></i><small>Склад</small></div>";
      LG_T.forEach(function (T, i) { var e = LG_R[i].p[LG_R[i].p.length - 1]; h += '<div class="pin ' + T[2] + '" style="left:' + e[0] + 'px;top:' + e[1] + 'px"><i></i><small>' + T[1] + '</small></div>'; });
      LG_T.forEach(function (T) { h += '<div class="tk ' + T[2] + '">' + TRUCK + '<b>' + T[0].slice(2) + '</b></div>'; });
      h += '<div class="toast"><i></i><span></span></div></div>';
      h += '<div class="trips rs-card"><div class="th">Reyslar<span class="rs-demo">demo</span></div>';
      LG_T.forEach(function (T, i) {
        h += '<div class="row ' + T[2] + '" style="top:' + (40 + i * 76) + 'px"><i class="dt"></i><b>' + T[0] + '</b><small>' + T[1] + '</small>' +
          '<em class="st">Yo\'lda</em><strong class="eta">' + T[5] + ' daq</strong><i class="bar"><u></u></i></div>';
      });
      h += '</div><div class="day rs-card"><small>Bugun yetkazildi</small><b class="n">36</b><span class="u">reys · demo</span><i class="up">+1</i></div>';
      return h;
    },
    init: function (r) {
      return { tk: $$(r, '.tk'), rt: $$(r, '.rt'), rows: $$(r, '.trips .row'), st: $$(r, '.trips .st'), eta: $$(r, '.trips .eta'), bar: $$(r, '.trips .bar u'),
        pins: $$(r, '.pin'), ck: $(r, '.ck'), toast: $(r, '.toast'), tx: $(r, '.toast span'), n: $(r, '.day .n'), up: $(r, '.day .up') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), fin = Math.min(1, seg(t, 0, .03) + (t > .03 ? 1 : 0));
      txt(q.ck, clock(14, t * 52));
      var done = 0;
      LG_T.forEach(function (T, i) {
        var p = eio(seg(t, T[3], T[4])), pt = at(LG_R[i], p);
        tf(q.tk[i], pt[0] - 22, pt[1] - 12, 1, 0, rs * fin);
        q.rt[i].style.strokeDashoffset = (1 - p).toFixed(4);
        op(q.rt[i], rs);
        var arrived = t >= T[4];
        if (arrived) done++;
        var loading = t < T[3];
        txt(q.st[i], loading ? "Загрузка" : arrived ? 'Yetib keldi' : 'Yo\'lda');
        cls(q.rows[i], 'row ' + T[2] + (arrived ? ' ok' : loading ? ' wait' : ''));
        txt(q.eta[i], arrived ? clock(14, T[4] * 52) : Math.max(1, Math.round(T[5] * (1 - p))) + ' daq');
        q.bar[i].style.transform = 'scaleX(' + Math.max(.02, p).toFixed(3) + ')';
        cls(q.pins[i], 'pin ' + T[2] + (arrived ? ' on' : ''));
      });
      txt(q.n, String(36 + done));
      var bump = Math.max(pulse(t, LG_T[2][4], LG_T[2][4] + .08), pulse(t, LG_T[0][4], LG_T[0][4] + .08), pulse(t, LG_T[1][4], LG_T[1][4] + .08));
      tf(q.up, 0, -8 * bump, 1, 0, bump);
      /* toast for each arrival */
      var w = null;
      LG_T.forEach(function (T) { if (t >= T[4] && t < T[4] + .1) w = T; });
      var tk = w ? Math.min(1, seg(t, w[4], w[4] + .02) * (1 - seg(t, w[4] + .08, w[4] + .1)) * 1) : 0;
      var lw = LG_T[2]; LG_T.forEach(function (T) { if (t >= T[4] && T[4] >= lw[4]) lw = T; });
      txt(q.tx, (w || lw)[0] + ' · ' + (w || lw)[1] + 'ga yetib keldi');
      tf(q.toast, 0, 10 * (1 - tk), 1, 0, tk);
    }
  };

  /* =============================== YETKAZISH =============================== */
  var YK_R = pline([[36, 168], [36, 124], [92, 124], [92, 74], [150, 74], [150, 50]]);
  var YK_S = [['Qabul qilindi', 0, .04], ['Tayyorlanmoqda', 3, .16], ['Yo\'lda', 12, .3], ['Yetkazildi', 24, .8]];
  S.yetkazish = {
    label: "Yetkazib berish: telefonda kuryer xaritada harakatlanadi, buyurtma bosqichlari va qolgan vaqt jonli ko'rinadi",
    dur: 10000, still: .55,
    html: function () {
      var h = '<div class="rs-glow" style="left:0"></div><div class="rs-floor" style="left:20px;width:240px;top:384px"></div>';
      h += '<div class="ph"><div class="scr"><div class="sb"><b>9:41</b><i class="isl"></i></div>';
      h += '<svg class="mp" width="184" height="214"><rect width="184" height="214" class="bg"/><path class="pk" d="M110 96h52v44h-52z"/>';
      [50, 74, 124, 168].forEach(function (y) { h += '<path class="rd" d="M0 ' + y + 'H184"/>'; });
      [36, 92, 150].forEach(function (x) { h += '<path class="rd" d="M' + x + ' 30V214"/>'; });
      h += '<path class="rb" d="' + YK_R.d + '"/><path class="rt" pathLength="1" d="' + YK_R.d + '"/></svg>';
      h += '<div class="shop"><i></i></div><div class="home"><i></i></div><div class="cur"><i></i></div>';
      h += '<div class="eta"><b>12</b><small>daq</small></div>';
      h += '<div class="sheet"><div class="cr"><span class="av">A</span><b>Aziz · kuryer</b><small>Skuter · demo</small><i class="call"><svg viewBox="0 0 16 16" width="14" height="14" fill="#fff"><path d="M4.2 1.5l2 3-1.3 1.6c.8 1.8 2.2 3.2 4 4l1.6-1.3 3 2-.9 2.4c-.3.6-.9.9-1.5.8C5.7 13.4 2.6 10.3 1.9 5c-.1-.6.2-1.2.8-1.5z"/></svg></i></div>' +
        '<div class="steps">' + YK_S.map(function (s, i) { return '<i class="d d' + i + '"></i>'; }).join('') + '<u class="ln"><s></s></u></div>' +
        '<b class="sn">Yo\'lda</b><small class="sx">Taxminan 13:26 da</small><span class="btn">Kuryerga yozish</span></div>';
      h += '</div></div>';
      h += '<div class="ord rs-card"><div class="hd"><b>Buyurtma #4821</b><span class="rs-demo">demo</span></div>' +
        '<div class="it"><i class="f1"></i><b>Lag\'mon × 2</b><small>64 000</small></div><div class="it" style="top:96px"><i class="f2"></i><b>Ko\'k choy</b><small>8 000</small></div>' +
        '<div class="sum"><small>Jami</small><b>72 000 so\'m</b></div><u class="vl"><s></s></u>';
      YK_S.forEach(function (s, i) { h += '<div class="stp" style="top:' + (196 + i * 44) + 'px"><i></i><b>' + s[0] + '</b><code>' + clock(13, 2 + s[1]) + '</code></div>'; });
      h += '</div><div class="toast"><b>Yetkazildi</b><span>★★★★★</span><small>Baholang · demo</small></div>';
      return h;
    },
    init: function (r) {
      return { cur: $(r, '.cur'), rt: $(r, '.rt'), eta: $(r, '.eta b'), d: $$(r, '.steps .d'), ln: $(r, '.steps .ln s'), sn: $(r, '.sn'), sx: $(r, '.sx'),
        stp: $$(r, '.ord .stp'), vl: $(r, '.ord .vl s'), toast: $(r, '.toast'), home: $(r, '.home') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .94, .99);
      var p = eio(seg(t, .3, .78)), pt = at(YK_R, p);
      tf(q.cur, pt[0] - 11, pt[1] - 11 + 30, 1, 0, (t < .3 ? .55 : 1) * rs + (1 - rs) * 0);
      q.rt.style.strokeDashoffset = (1 - p).toFixed(4);
      op(q.rt, rs);
      var stage = 0; YK_S.forEach(function (s, i) { if (t >= s[2]) stage = i; });
      if (rs < .5) stage = 0;
      txt(q.eta, String(Math.max(0, Math.round(12 * (1 - p)))));
      q.d.forEach(function (d, i) { cls(d, 'd d' + i + (i < stage || stage === 3 ? ' ok' : i === stage ? ' on' : '')); });
      q.ln.style.transform = 'scaleX(' + (stage / 3).toFixed(3) + ')';
      txt(q.sn, YK_S[stage][0]);
      txt(q.sx, stage === 3 ? 'Eshik oldida · ' + clock(13, 26) : 'Taxminan ' + clock(13, 26) + ' da');
      q.stp.forEach(function (s, i) { cls(s, 'stp' + (i < stage ? ' ok' : i === stage ? (stage === 3 ? ' ok' : ' on') : '')); txt($(s, 'b'), i === 1 && i < stage ? 'Tayyorlandi' : YK_S[i][0]); });
      q.vl.style.transform = 'scaleY(' + (stage / 3).toFixed(3) + ')';
      var tk = seg(t, .8, .84) * (1 - seg(t, .92, .95));
      tf(q.toast, 0, 14 * (1 - tk), .96 + .04 * tk, 0, tk);
      tf(q.home, 0, -4 * pulse(t, .76, .84), 1);
    }
  };

  /* =============================== HUJJAT =============================== */
  var HJ_X = [28, 158, 288, 418];
  /* station windows: doc arrives at station i at HJ_A[i] */
  var HJ_A = [.04, .2, .44, .72];
  var HJ_ST = ['Kelib tushdi', 'Kelishuvda', 'Imzolanmoqda', 'Arxivlandi'];
  S.hujjat = {
    label: "Hujjat aylanishi: shartnoma kelib tushadi, kelishuvdan o'tadi, elektron imzolanadi va arxivga tushadi",
    dur: 10000, still: .58,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="top rs-card"><span class="ic"></span><b>Shartnoma №24-117</b><small>Yetkazib berish · demo</small><em class="chip">Kelib tushdi</em></div>';
      h += '<u class="rail"><s></s></u>';
      [['Kelib tushdi', 'Pochta · 09:12'], ['Kelishuv', '2 ta tasdiq'], ['Imzo', 'Elektron imzo'], ['Arxiv', 'Jild A-2291']].forEach(function (s, i) {
        h += '<div class="stn s' + i + ' rs-card" style="left:' + HJ_X[i] + 'px"><i class="si"></i><b>' + s[0] + '</b><small>' + s[1] + '</small>' +
          (i === 1 ? '<span class="ap a0">Y</span><span class="ap a1">M</span>' : '') + (i === 3 ? '<code class="cnt">128</code>' : '') + '</div>';
      });
      h += '<div class="doc"><b>SHARTNOMA</b><code>№ 24-117</code><i class="l" style="top:44px"></i><i class="l s" style="top:54px"></i><i class="l" style="top:64px"></i><i class="l s" style="top:74px"></i>' +
        '<svg class="sg" width="70" height="26"><path pathLength="1" d="M4 18 C12 4 16 24 24 12 S34 6 38 16 S50 20 54 8 L66 14"/></svg><i class="ok"></i></div>';
      return h;
    },
    init: function (r) {
      return { doc: $(r, '.doc'), chip: $(r, '.chip'), rail: $(r, '.rail s'), stn: $$(r, '.stn'), ap: $$(r, '.ap'), sg: $(r, '.sg path'), ok: $(r, '.doc .ok'), cnt: $(r, '.cnt') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .92, .98);
      /* doc x: hops between stations */
      var x = HJ_X[0];
      for (var i = 1; i < 4; i++) x = lerp(x, HJ_X[i], eio(seg(t, HJ_A[i] - .08, HJ_A[i])));
      var drop = eio(seg(t, .76, .84));
      var inn = eio(seg(t, 0, HJ_A[0]));
      tf(q.doc, x + 10 + (1 - inn) * -40, 92 + drop * 92, 1 - drop * .45, (1 - inn) * -6, inn * (1 - drop * .9) * rs);
      var stage = 0; for (var k = 0; k < 4; k++) if (t >= HJ_A[k]) stage = k;
      if (rs < .5) stage = 0;
      txt(q.chip, HJ_ST[stage]);
      cls(q.chip, 'chip' + (stage === 3 ? ' ok' : ''));
      q.rail.style.transform = 'scaleX(' + (eio(seg(t, .12, .72)) * rs).toFixed(3) + ')';
      var arch = t > .82 && rs > .5;
      q.stn.forEach(function (s, i) { cls(s, 'stn s' + i + ' rs-card' + (i < stage || (i === 3 && arch) ? ' done' : i === stage ? ' on' : '')); });
      cls(q.ap[0], 'ap a0' + (t > .27 && rs > .5 ? ' ok' : ''));
      cls(q.ap[1], 'ap a1' + (t > .35 && rs > .5 ? ' ok' : ''));
      q.sg.style.strokeDashoffset = (1 - eio(seg(t, .47, .6)) * rs).toFixed(4);
      var okk = seg(t, .6, .63) * rs; tf(q.ok, 0, 0, .6 + .4 * okk, 0, okk);
      txt(q.cnt, String(arch ? 129 : 128));
    }
  };
  /* ==== PACK3 A END ==== */
  /* ==== PACK3 B BEGIN ==== */
  function typed(s, k) { return s.slice(0, Math.round(s.length * cl(k))); }
  var HANDDIV = '<div class="hand">' + HAND + '</div>';
  function pressHand(q, keys, presses, t) {
    var hp = track(keys, t), pr = 0;
    presses.forEach(function (p) { pr = Math.max(pr, pulse(t, p, p + .03)); });
    tf(q.hand, hp[1], hp[2], 1 - .14 * pr, -8, hp[3]);
  }

  /* ================================== HR ================================== */
  var HR_N = ['Dilnoza R.', 'Sardor T.', 'Aziza K.', 'Bekzod M.', 'Madina O.'];
  var HR_G = ['ddddd--', 'nn-n-d-', '-ddnn-d', 'd-nndd-', 'nd-ddnd'];
  S.hr = {
    label: "HR platforma: xodim kabinetidan ta'til so'raydi, rahbar tasdiqlaydi, smena jadvali o'zi qayta taqsimlanadi",
    dur: 10000, still: .72,
    html: function () {
      var h = '<div class="rs-glow"></div>';
      h += '<div class="cab rs-card"><span class="av">D</span><b class="nm">Dilnoza R.</b><small class="ps">Dizayner · demo</small>' +
        '<small class="l1">Ta\'til qoldig\'i</small><div class="bvw"><code class="bv">14</code> <em>kun</em></div>' +
        '<small class="l2">Bu oy smena</small><code class="mv">21</code>' +
        '<div class="btn">Ta\'til so\'rash</div>' +
        '<div class="frm"><b>Ta\'til arizasi</b><em class="rst">Qoralama</em>' +
        '<small style="top:40px">Sana</small><code style="top:38px">12–16 may</code>' +
        '<small style="top:66px">Kunlar</small><code style="top:64px">5 kun</code>' +
        '<small style="top:92px">O\'rinbosar</small><code style="top:90px">Sardor T.</code>' +
        '<small style="top:118px">Turi</small><code style="top:116px">Yillik</code>' +
        "<div class=\"sb\">Отправить</div></div></div>";
      h += '<div class="sh rs-card"><b class="tt">Smena jadvali</b><span class="rs-demo">demo</span>';
      ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'].forEach(function (d, i) { h += '<small class="dy" style="left:' + (96 + i * 32) + 'px">' + d + '</small>'; });
      HR_N.forEach(function (n, r) {
        var y = 62 + r * 32;
        h += '<small class="en" style="top:' + (y + 6) + 'px">' + n + '</small>';
        for (var i = 0; i < 7; i++) h += '<i class="c ' + (HR_G[r][i] === '-' ? 'o' : HR_G[r][i]) + '" style="left:' + (96 + i * 32) + 'px;top:' + y + 'px"></i>';
      });
      for (var i = 0; i < 5; i++) h += '<i class="c v" style="left:' + (96 + i * 32) + 'px;top:62px">T</i>';
      [2, 4].forEach(function (i) { h += '<i class="c d cv" style="left:' + (96 + i * 32) + 'px;top:94px"></i>'; });
      h += '<div class="lg"><i class="d"></i>Kunduzgi<i class="n"></i>Kechki<i class="v"></i>Ta\'til</div>';
      h += '<div class="toast"><i></i><span>Jadval yangilandi · 2 smena almashdi</span></div></div>';
      h += '<div class="ap rs-card"><b class="tt">Kelgan arizalar</b><small class="mt">Rahbar · demo</small><small class="emp">Yangi ariza yo\'q</small>' +
        '<div class="it"><span class="av">D</span><b>Dilnoza R. · ta\'til</b><small>12–16 may · 5 kun</small>' +
        '<div class="no">Rad etish</div><div class="yes">Tasdiqlash</div><em class="dn">' + CHECK + ' Tasdiqlandi</em></div></div>';
      return h + HANDDIV;
    },
    init: function (r) {
      return { btn: $(r, '.btn'), frm: $(r, '.frm'), sb: $(r, '.sb'), rst: $(r, '.rst'), bv: $(r, '.bv'), emp: $(r, '.emp'), it: $(r, '.it'),
        no: $(r, '.no'), yes: $(r, '.yes'), dn: $(r, '.dn'), v: $$(r, '.c.v'), cv: $$(r, '.cv'), toast: $(r, '.sh .toast'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      cls(q.btn, 'btn' + (pulse(t, .11, .14) > .2 ? ' pr' : ''));
      var fi = eo(seg(t, .14, .2)) * rs; tf(q.frm, 0, 14 * (1 - fi), 1, 0, fi);
      var sent = t > .28 && live;
      cls(q.sb, 'sb' + (pulse(t, .25, .28) > .2 ? ' pr' : '') + (sent ? ' sent' : '')); txt(q.sb, sent ? 'Yuborildi' : "Отправить");
      var st = !live || t < .27 ? 0 : t < .48 ? 1 : 2;
      txt(q.rst, ['Qoralama', 'Yuborildi', 'Tasdiqlandi'][st]); cls(q.rst, 'rst s' + st);
      var ii = eo(seg(t, .29, .34)) * rs; tf(q.it, 0, 10 * (1 - ii), 1, 0, ii); op(q.emp, 1 - ii);
      var dn = seg(t, .495, .515), bo = 1 - seg(t, .48, .495);
      op(q.no, bo); op(q.yes, bo); cls(q.yes, 'yes' + (pulse(t, .45, .48) > .2 ? ' pr' : ''));
      tf(q.dn, 0, 4 * (1 - dn), 1, 0, dn);
      txt(q.bv, String(live ? Math.round(lerp(14, 9, eio(seg(t, .5, .58)))) : 14));
      q.v.forEach(function (c, i) { var k = seg(t, .54 + i * .025, .58 + i * .025) * rs; tf(c, 0, 0, .4 + .6 * back(k), 0, Math.min(1, k * 3)); });
      q.cv.forEach(function (c, i) { var k = seg(t, .68 + i * .03, .72 + i * .03) * rs; tf(c, 0, 0, .4 + .6 * back(k), 0, Math.min(1, k * 3)); });
      var to = seg(t, .75, .78) * (1 - seg(t, .88, .91)); tf(q.toast, 0, 8 * (1 - to), 1, 0, to);
      pressHand(q, [[.06, 150, 260, 0], [.1, 99, 161, 1], [.15, 99, 161, 1], [.22, 99, 363, 1], [.29, 99, 363, 1], [.42, 447, 379, 1], [.49, 447, 379, 1], [.54, 520, 430, 0]], [.11, .25, .45], t);
    }
  };

  /* ================================ DAVLAT ================================ */
  var DV_P = [
    [[10, 10], [120, 6], [130, 60], [70, 75], [15, 60]],
    [[120, 6], [250, 14], [245, 70], [130, 60]],
    [[15, 60], [70, 75], [75, 140], [20, 150]],
    [[70, 75], [130, 60], [175, 95], [150, 145], [75, 140]],
    [[130, 60], [245, 70], [250, 130], [175, 95]],
    [[20, 150], [75, 140], [150, 145], [140, 184], [30, 182]],
    [[150, 145], [175, 95], [250, 130], [240, 184], [140, 184]]
  ];
  /* [base count, level, label x, label y, tick time] */
  var DV_R = [[42, 1, 66, 36], [57, 2, 188, 38, .15], [23, 0, 44, 106], [88, 3, 118, 104, .31], [61, 2, 210, 96, .52], [35, 1, 84, 162], [49, 1, 196, 152, .74]];
  var DV_S = [['Qabul qilindi', .3, 'Qabul qilindi'], ['Ko\'rib chiqilmoqda', .42, 'Ko\'rib chiqildi'], ['Tasdiqlanmoqda', .66, 'Tasdiqlandi'], ['Tayyor · yuklab olish', .8, 'Tayyor · yuklab olish']];
  S.davlat = {
    label: "Davlat xizmatlari: fuqaro onlayn ariza beradi, holati bosqichma-bosqich ko'rinadi, hududlar paneli jonli yangilanadi",
    dur: 10500, still: .7,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="ap rs-card"><span class="ic"></span><b class="tt">Davlat xizmatlari</b><small class="st">Fuqaro kabineti · demo</small>' +
        '<b class="sv">Ma\'lumotnoma olish</b><small class="sm">Muddati: 3 ish kuni · demo</small>' +
        '<small class="fl" style="top:118px">F.I.Sh.</small><div class="in" style="top:134px"><span class="f0"></span></div>' +
        '<small class="fl" style="top:172px">Hudud</small><div class="in" style="top:188px"><span class="f1"></span></div>' +
        '<div class="btn">Ariza yuborish</div><code class="no">№ A-30418</code><u class="ln"><s></s></u>';
      DV_S.forEach(function (s, i) { h += '<div class="sp" style="top:' + (286 + i * 27) + 'px"><i>' + CHECK + '</i><span>' + s[0] + '</span></div>'; });
      h += '</div><div class="rg rs-card"><b class="tt">Hududlar bo\'yicha arizalar</b><span class="rs-demo">demo</span><svg class="mp" width="260" height="190">';
      DV_P.forEach(function (P, i) { h += '<path class="p l' + DV_R[i][1] + '" d="M' + P.map(function (p) { return p.join(' '); }).join(' L') + 'Z"/>'; });
      h += '<path class="sel" d="M' + DV_P[3].map(function (p) { return p.join(' '); }).join(' L') + 'Z"/></svg>';
      DV_R.forEach(function (R, i) { h += '<i class="ping" style="left:' + (14 + R[2]) + 'px;top:' + (44 + R[3]) + 'px"></i><code class="cn" style="left:' + (14 + R[2] - 18) + 'px;top:' + (44 + R[3] - 9) + 'px">' + R[0] + '</code>'; });
      h += '<div class="tip"><b>Markaziy tuman</b><small>yangi ariza</small></div>' +
        '<div class="lg">Kam<i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i>Ko\'p</div></div>';
      h += '<div class="sd rs-card"><b class="tt">Bugun</b><span class="rs-demo">demo</span>';
      ['Qabul qilindi', 'Jarayonda', "Готово"].forEach(function (l, i) { h += '<small class="kl" style="left:' + (14 + i * 84) + 'px">' + l + '</small><code class="kv k' + i + '" style="left:' + (14 + i * 84) + 'px">0</code>'; });
      return h + '</div>' + HANDDIV;
    },
    init: function (r) {
      return { f0: $(r, '.f0'), f1: $(r, '.f1'), ins: $$(r, '.in'), btn: $(r, '.btn'), no: $(r, '.no'), ln: $(r, '.ln s'), sp: $$(r, '.sp'), cn: $$(r, '.cn'), ping: $$(r, '.ping'),
        sel: $(r, '.sel'), tip: $(r, '.tip'), kv: $$(r, '.kv'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var a = seg(t, .04, .13) * rs, b = seg(t, .15, .21) * rs;
      txt(q.f0, live ? typed('Aliyev Jasur', a) : '');
      txt(q.f1, live ? typed('Markaziy tuman', b) : '');
      cls(q.ins[0], 'in' + (t > .03 && t < .14 && live ? ' fo' : ''));
      cls(q.ins[1], 'in' + (t > .14 && t < .22 && live ? ' fo' : ''));
      cls(q.btn, 'btn' + (pulse(t, .25, .28) > .2 ? ' pr' : '') + (t > .28 && live ? ' dn' : ''));
      var ni = eo(seg(t, .28, .32)) * rs; tf(q.no, 0, 6 * (1 - ni), 1, 0, ni);
      var stage = -1; DV_S.forEach(function (s, i) { if (t >= s[1] && live) stage = i; });
      q.sp.forEach(function (s, i) { var ok = i < stage || (i === stage && i === 3); cls(s, 'sp' + (ok ? ' ok' : i === stage ? ' on' : '')); txt($(s, 'span'), DV_S[i][ok ? 2 : 0]); });
      q.ln.style.transform = 'scaleY(' + (stage < 0 ? 0 : eio(seg(t, .3, .82)) * rs).toFixed(3) + ')';
      var sel = seg(t, .16, .2) * rs; op(q.sel, sel);
      var tp = seg(t, .31, .34) * (1 - seg(t, .5, .53)); tf(q.tip, 0, 6 * (1 - tp), 1, 0, tp);
      DV_R.forEach(function (R, i) {
        var hit = R[4] && t >= R[4] && live;
        txt(q.cn[i], String(R[0] + (hit ? 1 : 0)));
        cls(q.cn[i], 'cn' + (hit && t < R[4] + .06 ? ' hot' : ''));
        var k = R[4] ? seg(t, R[4], R[4] + .07) : 0; tf(q.ping[i], 0, 0, .3 + 2.4 * k, 0, k > 0 && k < 1 ? (1 - k) : 0);
      });
      txt(q.kv[0], String(412 + (t >= .3 && live ? 1 : 0)));
      txt(q.kv[1], String(57 + (t >= .3 && live ? 1 : 0) - (t >= .8 && live ? 1 : 0)));
      txt(q.kv[2], String(355 + (t >= .8 && live ? 1 : 0)));
      pressHand(q, [[.18, 200, 300, 0], [.23, 119, 249, 1], [.29, 119, 249, 1], [.34, 190, 320, 0]], [.25], t);
    }
  };

  /* ================================= OMBOR ================================= */
  var OM_X = [60, 182, 304, 426];
  /* [name, start, end, min, cap] */
  var OM_K = [['Un · kg', 820, 610, 300, 1000], ['Shakar · kg', 260, 128, 160, 400], ['Qadoq qutisi · dona', 1900, 1480, 600, 2400], ['Tayyor mahsulot · quti', 340, 856, 0, 1000]];
  S.ombor = {
    label: "Ombor va ishlab chiqarish: liniyada mahsulot bosqichlardan o'tadi, qoldiq jonli kamayadi, kam qolganda xarid so'rovi o'zi yaratiladi",
    dur: 12000, still: .74,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="ln rs-card"><b class="tt">Ishlab chiqarish liniyasi</b><span class="rs-demo">demo</span><small class="eq"><i></i>3/3 uskuna ishlayapti</small>';
      ['Xomashyo', 'Yig\'ish', 'Nazorat', 'Qadoqlash'].forEach(function (n, i) { h += '<div class="stn" style="left:' + (OM_X[i] - 40) + 'px"><i class="lt"></i><span class="g g' + i + '"></span><small>' + n + '</small></div>'; });
      h += '<div class="belt"><u></u></div>';
      for (var i = 0; i < 7; i++) h += '<i class="bx"><s></s></i>';
      h += '<small class="pl">Bugun tayyor</small><code class="pc">0</code></div>';
      h += '<div class="stk rs-card"><b class="tt">Ombor qoldig\'i</b><span class="rs-demo">demo</span>';
      OM_K.forEach(function (K, i) {
        var y = 44 + i * 35;
        h += '<div class="kr" style="top:' + y + 'px"><small>' + K[0] + '</small><code>0</code><em>Kam qoldi</em><u class="bar"><s></s>' + (K[3] ? '<i style="left:' + (K[3] / K[4] * 100) + '%"></i>' : '') + '</u></div>';
      });
      h += '</div><div class="po rs-card"><b class="tt">Buyurtma P-0912</b><small class="sm">Reja: 600 quti</small><code class="pv">0%</code><u class="bar"><s></s></u>' +
        '<div class="rq"><b>Avto-xarid so\'rovi</b><small>Shakar · 500 kg</small><em>Yuborildi</em></div><small class="wt">Qoldiq kuzatilmoqda</small></div>';
      return h;
    },
    init: function (r) {
      return { belt: $(r, '.belt u'), bx: $$(r, '.bx'), lt: $$(r, '.lt'), pc: $(r, '.pc'), kr: $$(r, '.kr'), pv: $(r, '.pv'), pb: $(r, '.po .bar s'), rq: $(r, '.rq'), wt: $(r, '.wt') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99);
      q.belt.style.transform = 'translate3d(' + (-((t * 60) % 1) * 16).toFixed(2) + 'px,0,0)';
      var N = q.bx.length, near = [0, 0, 0, 0], done = 0;
      q.bx.forEach(function (b, i) {
        var u = t * 3 + i / N, f = u % 1, x = 18 + f * 482;
        done += Math.floor(u) - Math.floor(i / N);
        var stg = f < .3 ? 0 : f < .57 ? 1 : f < .83 ? 2 : 3;
        cls(b, 'bx b' + stg);
        tf(b, x, 0, 1, 0, Math.min(seg(f, 0, .04), 1 - seg(f, .96, 1)));
        OM_X.forEach(function (sx, k) { if (Math.abs(x + 9 - sx) < 14) near[k] = 1; });
      });
      q.lt.forEach(function (l, k) { cls(l, 'lt' + (near[k] ? ' on' : '')); });
      txt(q.pc, fmt(1180 + done) + ' dona');
      op(q.pc, Math.min(seg(t, 0, .03), 1 - seg(t, .97, 1)));
      var p = eio(seg(t, .04, .88)) * rs, low = false;
      q.kr.forEach(function (row, i) {
        var K = OM_K[i], v = lerp(K[1], K[2], p), isLow = K[3] && v < K[3];
        if (i === 1 && isLow) low = true;
        txt($(row, 'code'), fmt(v));
        $(row, '.bar s').style.transform = 'scaleX(' + (v / K[4]).toFixed(3) + ')';
        cls(row, 'kr' + (isLow ? ' low' : '') + (i === 3 ? ' up' : ''));
      });
      txt(q.pv, Math.round(p * 86) + '%');
      q.pb.style.transform = 'scaleX(' + (p * .86).toFixed(3) + ')';
      var lowAt = .04 + .84 * .62;
      var ri = eo(seg(t, lowAt + .03, lowAt + .08)) * rs; tf(q.rq, 0, 10 * (1 - ri), .96 + .04 * ri, 0, ri); op(q.wt, 1 - ri);
    }
  };

  /* ================================ KLINIKA ================================ */
  /* [time, label, state] state: d done, a active, f free, b booked, n new online */
  var KL_S = [['09:00', '#10469', 'd'], ['09:30', '#10475', 'd'], ['10:00', '#10482', 'a'], ['10:30', '#10490', 'n'], ['11:00', '#10477', 'b'], ['11:30', 'Bo\'sh', 'f'], ['12:00', '#10486', 'b']];
  S.klinika = {
    label: "Klinika tizimi: bemor onlayn yoziladi, shifokor elektron kartani to'ldiradi, tahlil natijasi o'zi keladi",
    dur: 11000, still: .76,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="sch rs-card"><b class="tt">Qabul jadvali</b><small class="sm">Terapevt · 3-xona · demo</small>';
      KL_S.forEach(function (s, i) { h += '<div class="sl" style="top:' + (62 + i * 46) + 'px"><code>' + s[0] + '</code><div class="bk"><span>' + s[1] + '</span><em></em></div></div>'; });
      h += '<div class="toast"><i></i><span>Onlayn yozilish · 10:30</span></div></div>';
      h += '<div class="pc rs-card"><span class="av">B</span><b class="nm">Bemor #10482</b><small class="ag">34 yosh · demo</small><em class="chip">Qabulda</em>' +
        '<small class="h h0">Shikoyat</small><div class="cm"><span></span></div>' +
        '<small class="h h1">Ko\'rsatkichlar</small>';
      [['Bosim', '120/80'], ['Puls', '72'], ['Harorat', '36,8']].forEach(function (v, i) { h += '<div class="vt" style="left:' + (14 + i * 88) + 'px"><small>' + v[0] + '</small><code>' + v[1] + '</code></div>'; });
      h += '<small class="h h2">Laboratoriya</small><div class="lab"><b>Qon tahlili</b><small>Laboratoriya · demo</small><em>Kutilmoqda</em></div>' +
        '<small class="h h3">Tavsiya</small><span class="tl t0"></span><span class="tl t1"></span>' +
        '<div class="nx">Keyingi qabul: 26 may</div></div>';
      return h + HANDDIV;
    },
    init: function (r) {
      return { sl: $$(r, '.sl'), toast: $(r, '.sch .toast'), chip: $(r, '.pc .chip'), cm: $(r, '.cm span'), vt: $$(r, '.vt'), lab: $(r, '.lab'), le: $(r, '.lab em'), tl: $$(r, '.tl'), nx: $(r, '.nx'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var fin = t > .82 && live;
      q.sl.forEach(function (s, i) {
        var st = KL_S[i][2];
        if (st === 'n') st = t > .1 && live ? (fin ? 'a' : 'b n') : 'f';
        if (st === 'a' && fin) st = 'd';
        cls(s, 'sl ' + st);
        txt($(s, 'span'), st === 'f' ? 'Bo\'sh' : KL_S[i][1]);
        txt($(s, 'em'), st === 'd' ? '' : st.charAt(0) === 'a' ? 'Qabulda' : st === 'b n' ? 'Onlayn' : '');
      });
      var to = seg(t, .1, .13) * (1 - seg(t, .24, .27)); tf(q.toast, 0, 8 * (1 - to), 1, 0, to);
      txt(q.chip, fin ? 'Yakunlandi' : 'Qabulda'); cls(q.chip, 'chip' + (fin ? ' ok' : ''));
      txt(q.cm, live ? typed('Bosh og\'rig\'i, 3 kundan beri', seg(t, .16, .3)) : '');
      q.vt.forEach(function (v, i) { var k = seg(t, .32 + i * .04, .36 + i * .04) * rs; tf(v, 0, 8 * (1 - eo(k)), .9 + .1 * back(k), 0, k); });
      var lb = t > .52 && live;
      txt(q.le, lb ? "Готово" : 'Kutilmoqda'); cls(q.lab, 'lab' + (lb ? ' ok' : '') + (lb && t < .58 ? ' hot' : ''));
      q.tl.forEach(function (l, i) { txt(l, live ? typed(['Retsept yozildi · 2 ta dori', 'Nazorat ko\'rigi: 7 kundan keyin'][i], seg(t, .6 + i * .07, .67 + i * .07)) : ''); });
      cls(q.nx, 'nx' + (pulse(t, .79, .82) > .2 ? ' pr' : '') + (fin ? ' dn' : ''));
      txt(q.nx, fin ? 'Keyingi qabul belgilandi' : 'Keyingi qabul: 26 may');
      pressHand(q, [[.72, 470, 430, 0], [.77, 393, 373, 1], [.83, 393, 373, 1], [.88, 470, 430, 0]], [.79], t);
    }
  };

  /* ================================= TALIM ================================= */
  /* [question, options, picked, correct] */
  var TL_Q = [['3/4 + 1/8 = ?', ['7/8', '4/12', '1', '5/8'], 0, 0], ['1/2 + 1/3 = ?', ['5/6', '2/5', '1', '3/6'], 1, 0], ['2/3 · 3 = ?', ['3', '6/9', '2', '1'], 2, 2]];
  var TL_T = [.34, .46, .58];
  S.talim = {
    label: "Onlayn ta'lim: o'quvchi darsni ko'radi, test topshiradi, natija va kurs bo'yicha o'sishi darhol ko'rinadi",
    dur: 11000, still: .8,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="vd rs-card"><div class="sc"><b class="fx">3/4 + 1/8</b><small class="cap">Maxrajlarni tenglashtiramiz</small><span class="tc">U</span>' +
        '<u class="pb"><s></s></u><code class="tm">00:00 / 12:00</code><em class="end">' + CHECK + ' Dars tugadi</em></div>' +
        '<b class="tt">3-dars · Kasrlarni qo\'shish</b><small class="sm">Matematika · 6-sinf · demo</small></div>';
      h += '<div class="ts rs-card"><b class="tt">Test</b><small class="qn">Savol 1/3</small><i class="dt d0"></i><i class="dt d1"></i><i class="dt d2"></i>' +
        '<div class="qw"><b class="qq"></b>';
      for (var j = 0; j < 4; j++) h += '<div class="op" style="left:' + (14 + (j % 2) * 148) + 'px;top:' + (74 + Math.floor(j / 2) * 44) + 'px"><span></span></div>';
      h += '</div><div class="sum"><b>Test yakunlandi</b><small>Natija tayyor, xatolar bo\'yicha tavsiya bor</small></div><small class="wait">Darsdan keyin ochiladi</small></div>';
      h += '<div class="rz rs-card"><b class="tt">Natijalar</b><span class="rs-demo">demo</span><svg class="rg" width="120" height="120"><circle class="bg" cx="60" cy="60" r="50"/><circle class="fg" cx="60" cy="60" r="50" pathLength="1"/></svg>' +
        '<code class="pct">0%</code><small class="rc">0 / 3 to\'g\'ri</small>';
      for (var k = 0; k < 3; k++) h += '<div class="qr" style="top:' + (196 + k * 30) + 'px"><i></i><span>' + (k + 1) + '-savol</span><em></em></div>';
      h += '<small class="kl">Kurs bo\'yicha</small><code class="kv">3 / 12 dars</code><u class="kb"><s></s></u><div class="nx">Keyingi dars</div></div>';
      return h + HANDDIV;
    },
    init: function (r) {
      return { pb: $(r, '.pb s'), tm: $(r, '.tm'), end: $(r, '.end'), cap: $(r, '.cap'), qn: $(r, '.qn'), dt: $$(r, '.dt'), qw: $(r, '.qw'), qq: $(r, '.qq'), op: $$(r, '.op'), sum: $(r, '.sum'), wait: $(r, '.wait'),
        fg: $(r, '.fg'), pct: $(r, '.pct'), okc: $(r, '.rz .rc'), qr: $$(r, '.qr'), kv: $(r, '.kv'), kb: $(r, '.kb s'), nx: $(r, '.nx'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var v = seg(t, .02, .3) * rs, sec = Math.round(v * 720);
      q.pb.style.transform = 'scaleX(' + v.toFixed(3) + ')';
      txt(q.tm, clock(0, sec / 60).replace(/^0:/, '').padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0') + ' / 12:00');
      txt(q.cap, t < .16 ? 'Maxrajlarni tenglashtiramiz' : '6/8 + 1/8 = 7/8');
      var en = seg(t, .3, .33) * rs; tf(q.end, 0, 6 * (1 - en), 1, 0, en);
      /* test */
      var qi = -1; TL_T.forEach(function (a, i) { if (t >= a && live) qi = i; });
      var over = t >= .7 && live;
      op(q.wait, qi < 0 ? 1 : 0);
      var vis = qi < 0 || over ? 0 : Math.min(seg(t, TL_T[qi], TL_T[qi] + .02), 1 - seg(t, TL_T[qi] + .1, TL_T[qi] + .12));
      op(q.qw, vis);
      var Q = TL_Q[Math.max(0, qi)], ans = qi >= 0 && t >= TL_T[qi] + .07;
      txt(q.qq, Q[0]); txt(q.qn, 'Savol ' + (Math.max(0, qi) + 1) + '/3');
      q.op.forEach(function (o, j) {
        txt($(o, 'span'), Q[1][j]);
        cls(o, 'op' + (ans && j === Q[3] ? ' ok' : '') + (ans && j === Q[2] && Q[2] !== Q[3] ? ' no' : '') + (!ans && qi >= 0 && pulse(t, TL_T[qi] + .055, TL_T[qi] + .075) > .2 && j === Q[2] ? ' pr' : ''));
      });
      var si = seg(t, .7, .73) * rs; tf(q.sum, 0, 8 * (1 - si), 1, 0, si);
      q.dt.forEach(function (d, i) { var a = live && t >= TL_T[i] + .07; cls(d, 'dt d' + i + (a ? (TL_Q[i][2] === TL_Q[i][3] ? ' ok' : ' no') : qi === i ? ' on' : '')); });
      /* results */
      var right = 0;
      q.qr.forEach(function (r, i) {
        var a = live && t >= TL_T[i] + .07, good = TL_Q[i][2] === TL_Q[i][3];
        if (a && good) right++;
        cls(r, 'qr' + (a ? (good ? ' ok' : ' no') : ''));
        txt($(r, 'em'), a ? (good ? 'To\'g\'ri' : 'Qayta ko\'ring') : '—');
      });
      var ring = eio(seg(t, .72, .8)) * rs;
      q.fg.style.strokeDashoffset = (1 - ring * 2 / 3).toFixed(4);
      txt(q.pct, Math.round(ring * 67) + '%');
      txt(q.okc, right + ' / 3 to\'g\'ri');
      var kp = t > .82 && live;
      txt(q.kv, (kp ? 4 : 3) + ' / 12 dars');
      q.kb.style.transform = 'scaleX(' + (lerp(3, 4, eio(seg(t, .82, .87)) * rs) / 12).toFixed(3) + ')';
      cls(q.nx, 'nx' + (kp ? ' on' : ''));
      var hk = [[.3, 200, 430, 0]];
      TL_T.forEach(function (a, i) { var j = TL_Q[i][2]; var x = 12 + 14 + (j % 2) * 148 + 70 - 11, y = 238 + 74 + Math.floor(j / 2) * 44 + 18 - 3; hk.push([a + .03, x, y, 1], [a + .08, x, y, 1]); });
      hk.push([.72, 200, 430, 0]);
      pressHand(q, hk, TL_T.map(function (a) { return a + .055; }), t);
    }
  };

  /* ================================= BRON ================================= */
  var BR_PRE = [[0, 0], [0, 1], [1, 2], [2, 0], [2, 1], [3, 3], [4, 1], [1, 6], [3, 6], [4, 7], [0, 5], [2, 3], [4, 4]];
  var BR_NEW = [[1, 0, .08], [3, 1, .13], [0, 3, .18], [4, 2, .22], [1, 3, .27], [2, 5, .44], [1, 4, .5], [3, 5, .55], [0, 7, .6], [4, 6, .65], [2, 7, .7], [3, 0, .75], [1, 1, .8]];
  var BR_INI = ['A.K.', 'J.S.', 'M.R.', 'D.T.', 'N.O.', 'S.B.', 'O.Y.', 'L.U.', 'R.H.', 'Z.A.', 'K.M.', 'F.I.', 'B.Q.'];
  S.bron = {
    label: "Bron tizimi: mijoz vaqtni o'zi tanlaydi, jadvaldagi bo'sh joylar jonli to'lib boradi, bandlik o'sadi",
    dur: 11000, still: .72,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="cal rs-card"><b class="tt">Bron jadvali</b><small class="sm">Studiya · 1-zal · demo</small>';
      ['Du 12', 'Se 13', 'Ch 14', 'Pa 15', 'Ju 16'].forEach(function (d, i) { h += '<small class="dy" style="left:' + (58 + i * 61) + 'px">' + d + '</small>'; });
      for (var r = 0; r < 8; r++) {
        h += '<code class="hr" style="top:' + (80 + r * 38) + 'px">' + (9 + r < 10 ? '0' : '') + (9 + r) + ':00</code>';
        for (var c = 0; c < 5; c++) h += '<i class="fr" style="left:' + (58 + c * 61) + 'px;top:' + (72 + r * 38) + 'px"></i>';
      }
      BR_PRE.forEach(function (p, i) { h += '<i class="bk" style="left:' + (58 + p[0] * 61) + 'px;top:' + (72 + p[1] * 38) + 'px">' + BR_INI[(i * 5) % 13] + '</i>'; });
      BR_NEW.forEach(function (p, i) { h += '<i class="bk nw' + (p[0] === 2 && p[1] === 5 ? ' me' : '') + '" style="left:' + (58 + p[0] * 61) + 'px;top:' + (72 + p[1] * 38) + 'px">' + (p[0] === 2 && p[1] === 5 ? 'Siz' : BR_INI[i]) + '</i>'; });
      h += '</div><div class="ph rs-card"><b class="tt">Vaqt tanlang</b><small class="sm">Ch, 14 may · 1-zal</small>';
      ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00'].forEach(function (s, k) { h += '<div class="ch' + (k === 0 || k === 2 ? ' bz' : '') + '" style="left:' + (12 + (k % 2) * 66) + 'px;top:' + (62 + Math.floor(k / 2) * 40) + 'px">' + s + '</div>'; });
      h += "<div class=\"btn\">Бронирование</div><em class=\"dn\">" + CHECK + ' Bron qilindi</em><small class="rm">SMS eslatma yuboriladi</small></div>';
      h += '<div class="oc rs-card"><small class="l">Haftalik bandlik</small><code class="v">0%</code><u class="bar"><s></s></u></div>';
      return h + HANDDIV;
    },
    init: function (r) {
      return { nw: $$(r, '.bk.nw'), chs: $$(r, '.ch'), btn: $(r, '.ph .btn'), dn: $(r, '.ph .dn'), rm: $(r, '.ph .rm'), v: $(r, '.oc .v'), bar: $(r, '.oc .bar s'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5, n = BR_PRE.length;
      q.nw.forEach(function (c, i) {
        var a = BR_NEW[i][2], k = seg(t, a, a + .035) * rs;
        if (live && t >= a) n++;
        tf(c, 0, 0, .5 + .5 * back(k), 0, Math.min(1, k * 2.5));
        if (BR_NEW[i][0] === 2 && BR_NEW[i][1] === 5) cls(c, 'bk nw me' + (t > a && t < a + .12 && live ? ' hot' : ''));
      });
      var occ = n / 40 * rs + (1 - rs) * BR_PRE.length / 40;
      txt(q.v, Math.round(occ * 100) + '%');
      q.bar.style.transform = 'scaleX(' + occ.toFixed(3) + ')';
      var pick = t > .32 && live;
      cls(q.chs[3], 'ch' + (pick ? ' on' : '') + (pulse(t, .3, .33) > .2 ? ' pr' : ''));
      cls(q.btn, 'btn' + (pulse(t, .39, .42) > .2 ? ' pr' : ''));
      var dn = seg(t, .42, .45) * rs; op(q.btn, 1 - dn); tf(q.dn, 0, 4 * (1 - dn), 1, 0, dn); op(q.rm, seg(t, .46, .5) * rs);
      cls(q.chs[5], 'ch' + (t > .7 && live ? ' bz' : ''));
      pressHand(q, [[.24, 470, 300, 0], [.28, 496, 127, 1], [.34, 496, 127, 1], [.38, 463, 213, 1], [.43, 463, 213, 1], [.48, 520, 320, 0]], [.3, .39], t);
    }
  };
  /* ==== PACK3 B END ==== */
  /* ==== PACK3 C BEGIN ==== */
  function ss(a, b, x) { var k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); }

  /* ============================== ISHGA OLISH ============================== */
  /* [label, skills, score] */
  var IO_C = [['Nomzod 01', 'Savdo · 1 yil', 62], ['Nomzod 02', 'Savdo · 3 yil', 88], ['Nomzod 03', 'Kassir · 1 yil', 45], ['Nomzod 04', 'Savdo · 4 yil', 93], ['Nomzod 05', 'Ofitsiant · 2 yil', 71], ['Nomzod 06', 'Savdo · 2 yil', 80]];
  var IO_RANK = IO_C.map(function (c, i) { return i; }).sort(function (a, b) { return IO_C[b][2] - IO_C[a][2]; });
  S['ishga-olish'] = {
    label: "Ishga olish: rezyumelar kelib tushadi, AI ularni mezonlar bo'yicha saralaydi, eng mos nomzodga suhbat vaqti belgilanadi",
    dur: 11000, still: .8,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="ls rs-card"><b class="tt">Sotuv menejeri</b><small class="sm">Vakansiya · 6 ta rezyume · demo</small>';
      IO_C.forEach(function (c, i) {
        h += '<div class="cd" style="top:' + (64 + i * 54) + 'px"><span class="av">' + c[0].slice(-2) + '</span><b>' + c[0] + '</b><small>' + c[1] + '</small>' +
          '<code>0</code><u class="bar"><s></s></u><em>Saralandi</em></div>';
      });
      h += '</div><div class="ai rs-card"><b class="tt">AI saralash</b><span class="rs-demo">demo</span>';
      ['Savdo tajribasi', 'Rus tili', 'Tavsiyanoma'].forEach(function (k, i) { h += '<div class="cr" style="top:' + (48 + i * 30) + 'px"><i>' + CHECK + '</i><span>' + k + '</span></div>'; });
      h += '<small class="pl">Tahlil</small><code class="pv">0 / 6</code><u class="pb"><s></s></u></div>';
      h += '<div class="iv rs-card"><b class="tt">Suhbat</b><small class="sm">Pa, 15 may · demo</small>';
      ['10:00', '11:30', '14:00', '16:00'].forEach(function (s, k) { h += '<div class="sl' + (k === 0 || k === 2 ? ' bz' : '') + '" style="left:' + (14 + (k % 2) * 102) + 'px;top:' + (60 + Math.floor(k / 2) * 42) + 'px"><span>' + s + '</span></div>'; });
      h += '<em class="sent">' + CHECK + ' Taklif yuborildi</em></div>';
      return h + HANDDIV;
    },
    init: function (r) {
      return { cd: $$(r, '.cd'), cr: $$(r, '.ai .cr'), pv: $(r, '.pv'), pb: $(r, '.pb s'), sl: $$(r, '.iv .sl'), sent: $(r, '.sent'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var sortK = eio(seg(t, .5, .58)) * rs, sorted = t > .58 && live;
      var an = 0;
      q.cd.forEach(function (c, i) {
        var a = .04 + i * .035, k = eo(seg(t, a, a + .05)) * rs;
        var sk = seg(t, .26 + i * .03, .32 + i * .03) * rs; if (sk >= 1) an++;
        var rank = IO_RANK.indexOf(i), y = (rank - i) * 54 * sortK;
        var top = rank < 3;
        tf(c, -24 * (1 - k), y, 1, 0, k * (sorted && !top ? .45 : 1));
        txt($(c, 'code'), live && sk > 0 ? String(Math.round(IO_C[i][2] * sk)) : '—');
        $(c, '.bar s').style.transform = 'scaleX(' + (IO_C[i][2] / 100 * sk).toFixed(3) + ')';
        cls(c, 'cd' + (sorted && top ? ' top' : '') + (sorted && rank === 0 && t > .66 ? ' pick' : ''));
      });
      q.cr.forEach(function (c, i) { cls(c, 'cr' + (t > .3 + i * .06 && live ? ' on' : '')); });
      txt(q.pv, an + ' / 6');
      q.pb.style.transform = 'scaleX(' + (eio(seg(t, .26, .47)) * rs).toFixed(3) + ')';
      var pick = t > .66 && live;
      cls(q.sl[1], 'sl' + (pick ? ' on' : '') + (pulse(t, .64, .67) > .2 ? ' pr' : ''));
      
      txt($(q.sl[1], 'span'), pick ? '11:30 · 04' : '11:30');
      var se = seg(t, .74, .77) * rs; tf(q.sent, 0, 6 * (1 - se), 1, 0, se);
      pressHand(q, [[.58, 520, 430, 0], [.62, 476, 299, 1], [.69, 476, 299, 1], [.74, 530, 430, 0]], [.64], t);
    }
  };

  /* ================================ TELEMED ================================ */
  var TM_N = [['h', 'Shikoyat', 70], ['t', 'Tomoq og\'rig\'i, 2 kun', 88, .12, .22], ['t', 'Harorat 37,2 (bemor)', 108, .24, .32],
    ['h', 'Tavsiya', 140], ['t', 'Iliq ichimlik, dam olish', 158, .38, .48], ['t', 'Tomoqni chayish', 178, .5, .57], ['h', 'Retsept', 210]];
  S.telemed = {
    label: "Masofaviy maslahat: shifokor bilan himoyalangan video qabul, suhbat davomida yozuv to'ldiriladi va elektron retsept yuboriladi",
    dur: 11000, still: .76,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="vc"><div class="dr"><svg class="fig" width="330" height="396" viewBox="0 0 330 396"><path class="coat" d="M40 396 C46 274 92 224 165 216 C238 224 284 274 290 396 Z"/><path class="shirt" d="M138 216 L165 268 L192 216 Z"/><rect class="neck" x="149" y="164" width="32" height="56" rx="12"/><ellipse class="head" cx="165" cy="126" rx="38" ry="46"/><path class="lap" d="M138 216 L165 268 L152 306 L110 240 Z"/><path class="lap" d="M192 216 L165 268 L178 306 L220 240 Z"/><path class="st" d="M132 226 C118 286 146 322 165 324"/><path class="st" d="M198 226 C212 286 184 322 165 324"/><circle class="sd" cx="165" cy="334" r="10"/><rect class="pen" x="206" y="300" width="28" height="6" rx="3"/></svg></div>' +
        '<div class="pip"><i class="hd"></i><i class="bd"></i><small>Siz</small></div>' +
        '<em class="live"><i></i><span>04:00</span></em><small class="lk">Himoyalangan aloqa</small>' +
        '<div class="tag"><b>Shifokor · demo</b><small>Terapevt</small><span class="sp">';
      for (var i = 0; i < 5; i++) h += '<i></i>';
      h += '</span></div><div class="ctl"><i class="c0"></i><i class="c1"></i><i class="c2"></i></div>' +
        '<div class="cn"><i class="rg"></i><span>Ulanmoqda…</span></div><div class="toast"><i></i><span>Qabul yakunlandi · xulosa yuborildi</span></div></div>';
      h += '<div class="nt rs-card"><b class="tt">Qabul yozuvi</b><small class="sm">Bemor #20417 · demo</small>';
      TM_N.forEach(function (n) { h += n[0] === 'h' ? '<small class="h" style="top:' + n[2] + 'px">' + n[1] + '</small>' : '<span class="ln" style="top:' + n[2] + 'px"></span>'; });
      h += '<div class="rx"><b>Elektron retsept</b><small>2 ta dori · demo</small><em>Tayyorlanmoqda</em></div>' +
        '<div class="end">Qabulni yakunlash</div></div>';
      return h + HANDDIV;
    },
    init: function (r) {
      return { cn: $(r, '.cn'), rg: $(r, '.cn .rg'), live: $(r, '.live span'), sp: $$(r, '.tag .sp i'), ln: $$(r, '.nt .ln'), rx: $(r, '.rx'), rxe: $(r, '.rx em'), end: $(r, '.end'),
        toast: $(r, '.vc .toast'), dr: $(r, '.dr'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var con = 1 - seg(t, .06, .1) * rs; op(q.cn, con); tf(q.rg, 0, 0, .8 + .5 * ((t * 12) % 1), 0, 1 - ((t * 12) % 1));
      var over = t > .82 && live, sec = 240 + Math.round(Math.min(t, .82) * 660);
      txt(q.live, Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'));
      var talk = !over && live && t > .1 ? Math.max(0, Math.sin(t * Math.PI * 14)) : 0;
      q.sp.forEach(function (b, i) { b.style.transform = 'scaleY(' + (.2 + .8 * talk * Math.abs(Math.sin(t * 90 + i * 1.7))).toFixed(3) + ')'; });
      q.dr.style.transform = 'scale(' + (1 + .015 * Math.sin(t * Math.PI * 8)).toFixed(4) + ')';
      var k = 0;
      TM_N.forEach(function (n) { if (n[0] !== 't') return; txt(q.ln[k], live ? typed(n[1], seg(t, n[3], n[4])) : ''); k++; });
      var ri = eo(seg(t, .6, .64)) * rs; tf(q.rx, 0, 8 * (1 - ri), 1, 0, ri);
      var sent = t > .7 && live; txt(q.rxe, sent ? 'Yuborildi' : 'Tayyorlanmoqda'); cls(q.rx, 'rx' + (sent ? ' ok' : ''));
      cls(q.end, 'end' + (pulse(t, .79, .82) > .2 ? ' pr' : '') + (over ? ' dn' : '')); txt(q.end, over ? 'Yakunlandi' : 'Qabulni yakunlash');
      var to = seg(t, .83, .86) * (1 - seg(t, .91, .94)); tf(q.toast, 0, 8 * (1 - to), 1, 0, to);
      pressHand(q, [[.72, 520, 430, 0], [.77, 414, 371, 1], [.83, 414, 371, 1], [.88, 530, 430, 0]], [.79], t);
    }
  };

  /* ================================== IOT ================================== */
  function iotT(t) { return 4.6 + .22 * Math.sin(t * 40) + 4.6 * ss(.18, .42, t) * (1 - ss(.6, .84, t)); }
  var IOT_A = 1, IOT_B = 1;
  (function () { for (var i = 0; i <= 400; i++) { var x = i / 400; if (IOT_A === 1 && iotT(x) > 8) IOT_A = x; if (IOT_A < 1 && IOT_B === 1 && x > IOT_A + .05 && iotT(x) < 7) IOT_B = x; } })();
  var IOT_W = 302, IOT_H = 130;
  function iotY(v) { return IOT_H - (v - 2) / 9 * IOT_H; }
  S.iot = {
    label: "Aqlli qurilmalar: datchiklar jonli o'qiladi, harorat chegaradan oshsa ogohlantirish keladi va zaxira qurilma masofadan yoqiladi",
    dur: 12000, still: .74,
    html: function () {
      var d = '';
      for (var i = 0; i <= 120; i++) { var x = i / 120; d += (i ? 'L' : 'M') + (x * IOT_W).toFixed(1) + ' ' + iotY(iotT(x)).toFixed(1); }
      var h = '<div class="rs-glow"></div><div class="gr rs-card"><b class="tt">Sovutish xonasi 2</b><small class="sm">Harorat · jonli · demo</small><code class="cv">0</code>' +
        '<div class="ch"><svg width="' + IOT_W + '" height="' + IOT_H + '"><path class="ln" d="' + d + '"/></svg><i class="cover"></i>' +
        '<svg class="gd" width="' + IOT_W + '" height="' + IOT_H + '">' + [26, 52, 78, 104].map(function (y) { return '<path class="g" d="M0 ' + y + 'H' + IOT_W + '"/>'; }).join('') + '<path class="th" d="M0 ' + iotY(8) + 'H' + IOT_W + '"/></svg>' +
        '<i class="dot"></i><small class="tl">8 °C chegara</small></div></div>';
      h += '<div class="sn rs-card"><b class="tt">Datchiklar</b><span class="rs-demo">demo</span>';
      [['Harorat', 'tv'], ['Namlik', 'hv'], ['Eshik', 'dv'], ['Kompressor', 'kv'], ['Zaxira', 'zv']].forEach(function (s, i) {
        h += '<div class="rw r' + i + '" style="top:' + (44 + i * 36) + 'px"><i></i><small>' + s[0] + '</small><code class="' + s[1] + '"></code></div>';
      });
      h += '</div><div class="al rs-card"><i class="ic"></i><b class="at"></b><small class="as"></small>';
      ['14:20 · Kompressor nosoz', '14:26 · Harorat 8 °C dan oshdi', '14:27 · Zaxira sovutgich yoqildi', '14:41 · Harorat me\'yorga qaytdi'].forEach(function (e, i) { h += '<small class="ev" style="top:' + (72 + i * 19) + 'px">' + e + '</small>'; });
      h += '</div>';
      h += '<div class="sw rs-card"><b class="tt">Zaxira sovutgich</b><small class="sm">Masofadan boshqaruv</small>' +
        '<svg class="fan" width="44" height="44" viewBox="-22 -22 44 44"><circle r="20" class="ring"/><g class="bl"><path d="M0 -3 C4 -14 12 -12 10 -4 Z"/><path d="M0 -3 C4 -14 12 -12 10 -4 Z" transform="rotate(120)"/><path d="M0 -3 C4 -14 12 -12 10 -4 Z" transform="rotate(240)"/></g><circle r="3" class="hub"/></svg>' +
        '<div class="tg"><i></i></div><em class="st">O\'chiq</em></div>';
      return h + HANDDIV;
    },
    init: function (r) {
      return { cv: $(r, '.gr .cv'), cover: $(r, '.cover'), dot: $(r, '.ch .dot'), rw: $$(r, '.sn .rw'), tv: $(r, '.tv'), hv: $(r, '.hv'), dv: $(r, '.dv'), kv: $(r, '.kv'), zv: $(r, '.zv'),
        al: $(r, '.al'), ev: $$(r, '.al .ev'), at: $(r, '.al .at'), as: $(r, '.al .as'), bl: $(r, '.fan .bl'), tg: $(r, '.sw .tg'), st: $(r, '.sw .st'), sw: $(r, '.sw'), hand: $(r, '.hand') };
    },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var x = Math.min(t, .92), v = iotT(x);
      q.cover.style.transform = 'translate3d(' + (x * IOT_W).toFixed(1) + 'px,0,0)';
      var hot = v > 8;
      tf(q.dot, x * IOT_W - 6, iotY(v) - 6, 1, 0, 1);
      cls(q.dot, 'dot' + (hot ? ' hot' : ''));
      var vs = v.toFixed(1).replace('.', ',') + ' °C';
      txt(q.cv, vs); cls(q.cv, 'cv' + (hot ? ' hot' : ''));
      var on = t > .6 && live, fault = t > .3 && live, alert = t >= IOT_A && live, back = t >= IOT_B && live;
      txt(q.tv, vs); txt(q.hv, Math.round(64 + 2 * Math.sin(t * Math.PI * 6)) + '%'); txt(q.dv, 'Yopiq');
      txt(q.kv, fault ? 'Nosoz' : 'Ishlayapti'); txt(q.zv, on ? 'Yoqildi' : 'O\'chiq');
      cls(q.rw[0], 'rw r0' + (hot ? ' bad' : '')); cls(q.rw[3], 'rw r3' + (fault ? ' bad' : '')); cls(q.rw[4], 'rw r4' + (on ? ' on' : ''));
      var st = back ? 3 : on ? 2 : alert ? 1 : 0;
      txt(q.at, ['Barcha ko\'rsatkichlar me\'yorda', 'Harorat 8 °C dan oshdi', 'Buyruq yuborildi', 'Harorat me\'yorga qaytdi'][st]);
      txt(q.as, ['Kuzatuv davom etmoqda · demo', 'Zaxira sovutgichni yoqing · demo', 'Qurilma javob berdi · sovutmoqda', 'Ogohlantirish yopildi · demo'][st]);
      cls(q.al, 'al rs-card s' + st);
      [fault, alert, on, back].forEach(function (f, i) { var k = f ? seg(t, [.3, IOT_A, .6, IOT_B][i], [.3, IOT_A, .6, IOT_B][i] + .025) : 0; tf(q.ev[i], 6 * (1 - k), 0, 1, 0, k * rs); });
      var k = eio(seg(t, .6, .63)) * rs;
      q.tg.style.setProperty('--k', k.toFixed(3));
      cls(q.tg, 'tg' + (on ? ' on' : '') + (pulse(t, .58, .61) > .2 ? ' pr' : ''));
      txt(q.st, on ? 'Yoqildi' : 'O\'chiq'); cls(q.st, 'st' + (on ? ' on' : ''));
      cls(q.sw, 'sw rs-card' + (alert && !on ? ' ask' : '') + (on ? ' on' : ''));
      q.bl.setAttribute('transform', 'rotate(' + (on ? ((t - .6) * 3600) % 360 : 0).toFixed(1) + ')');
      pressHand(q, [[.52, 520, 440, 0], [.56, 389, 363, 1], [.63, 389, 363, 1], [.68, 530, 440, 0]], [.58], t);
    }
  };
  /* ==== PACK3 C END ==== */
  /* ==== PACK4 BEGIN ==== plain scenes for ordinary clients: no IT words */
  function ico(d) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
  var IC = {
    shop: ico('<path d="M4 9h16l-1.5 10h-13z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/>'),
    cash: ico('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>'),
    box: ico('<path d="M3 8l9-4 9 4-9 4z"/><path d="M3 8v8l9 4 9-4V8"/><path d="M12 12v8"/>'),
    truck: ico('<path d="M2 6h11v9H2zM13 9h4l3 3v3h-7"/><circle cx="6" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>'),
    globe: ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
    chat: ico('<path d="M4 5h16v11H9l-5 4z"/>'),
    robot: ico('<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/>'),
    bulb: ico('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>')
  };

  /* ================================ NAZORAT ================================ */
  var NZ_P = [['shop', 'Do\'kon', '128 buyurtma'], ['cash', 'Kassa', 'To\'lovlar o\'tmoqda'], ['box', "Склад", '2 140 mahsulot'], ['truck', 'Yetkazish', '14 kuryer yo\'lda'], ['globe', 'Sayt', 'Ochiq · tez'], ['chat', 'Mijozlar xizmati', '3 ta savol']];
  S.nazorat = {
    label: "Biznesingiz bir oynada: barcha bo'limlar joyida, bitta ogohlantirish chiqadi va jamoamiz uni darhol tuzatadi",
    dur: 11000, still: .5,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="nzh rs-card"><b class="tt">Biznesingiz bir oynada</b><small class="sm">Kecha-kunduz kuzatuv · demo</small><em class="pill"><i></i><span>6 / 6 joyida</span></em></div>';
      NZ_P.forEach(function (p, i) {
        h += '<div class="tl rs-card" style="left:' + (12 + (i % 3) * 183) + 'px;top:' + (82 + Math.floor(i / 3) * 140) + 'px"><span class="ic">' + IC[p[0]] + '</span><b>' + p[1] + '</b><small class="v">' + p[2] + '</small><em class="st"><i></i><span>Joyida</span></em></div>';
      });
      h += '<div class="fx rs-card"><span class="ic">' + IC.robot + '</span><b class="ft"></b><u class="fb"><s></s></u></div>';
      return h;
    },
    init: function (r) { return { tl: $$(r, '.tl'), pill: $(r, '.pill'), ps: $(r, '.pill span'), fx: $(r, '.fx'), ft: $(r, '.fx .ft'), fb: $(r, '.fx .fb s') }; },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var bad = t > .28 && t < .68 && live, fixing = t > .4 && t < .68 && live, done = t >= .68 && live;
      q.tl.forEach(function (el, i) {
        var a = .02 + i * .03, k = eo(seg(t, a, a + .06));
        tf(el, 0, 10 * (1 - k), 1, 0, k);
        var me = i === 1;
        cls(el, 'tl rs-card' + (me && bad ? ' bad' : '') + (me && done && t < .82 ? ' ok' : ''));
        if (me) { txt($(el, '.st span'), bad ? 'Sekinlashdi' : done && t < .82 ? 'Tuzatildi' : 'Joyida'); txt($(el, '.v'), bad ? 'To\'lovlar kutmoqda' : 'To\'lovlar o\'tmoqda'); }
      });
      txt(q.ps, (bad ? 5 : 6) + ' / 6 joyida'); cls(q.pill, 'pill' + (bad ? ' bad' : ''));
      var fi = eo(seg(t, .36, .42)) * (1 - seg(t, .84, .9)) * rs; tf(q.fx, 0, 16 * (1 - fi), 1, 0, fi);
      txt(q.ft, done ? 'Kassa tuzatildi · mijozlar sezmadi' : 'Jamoamiz: kassa tekshirilmoqda…');
      cls(q.fx, 'fx rs-card' + (done ? ' ok' : ''));
      q.fb.style.transform = 'scaleX(' + (fixing || done ? eio(seg(t, .42, .68)) : 0).toFixed(3) + ')';
    }
  };

  /* =============================== TEKSHIRUV =============================== */
  var TK_L = ['Ilova ochiladi', 'Mahsulotlar ko\'rinadi', 'Savatga qo\'shish tugmasi', 'Savatdagi soni to\'g\'ri', 'To\'lov o\'tadi', 'Telefon va planshetda'];
  var TK_BAD = { 2: 1, 3: 1 };
  var TK_T = [.08, .15, .22, .3, .38, .46];
  S.tekshiruv = {
    label: "Tekshiruv: robot-tekshiruvchi ilovani boshidan oxirigacha bosib chiqadi, ikki xatoni topadi va ikkalasi tuzatiladi",
    dur: 11000, still: .62,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="ph"><div class="scr"><div class="pg">' +
        '<div class="p0"><b>Demo do\'kon</b><i class="bn"></i><i class="c c0"></i><i class="c c1"></i><i class="c c2"></i><i class="c c3"></i></div>' +
        '<div class="p1"><b>Savat</b><i class="r r0"></i><i class="r r1"></i><span class="btn add">Savatga qo\'shish</span><span class="sum">Savatda: 2 ta</span><span class="btn pay">To\'lash</span></div>' +
        '</div><i class="mk m0">!</i><i class="mk m1">!</i><div class="bot">' + IC.robot + '</div></div></div>';
      h += '<div class="cl rs-card"><span class="ic">' + IC.robot + '</span><b class="tt">Robot-tekshiruvchi</b><small class="sm">Ilovangizni mijoz kabi sinaydi · demo</small>';
      TK_L.forEach(function (l, i) { h += '<div class="it" style="top:' + (66 + i * 40) + 'px"><i>' + CHECK + '</i><span>' + l + '</span><em></em></div>'; });
      h += '<div class="sumr"><b></b></div></div>';
      return h;
    },
    init: function (r) { return { pg: $(r, '.pg'), it: $$(r, '.cl .it'), mk: $$(r, '.mk'), bot: $(r, '.bot'), add: $(r, '.add'), sum: $(r, '.sum'), sumr: $(r, '.sumr'), sb: $(r, '.sumr b') }; },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var fix = [t > .62 && live, t > .72 && live], found = 0, fixed = 0;
      q.it.forEach(function (el, i) {
        var on = t >= TK_T[i] && live, bad = TK_BAD[i], fx = bad && fix[i - 2];
        if (on && bad) found++; if (fx) fixed++;
        cls(el, 'it' + (on ? (bad && !fx ? ' bad' : ' ok') : (live && t >= TK_T[i] - .07 ? ' run' : '')));
        txt($(el, 'em'), !on ? '' : bad ? (fx ? 'Tuzatildi' : 'Xato topildi') : 'To\'g\'ri');
      });
      /* phone: page 0 then cart page */
      var pk = eio(seg(t, .19, .23)) * (1 - eio(seg(t, .9, .94)));
      q.pg.style.transform = 'translate3d(0,' + (-376 * pk).toFixed(1) + 'px,0)';
      var m0 = t >= TK_T[2] && !fix[0] && live, m1 = t >= TK_T[3] && !fix[1] && live;
      tf(q.mk[0], 0, 0, m0 ? 1 : .4, 0, m0 ? 1 : 0); tf(q.mk[1], 0, 0, m1 ? 1 : .4, 0, m1 ? 1 : 0);
      cls(q.add, 'btn add' + (m0 ? ' bad' : '')); cls(q.sum, 'sum' + (m1 ? ' bad' : ''));
      txt(q.sum, m1 ? 'Savatda: 20 ta' : 'Savatda: 2 ta');
      /* robot cursor walks the screen */
      var bp = track([[0, 120, 40, 0], [.06, 120, 40, 1], [.14, 60, 120, 1], [.22, 100, 150, 1], [.3, 150, 196, 1], [.38, 150, 250, 1], [.46, 120, 300, 1], [.56, 140, 330, 1], [.6, 100, 150, 1], [.7, 150, 196, 1], [.8, 120, 300, 1], [.88, 120, 300, 0]], t);
      tf(q.bot, bp[1], bp[2], 1, 0, bp[3] * rs);
      var all = t > .78 && live;
      txt(q.sb, all ? '6 ta tekshiruv · 2 xato tuzatildi · tayyor' : found ? found + ' ta xato topildi' + (fixed ? ' · ' + fixed + ' tuzatildi' : '') : 'Tekshirilmoqda…');
      cls(q.sumr, 'sumr' + (all ? ' ok' : found ? ' bad' : ''));
    }
  };

  /* =============================== YANGILASH =============================== */
  var YN_P = ['Krossovka', 'Sumka', 'Ko\'ylak', 'Qo\'l soati', 'Ryukzak', 'Kurtka', 'Sharf'];
  var YN_ST = [['Yangi ko\'rinish', .3], ['Ma\'lumotlar ko\'chirildi', .45], ['Tezlashtirildi', .6], ['Ishga tushdi', .72]];
  S.yangilash = {
    label: "Yangilash: eski tizim yangisiga almashadi, bu vaqtda mijozlar xarid qilishda davom etadi",
    dur: 12000, still: .58,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="mon"><div class="scr">' +
        '<div class="old"><div class="ob">Do\'kon tizimi</div><div class="om"><i></i><i></i><i></i><i></i></div>';
      for (var i = 0; i < 6; i++) h += '<div class="or"><i></i><i></i><i></i></div>';
      h += '<span class="obt">OK</span></div>' +
        '<div class="nw"><div class="ni"><div class="nh"><b>Demo do\'kon</b><i></i></div><div class="nhero"><b>Yangi kolleksiya</b><span>Sotib olish</span></div>' +
        '<i class="np p0"></i><i class="np p1"></i><i class="np p2"></i></div></div><i class="wipe"></i></div></div><i class="stand"></i><em class="tg">Eski tizim</em>';
      h += '<div class="stp rs-card"><small class="lb">Yangilash</small><u class="bar"><s></s></u>';
      YN_ST.forEach(function (s, i) { h += '<div class="sg" style="left:' + (14 + i * 84) + 'px"><i>' + CHECK + '</i><span>' + s[0] + '</span></div>'; });
      h += '</div><div class="buy rs-card"><em class="live"><i></i>Do\'kon ishlayapti</em><small class="lb">Bugungi xaridlar</small><code class="n">0</code>';
      for (var k = 0; k < 5; k++) h += '<div class="row"><i></i><b></b><small></small></div>';
      h += '<em class="done">' + CHECK + ' To\'xtalishsiz yangilandi</em></div>';
      return h;
    },
    init: function (r) { return { nw: $(r, '.nw'), ni: $(r, '.ni'), wipe: $(r, '.wipe'), bar: $(r, '.stp .bar s'), sg: $$(r, '.stp .sg'), n: $(r, '.buy .n'), row: $$(r, '.buy .row'), done: $(r, '.buy .done'), live: $(r, '.buy .live'), tg: $(r, '.tg') }; },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var w = eio(seg(t, .22, .58)) * rs, W = 336;
      q.nw.style.transform = 'translate3d(' + (-(1 - w) * W).toFixed(1) + 'px,0,0)';
      q.ni.style.transform = 'translate3d(' + ((1 - w) * W).toFixed(1) + 'px,0,0)';
      tf(q.wipe, w * W - 2, 0, 1, 0, w > .01 && w < .99 ? 1 : 0);
      q.bar.style.transform = 'scaleX(' + (eio(seg(t, .18, .72)) * rs).toFixed(3) + ')';
      q.sg.forEach(function (s, i) { cls(s, 'sg' + (t >= YN_ST[i][1] && live ? ' ok' : '')); });
      /* purchases keep coming the whole time: one every 1/14 of the loop */
      var cnt = Math.floor(t * 14), base = 212;
      txt(q.n, String(base + cnt));
      var a = eo(seg((t * 14) % 1, 0, .35));
      q.row.forEach(function (row, k) {
        var j = cnt - k;
        txt($(row, 'b'), 'Xarid #' + (1040 + j)); txt($(row, 'small'), YN_P[((j % 7) + 7) % 7]);
        var o = k === 0 ? a : k === 4 ? .5 * (1 - a) : k === 3 ? .5 + .5 * (1 - a) : 1;
        tf(row, 0, (k - 1 + a) * 34, 1, 0, o);
      });
      var nt = w > .5; txt(q.tg, nt ? 'Yangi tizim' : 'Eski tizim'); cls(q.tg, 'tg' + (nt ? ' nw2' : ''));
      var dn = seg(t, .74, .77) * rs; tf(q.done, 0, 6 * (1 - dn), 1, 0, dn);
    }
  };

  /* ================================= JAMOA ================================= */
  var JM_S = [['G\'oya', 'Loyiha rahbari'], ['Eskiz', 'Dizayner'], ['Ilova', 'Dasturchi'], ['Sinovdan o\'tdi', 'Sinovchi']];
  var JM_C = ['Ishlaydi', 'Tez ochiladi', 'Qulay', 'Xatosiz'];
  var PERSON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>';
  var JM_A = [.04, .26, .48, .7];
  S.jamoa = {
    label: "Jamoa: g'oya qog'ozdan eskizga, eskizdan ilovaga aylanadi va sinovdan o'tib tayyor bo'ladi, har bosqichda o'z mutaxassisi",
    dur: 12000, still: .9,
    html: function () {
      var h = '<div class="rs-glow"></div><b class="ttl">G\'oyadan tayyor ilovagacha</b><small class="sub">Bitta jamoa · demo</small>';
      JM_S.forEach(function (s, i) {
        var x = 12 + i * 137;
        h += '<div class="st rs-card s' + i + '" style="left:' + x + 'px"><small class="k">' + (i + 1) + '-bosqich</small><b class="n">' + s[0] + '</b><div class="art">';
        if (i === 0) h += '<div class="note"><span class="ic">' + IC.bulb + '</span><span class="tx"></span></div>';
        if (i === 1) h += '<svg class="sk" width="96" height="140"><path pathLength="1" d="M8 6h80v128H8z"/><path pathLength="1" d="M18 20h60M18 32h40"/><path pathLength="1" d="M18 48h60v34H18z"/><path pathLength="1" d="M18 92h28v14H18zM52 92h26v14H52z"/><path pathLength="1" d="M30 118h36"/></svg>';
        if (i === 2) h += '<div class="mini"><i class="mh"></i><i class="mb"></i><i class="mr r0"></i><i class="mr r1"></i><i class="mbt"></i></div>';
        if (i === 3) { JM_C.forEach(function (c, k) { h += '<div class="ck" style="top:' + (4 + k * 26) + 'px"><i>' + CHECK + '</i><span>' + c + '</span></div>'; }); h += "<em class=\"stamp\">Готово</em>"; }
        h += '</div><div class="pp"><span class="av">' + PERSON + '</span><small>' + s[1] + '</small></div></div>';
        if (i < 3) h += '<u class="ar a' + i + '" style="left:' + (x + 127) + 'px"><s></s></u>';
      });
      h += '<em class="ready">' + CHECK + ' Ilova tayyor · mijozlarga chiqarildi</em>';
      return h;
    },
    init: function (r) { return { st: $$(r, '.st'), tx: $(r, '.note .tx'), sk: $$(r, '.sk path'), mini: $$(r, '.mini'), ck: $$(r, '.ck'), ok: $(r, '.stamp'), ar: $$(r, '.ar s'), ready: $(r, '.ready') }; },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var stage = -1; JM_A.forEach(function (a, i) { if (t >= a && live) stage = i; });
      q.st.forEach(function (el, i) { cls(el, 'st rs-card s' + i + (i === stage && !(i === 3 && t > .86) ? ' on' : i < stage || (i === 3 && t > .86 && live) ? ' done' : '')); });
      txt(q.tx, live ? typed('Mijozlar navbatsiz yozilsin', seg(t, .06, .2)) : '');
      q.sk.forEach(function (p, i) { p.style.strokeDashoffset = (1 - eio(seg(t, .28 + i * .035, .34 + i * .035)) * rs).toFixed(4); });
      q.mini.forEach(function (m) { var kk = eo(seg(t, .5, .58)) * rs; tf(m, 0, 10 * (1 - kk), .94 + .06 * kk, 0, kk); });
      q.ck.forEach(function (c, k) { var a = .73 + k * .025, on = t >= a + .012 && live; tf(c, 0, 0, 1, 0, seg(t, a, a + .012) * rs); cls(c, 'ck' + (on ? ' on' : '')); });
      var ok = seg(t, .82, .86) * rs; tf(q.ok, 0, 0, 1.6 - .6 * back(ok), -8, ok);
      q.ar.forEach(function (s, i) { s.style.transform = 'scaleX(' + (eio(seg(t, JM_A[i + 1] - .06, JM_A[i + 1])) * rs).toFixed(3) + ')'; });
      var rd = seg(t, .87, .9) * rs; tf(q.ready, 0, 8 * (1 - rd), 1, 0, rd);
    }
  };
  /* ==== PACK4 A END ==== */
  /* ==== PACK4 B BEGIN ==== antifraud, sugurta */
  var SHIELD = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/></svg>';
  /* =============================== ANTIFRAUD =============================== */
  var AF_P = [['Do\'kondan xarid', '245 000 so\'m'], ['Taksi', '32 000 so\'m'], ['Kommunal to\'lov', '180 000 so\'m'], ['Chet el · onlayn', '9 800 000 so\'m', 1], ['Dorixona', '64 000 so\'m'], ['Restoran', '310 000 so\'m'], ['Kitob do\'koni', '95 000 so\'m']];
  var AF_S = [0, .11, .22, .33, .58, .69, .8], AF_V = 1500, AF_G = 186;
  S.antifraud = {
    label: "To'lovlar himoyasi: oddiy to'lovlar o'tib ketadi, bitta shubhali to'lov to'xtatiladi va karta egasidan so'raladi",
    dur: 12000, still: .8,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="afh rs-card"><b class="tt">To\'lovlar himoyasi</b><small class="sm">Har bir to\'lov bir zumda tekshiriladi · demo</small><em class="c1">O\'tdi <span>0</span></em><em class="c2">To\'xtatildi <span>0</span></em></div>';
      h += '<div class="ln rs-card"><small class="lt">To\'lovlar oqimi</small><i class="gt"></i><span class="gs">' + SHIELD + '</span>';
      AF_P.forEach(function (p) { h += '<div class="py' + (p[2] ? ' sus' : '') + '"><b>' + p[0] + '</b><small>' + p[1] + '</small><em>' + (p[2] ? 'Xavf' : 'O\'tdi') + '</em></div>'; });
      h += '</div><div class="tr rs-card"><b class="th"></b><small class="tq">Hozircha hammasi toza</small><div class="tc"><b>Chet el · onlayn</b><small>9 800 000 so\'m · To\'xtatildi</small></div>';
      ['Chet eldagi onlayn do\'kon', 'Odatdagidan ancha katta summa', 'Karta egasi hozir Toshkentda'].forEach(function (r, i) { h += '<div class="rz" style="top:' + (86 + i * 18) + 'px"><i></i>' + r + '</div>'; });
      h += '</div><div class="al rs-card"><small class="as">Bankingizdan xabar</small><b class="aq">Bu siz edingizmi?</b><small class="am">Chet el · 9 800 000 so\'m</small><span class="b1">Ha, men</span><span class="b2">Yo\'q, bloklash</span><em class="ad">' + SHIELD + '<span>Karta himoyalandi.<br>Pulingiz joyida.</span></em></div>';
      return h + HANDDIV;
    },
    init: function (r) { return { py: $$(r, '.py'), gt: $(r, '.gt'), gs: $(r, '.gs'), c1: $(r, '.c1 span'), c2: $(r, '.c2 span'), c2e: $(r, '.c2'), tr: $(r, '.tr'), tc: $(r, '.tc'), th: $(r, '.th'), tq: $(r, '.tq'), rz: $$(r, '.rz'), al: $(r, '.al'), b2: $(r, '.b2'), ad: $(r, '.ad'), hand: $(r, '.hand') }; },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5, pass = 0, scan = 0, sus = false;
      q.py.forEach(function (el, k) {
        var s = AF_S[k], x = -160 + (t - s) * AF_V, bad = !!AF_P[k][2], o = t >= s ? rs : 0;
        if (bad) {
          var stopAt = s + (AF_G + 160) / AF_V; /* ~.55 */
          if (t > stopAt) { x = AF_G; sus = t < .64; o *= 1 - seg(t, .6, .64); }
          cls(el, 'py sus' + (t > stopAt - .01 && live ? ' bad' : ''));
        } else {
          var ok = x > AF_G + 8 && live; if (ok && t >= s) pass++;
          cls(el, 'py' + (ok ? ' ok' : ''));
        }
        if (Math.abs(x - AF_G) < 30 && o > .5) scan = 1;
        tf(el, x, 0, 1, 0, o);
      });
      txt(q.c1, String(pass)); var stopped = t > .58 && live; txt(q.c2, stopped ? '1' : '0'); cls(q.c2e, 'c2' + (stopped ? ' on' : ''));
      cls(q.gt, 'gt' + (sus ? ' bad' : scan ? ' on' : '')); cls(q.gs, 'gs' + (sus ? ' bad' : ''));
      var tk = eo(seg(t, .6, .66)) * rs; cls(q.tr, 'tr rs-card' + (t > .58 && live ? ' on' : ''));
      tf(q.tc, 0, -14 * (1 - tk), 1, 0, tk); op(q.tq, 1 - tk);
      txt(q.th, t > .58 && live ? 'Shubhali to\'lov to\'xtatildi' : 'Shubhali to\'lovlar');
      q.rz.forEach(function (z, i) { var a = seg(t, .63 + i * .02, .65 + i * .02) * rs; tf(z, 6 * (1 - a), 0, 1, 0, a); });
      var ai = eo(seg(t, .64, .69)) * rs; tf(q.al, 0, 14 * (1 - ai), 1, 0, ai);
      cls(q.b2, 'b2' + (t > .72 && t < .76 ? ' pr' : ''));
      var dn = seg(t, .75, .78) * rs; tf(q.ad, 0, 0, 1, 0, dn);
      pressHand(q, [[.66, 470, 420, 0], [.7, 419, 339, 1], [.76, 419, 339, 1], [.8, 470, 420, 0]], [.72], t);
    }
  };

  /* ================================ SUGURTA ================================ */
  var SG_S = [['Ariza qabul qilindi', '10:02', .38], ['Rasmlar ko\'rib chiqildi', '10:06', .48], ['Mutaxassis baholadi', '10:40', .58], ['Qaror: tasdiqlandi', '11:15', .68], ['Mijozga xabar yuborildi', '11:16', .76]];
  var SG_CAR = '<svg class="car" width="150" height="70" viewBox="0 0 150 70"><path d="M10 50 L18 30 Q24 20 40 20 L92 20 Q104 20 114 30 L132 38 Q142 40 142 50 L142 54 L10 54 Z" fill="#2a2a2f"/><path d="M40 25 L62 25 L62 37 L28 37 Q32 27 40 25 Z M68 25 L92 25 Q100 26 108 37 L68 37 Z" fill="#9a9aa0"/><circle cx="38" cy="55" r="10" fill="#0B0B0C"/><circle cx="38" cy="55" r="4" fill="#9a9aa0"/><circle cx="114" cy="55" r="10" fill="#0B0B0C"/><circle cx="114" cy="55" r="4" fill="#9a9aa0"/></svg>';
  S.sugurta = {
    label: "Sug'urta: mijoz hodisani telefondan rasm bilan yuboradi, ariza bosqichma-bosqich ko'rib chiqiladi va o'sha kuni tasdiqlanadi",
    dur: 12000, still: .84,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="ph"><div class="scr"><b class="pt">Mening sug\'urtam</b>' +
        '<div class="pc"><b>Avto sug\'urta</b><small>Faol · demo</small>' + SHIELD + '</div>' +
        '<small class="hl">Hodisa haqida xabar</small><div class="photo">' + SG_CAR + '<i class="dent"></i><i class="fl"></i></div>' +
        '<span class="nt"></span><span class="sb">Ariza yuborish</span>' +
        '<div class="toast">' + CHECK + '<b>Arizangiz tasdiqlandi</b></div></div></div>';
      h += '<div class="tm rs-card"><span class="ic">' + SHIELD + '</span><b class="tt">Ariza holati</b><small class="sm">Sug\'urta kompaniyasi · demo</small><i class="vl"><s></s></i>';
      SG_S.forEach(function (s, i) { h += '<div class="sp" style="top:' + (72 + i * 46) + 'px"><i>' + CHECK + '</i><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; });
      h += '<div class="sumr"><b>Ofisga borish shart emas</b></div></div>';
      return h + HANDDIV;
    },
    init: function (r) { return { fl: $(r, '.fl'), dent: $(r, '.dent'), car: $(r, '.car'), nt: $(r, '.nt'), sb: $(r, '.sb'), toast: $(r, '.toast'), sp: $$(r, '.sp'), vl: $(r, '.vl s'), sumr: $(r, '.sumr'), hand: $(r, '.hand') }; },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var ph = eo(seg(t, .1, .16)) * rs; tf(q.car, 0, 0, .92 + .08 * ph, 0, ph);
      op(q.fl, pulse(t, .1, .15) * rs);
      var dn = seg(t, .17, .2) * rs; tf(q.dent, 0, 0, .4 + .6 * back(dn), 0, dn);
      txt(q.nt, live ? typed('Orqa bamper urildi', seg(t, .2, .3)) : '');
      var sent = t > .345 && live;
      txt(q.sb, sent ? 'Yuborildi' : 'Ariza yuborish'); cls(q.sb, 'sb' + (sent ? ' sent' : '') + (t > .33 && t < .36 ? ' pr' : ''));
      pressHand(q, [[.26, 170, 420, 0], [.3, 111, 349, 1], [.38, 111, 349, 1], [.42, 170, 420, 0]], [.34], t);
      var cur = -1;
      q.sp.forEach(function (el, i) {
        var on = t >= SG_S[i][2] && live, run = !on && live && t >= SG_S[i][2] - .08 && (i === 0 ? t > .35 : t >= SG_S[i - 1][2]);
        if (on) cur = i; cls(el, 'sp' + (on ? ' ok' : run ? ' run' : ''));
      });
      q.vl.style.transform = 'scaleY(' + (cur < 0 ? 0 : cur / (SG_S.length - 1)).toFixed(3) + ')';
      var ta = eo(seg(t, .7, .74)) * (1 - seg(t, .88, .92)) * rs; tf(q.toast, 0, -50 * (1 - ta), 1, 0, ta);
      var sm = seg(t, .78, .81) * rs; tf(q.sumr, 0, 6 * (1 - sm), 1, 0, sm);
    }
  };
  /* ==== PACK4 B END ==== */
  /* ==== PACK4 C BEGIN ==== oquv: teaching-centre product */
  var OQ_L = [['09:00', 'Ingliz tili · A2', 'Aziza K.'], ['10:30', 'Matematika · 7-sinf', 'Bobur T.'], ['14:00', 'IELTS tayyorlov', 'Dilnoza R.'], ['16:00', 'Rus tili', 'Sardor M.']];
  var OQ_ST = ['AK', 'BT', 'DR', 'SM', 'NO', 'LU', 'ZA', 'JS'];
  var OQ_AB = { 2: 1, 6: 1 };
  var OQ_C = [['Aziza K.', 'Darsni boshlasak bo\'ladimi?', .2], ['Bobur T.', 'Ha, 3-mashqdan boshlaymiz', .28]];
  S.oquv = {
    label: "O'quv markazi: bugungi darslar, jonli dars va chat, o'qituvchilar nazorati, AI tahlil va to'lovlar bitta tizimda",
    dur: 13000, still: .74,
    html: function () {
      var h = '<div class="rs-glow"></div><div class="ls rs-card"><b class="tt">Bugungi darslar</b><small class="sm">O\'quv markazi · demo</small>';
      OQ_L.forEach(function (l, i) { h += '<div class="ln" style="top:' + (54 + i * 42) + 'px"><code>' + l[0] + '</code><b>' + l[1] + '</b><small>' + l[2] + '</small><em>Navbatda</em></div>'; });
      h += '</div><div class="lv"><div class="vd"><svg class="tch" width="90" height="80" viewBox="0 0 90 80"><circle cx="45" cy="26" r="16" fill="#6a6a70"/><path d="M10 80 C12 56 28 46 45 46 C62 46 78 56 80 80 Z" fill="#E9E7E2"/><path d="M45 46 L40 80 L50 80 Z" fill="#E10014"/></svg>' +
        '<em class="lb"><i></i><span>Jonli</span></em><small class="ln2">Matematika · Bobur T.</small><span class="bd">x² + 5x + 6 = 0</span>';
      OQ_ST.forEach(function (s, i) { h += '<span class="st' + (OQ_AB[i] ? ' ab' : '') + '" style="left:' + (8 + i * 32) + 'px">' + s + '</span>'; });
      h += '<div class="end">' + CHECK + '<span>Dars tugadi · yozuv saqlandi</span></div></div><div class="ch">';
      OQ_C.forEach(function (c, i) { h += '<div class="m m' + i + '"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>'; });
      h += '</div></div>';
      h += '<div class="tc rs-card"><b class="tt">O\'qituvchilar nazorati</b>';
      [['Aziza K.', 'Dars o\'tdi'], ['Bobur T.', 'Jonli dars'], ['Dilnoza R.', 'Navbatda']].forEach(function (r, i) { h += '<div class="tr" style="top:' + (38 + i * 28) + 'px"><span class="av">' + r[0].charAt(0) + '</span><b>' + r[0] + '</b><em>' + r[1] + '</em></div>'; });
      h += '</div><div class="ai rs-card"><span class="ic">AI</span><b>AI tahlil</b><span class="tx"></span></div>';
      h += '<div class="pay rs-card"><b>To\'lov · Sardor M.</b><small>Rus tili · 450 000 so\'m</small><em>Kutilmoqda</em></div>';
      return h;
    },
    init: function (r) { return { ln: $$(r, '.ls .ln'), tr: $$(r, '.tc .tr'), lb: $(r, '.lv .lb'), st: $$(r, '.lv .st'), tch: $(r, '.tch'), end: $(r, '.end'), m: $$(r, '.ch .m'), ai: $(r, '.ai'), tx: $(r, '.ai .tx'), pay: $(r, '.pay'), pe: $(r, '.pay em'), bd: $(r, '.bd') }; },
    frame: function (q, t) {
      var rs = 1 - seg(t, .93, .99), live = rs > .5;
      var on = t > .1 && t < .8 && live, over = t >= .8 && live;
      q.ln.forEach(function (el, i) {
        var a = eo(seg(t, .02 + i * .025, .08 + i * .025)) * rs; tf(el, 8 * (1 - a), 0, 1, 0, a);
        var st = i === 0 ? 'done' : i === 1 ? (over ? 'done' : on ? 'live' : '') : '';
        cls(el, 'ln' + (st ? ' ' + st : '')); txt($(el, 'em'), st === 'done' ? 'Tugadi' : st === 'live' ? 'Jonli' : 'Navbatda');
      });
      var v = eo(seg(t, .1, .16)) * rs; tf(q.tch, 0, 10 * (1 - v), 1, 0, v); op(q.bd, v);
      cls(q.lb, 'lb' + (on ? ' on' : ''));
      q.st.forEach(function (s, i) { var a = seg(t, .12 + i * .012, .14 + i * .012) * rs; tf(s, 0, 0, .7 + .3 * a, 0, a * (OQ_AB[i] ? .35 : 1)); });
      q.m.forEach(function (m, i) { var a = eo(seg(t, OQ_C[i][2], OQ_C[i][2] + .04)) * rs; tf(m, 0, 8 * (1 - a), 1, 0, a); });
      var e = seg(t, .8, .83) * rs; tf(q.end, 0, 0, 1, 0, e);
      var warn = t > .36 && live;
      q.tr.forEach(function (el, i) {
        var s = i === 0 ? 'done' : i === 1 ? (over ? 'done' : on ? 'live' : '') : (warn ? 'bad' : '');
        cls(el, 'tr' + (s ? ' ' + s : ''));
        txt($(el, 'em'), i === 0 ? 'Dars o\'tdi' : i === 1 ? (over ? 'Dars o\'tdi' : 'Jonli dars') : (warn ? 'E\'tibor kerak' : 'Navbatda'));
      });
      var ai = eo(seg(t, .42, .47)) * rs; tf(q.ai, 0, 10 * (1 - ai), 1, 0, ai);
      txt(q.tx, live ? typed('Dilnoza R. guruhida davomat pasaymoqda. Ota-onalarga eslatma tavsiya etiladi.', seg(t, .46, .58)) : '');
      var pa = eo(seg(t, .56, .61)) * rs; tf(q.pay, 0, 10 * (1 - pa), 1, 0, pa);
      var paid = t > .68 && live; txt(q.pe, paid ? 'To\'landi' : 'Kutilmoqda'); cls(q.pay, 'pay rs-card' + (paid ? ' ok' : ''));
    }
  };
  /* ==== PACK4 C END ==== */

  /* =============================== engine =============================== */
  var live = [], raf = 0, last = 0;
  function loop(now) {
    raf = 0;
    var dt = Math.min(50, now - (last || now)); last = now;
    var any = false;
    for (var i = 0; i < live.length; i++) {
      var s = live[i];
      if (s.playing && s.visible && !document.hidden) {
        any = true; s.e = (s.e + dt) % s.def.dur; s.render(s.e / s.def.dur);
      }
    }
    if (any) raf = requestAnimationFrame(loop); else last = 0;
  }
  function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
  document.addEventListener('visibilitychange', kick);

  var IO = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { var s = e.target.__rs; if (s) { s.visible = e.isIntersecting; if (s.visible) kick(); } });
  }, { rootMargin: '80px' }) : null;
  var RO = 'ResizeObserver' in window ? new ResizeObserver(function (es) {
    es.forEach(function (e) { var s = e.target.__rs; if (s) s.fit(e.contentRect.width, e.contentRect.height); });
  }) : null;

  var ICON_PAUSE = '<svg viewBox="0 0 12 12" fill="currentColor"><rect x="2" y="1" width="3" height="10" rx="1"/><rect x="7" y="1" width="3" height="10" rx="1"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 12 12" fill="currentColor"><path d="M3 1.5v9l7.5-4.5z"/></svg>';

  function mount(el, opts) {
    opts = opts || {};
    if (el.__rs) return el.__rs.api;
    var name = opts.scene || el.getAttribute('data-scene'), def = S[name];
    if (!def) { console.warn('RonnaScenes: unknown scene', name); return null; }
    el.classList.add('rn-scene');
    el.setAttribute('role', 'img'); el.setAttribute('aria-label', el.getAttribute('aria-label') || def.label);
    var stage = document.createElement('div'); stage.className = 'rs-stage s-' + name; stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = def.html(); el.appendChild(stage);
    var btn = null;
    if (opts.controls !== false) {
      btn = document.createElement('button'); btn.type = 'button'; btn.className = 'rs-pp'; el.appendChild(btn);
    }
    var refs = def.init(stage);
    var s = { def: def, e: 0, visible: !IO, playing: false, render: function (t) { s.t = t; def.frame(refs, t); },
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
  function mountAll(root) { return $$(root || document, '.rn-scene[data-scene], [data-scene].rn-scene-auto').filter(function (e) { return !e.__rs; }).map(function (e) { return mount(e); }); }

  /* =============================== BIZNES SAHNALAR (owner, 2026-12-23): real working screens for the eight main services ===============================
     Markup in normal flow inside .bz; an element with data-a="0.2" switches on at that moment (class on), CSS does the movement. Sample data only. */
  (function () {
    var IC = { cart: '<path d="M3 4h2l2.4 11h10.2L20 7.5H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="16.500" cy="19" r="1.4"/>', box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>', users: '<circle cx="9" cy="9" r="3"/><path d="M3.500 19c.6-3.200 2.800-5 5.500-5s4.900 1.800 5.500 5M16 6.200a3 3 0 0 1 0 5.600M17.500 14.500c1.700.7 2.700 2.200 3 4.500"/>', chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>', doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>', db: '<ellipse cx="12" cy="6" rx="7" ry="2.600"/><path d="M5 6v12c0 1.500 3.100 2.600 7 2.600s7-1.100 7-2.600V6M5 12c0 1.500 3.100 2.600 7 2.600s7-1.100 7-2.600"/>', srv: '<rect x="4" y="4" width="16" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="16" height="6.500" rx="1.500"/><path d="M8 7.200h.01M8 16.700h.01"/>', phone: '<rect x="7" y="2.500" width="10" height="19" rx="2.200"/><path d="M11 18.500h2"/>', web: '<rect x="3" y="4.500" width="18" height="15" rx="2"/><path d="M3 9h18"/>', pay: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 14.500h4"/>', shield: '<path d="M12 3l7 3v5c0 4.800-3 8-7 10-4-2-7-5.200-7-10V6z"/>' };
    var ic = function (n, s) { return '<svg class="bi" viewBox="0 0 24 24" width="' + (s || 14) + '" height="' + (s || 14) + '" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">' + IC[n] + '</svg>'; };
    var av = function (t, c) { return '<i class="av" style="background:' + (c || '#5E5E63') + '">' + t + '</i>'; };
    var LOGO = '<svg class="lg" viewBox="0 0 104 120" width="12" height="14"><rect width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g></svg>';
    var bar = function (t, r) { return '<div class="wb"><i></i><i></i><i></i><span>' + t + '</span>' + (r || '') + '</div>'; };
    var ok = '<em class="ok">' + CHECK + '</em>';
    // every class gets its own z- prefix, so a page's .card, .hero or .sc can never restyle these screens
    var own = function (h) { return h.replace(/class="([^"]*)"/g, function (a, c) { return 'class="' + c.split(/\s+/).map(function (n) { return n && n !== 'on' ? 'z-' + n : n; }).join(' ') + '"'; }); }, sel = function (q) { return q.replace(/\.([a-z])/g, '.z-$1'); };
    function def(label, still, html, fx, dur) {
      return { label: label, dur: dur || 10000, still: still, html: function () { return own(html + '<small class="nm">Namunaviy ma\'lumotlar</small>'); },
        init: function (r) { return { a: $$(r, '[data-a]').map(function (e) { return [e, +e.getAttribute('data-a')]; }), r: r, x: {} }; },
        frame: function (q, t) { q.a.forEach(function (p) { var on = t >= p[1] && t < .975; if (p[0].__on !== on) { p[0].__on = on; p[0].classList.toggle('on', on); } }); if (fx) fx(q, t); } };
    }
    var one = function (q, s) { return q.x[s] || (q.x[s] = $(q.r, sel(s))); };

    /* 1 AI: the support desk; the answer comes with its source, the order is found, the operator only watches */
    S.b_ai = def("Sun'iy intellekt yordamchisi mijoz savoliga hujjatdan javob topadi", .86,
      '<div class="bz win ai" style="left:8px;top:34px;width:356px;height:350px">' + bar('Mijozlar bilan aloqa', '<b class="live">Onlayn</b>') +
      '<div class="chat"><div class="who">' + av('DK', '#7A4B2A') + '<div><b>Dilshod Karimov</b><span>Telegram · buyurtma №48213</span></div></div>' +
      '<p class="m in" data-a=".04">Assalomu alaykum. Buyurtmam qachon keladi? O\'lchami to\'g\'ri kelmasa, almashtirasizmi?</p>' +
      '<p class="m typ" data-a=".16"><i></i><i></i><i></i></p>' +
      '<p class="m out" data-a=".34">Va alaykum assalom! Buyurtmangiz yo\'lda, 18:00 gacha yetkaziladi. O\'lchami to\'g\'ri kelmasa, 14 kun ichida almashtiramiz.<u>' + LOGO + ' AI yordamchi</u></p>' +
      '<p class="m in" data-a=".62">Rahmat!</p></div>' +
      '<div class="inp">Xabar yozing<b>↑</b></div></div>' +
      '<div class="bz card s1" data-a=".2" style="left:384px;top:52px;width:170px"><h6>' + ic('box') + 'Buyurtma tizimi</h6><p>№48213 <b class="tag g">Yo\'lda</b></p><small>Kuryer: 18:00 gacha</small></div>' +
      '<div class="bz card s2" data-a=".27" style="left:384px;top:150px;width:170px"><h6>' + ic('doc') + 'Manba hujjat</h6><p>Almashtirish tartibi</p><div class="ln"><i style="width:92%"></i><i class="hl" style="width:78%"></i><i class="hl" style="width:52%"></i><i style="width:84%"></i></div><small>3-band, 2-bet</small></div>' +
      '<div class="bz card s3" data-a=".46" style="left:384px;top:288px;width:170px"><h6>' + ic('shield') + 'Nazorat</h6><p class="rw">Javob manbaga mos' + ok + '</p><p class="rw">Operator ko\'radi' + ok + '</p></div>',
      function (q, t) { op(one(q, '.typ'), t > .16 && t < .34 ? 1 : 0); });

    /* 2 automation: one purchase request goes through approval, 1C and the bank by itself */
    var ST = [['Ariza', 'Xarid bo\'limi', 'NO', '#8A5A2B', .06], ["Подтверждение", 'Direktor', 'AR', '#2B5C8A', .26], ['Shartnoma', 'Yurist', 'MS', '#6B4A8A', .46], ["To'lov", 'Buxgalteriya', 'GT', '#2E7D5B', .66]];
    S.b_avto = def("Xarid arizasi tasdiqdan to'lovgacha o'zi harakatlanadi", .9,
      '<div class="bz win" style="left:6px;top:26px;width:548px;height:226px">' + bar('Xarid arizasi №118', '<b class="tag" data-a=".82" data-t>Jarayonda</b>') +
      '<div class="hd"><div><small>Yetkazib beruvchi</small><b>Ofis jihozlari, 24 dona</b></div><div><small>Summa</small><b>86 400 000 so\'m</b></div><div><small>Muddat</small><b>26-dekabr</b></div></div>' +
      '<div class="flow"><div class="rail"><i class="fill"></i></div>' + ST.map(function (s, i) { return '<div class="st" data-a="' + s[4] + '"><span class="dot">' + (i + 1) + ok + '</span><b>' + s[0] + '</b><small>' + s[1] + '</small><span class="wh" data-a="' + (s[4] + .1).toFixed(2) + '">' + av(s[2], s[3]) + ['10:12', '10:26', '11:05', '11:08'][i] + '</span></div>'; }).join('') + '</div></div>' +
      '<div class="bz paper" data-a=".1" style="left:22px;top:268px;width:168px;height:138px"><b>HISOB-FAKTURA</b><small>№118 · 23.12.2026</small><div class="tb"><span>Ish stoli</span><span>12</span><span>43 200 000</span><span>Ofis kreslosi</span><span>12</span><span>43 200 000</span></div><div class="tt">Jami <b>86 400 000</b></div><span class="sg" data-a=".5"><svg viewBox="0 0 90 30" width="74" height="26" fill="none" stroke="#1D4FD7" stroke-width="2" stroke-linecap="round"><path d="M4 22c8-18 14-20 14-8s-6 12-2 6 10-14 14-8-2 12 4 6 8-10 12-4 0 8 6 4 10-8 34-10"/></svg></span></div>' +
      '<div class="bz card lst" style="left:208px;top:268px;width:346px;height:138px"><h6>Ulangan tizimlar</h6>' +
      [['1C: Buxgalteriya', 'Hujjat yaratildi', .54, '#F2C200', '1C'], ['Bank-klient', "To'lov topshirig'i yuborildi", .74, '#157F3C', 'B'], ['Telegram', 'Mas\'ullarga xabar berildi', .84, '#2AA1DA', 'T']].map(function (r) { return '<div class="ig" data-a="' + r[2] + '"><i style="background:' + r[3] + '">' + r[4] + '</i><b>' + r[0] + '</b><span>' + r[1] + '</span>' + ok + '</div>'; }).join('') + '</div>',
      function (q, t) { one(q, '.fill').style.transform = 'scaleX(' + (eio(seg(t, .16, .28)) / 3 + eio(seg(t, .36, .48)) / 3 + eio(seg(t, .56, .68)) / 3).toFixed(3) + ')'; txt(one(q, '[data-t]'), t >= .82 && t < .975 ? 'Yakunlandi' : 'Jarayonda'); });

    /* 3 mobile: a real delivery app: map with streets and the courier; behind it the catalogue */
    var food = [['#C8662B', '#F3C98B'], ['#7C9A3E', '#DDE8B4'], ['#B23A2E', '#F2B8A0'], ['#D9A441', '#FBE7B5']];
    S.b_mobil = def("Yetkazib berish ilovasi: katalog, to'lov va xaritada kuryer", .8,
      '<div class="bz ph back" style="left:64px;top:34px"><div class="sc"><div class="sb">9:41<i></i></div><h5>Katalog</h5><div class="srch">Taom yoki restoran</div><div class="fd">' + food.map(function (c, i) { return '<div><svg viewBox="0 0 80 56"><rect width="80" height="56" rx="9" fill="' + c[1] + '"/><ellipse cx="40" cy="32" rx="26" ry="15" fill="#fff"/><ellipse cx="40" cy="30" rx="19" ry="10" fill="' + c[0] + '"/><path d="M28 29c5-7 9 4 13-2s8 1 10-1" stroke="' + c[1] + '" stroke-width="3" fill="none" stroke-linecap="round"/></svg><b>' + ['Osh', 'Salat', "Sho'rva", 'Somsa'][i] + '</b><small>' + ['38 000', '24 000', '32 000', '12 000'][i] + ' so\'m</small></div>'; }).join('') + '</div></div></div>' +
      '<div class="bz ph front" style="left:258px;top:10px"><div class="sc"><div class="map"><svg viewBox="0 0 196 230" width="196" height="230"><rect width="196" height="230" fill="#E8EDE4"/><path d="M0 150c40-14 60 20 110 6s60-30 90-22v96H0z" fill="#CFE3EE"/><rect x="118" y="20" width="60" height="44" rx="6" fill="#CFE3C4"/><g stroke="#fff" stroke-width="9" fill="none"><path d="M-5 40h210M-5 98h210M46-5v150M108-5v160M160 60v90"/></g><g stroke="#fff" stroke-width="5" fill="none"><path d="M-5 70h110M76 40v60M-5 125h50M130 98v50"/></g><g fill="#DAD9D2"><rect x="6" y="48" width="32" height="16" rx="3"/><rect x="54" y="48" width="16" height="44" rx="3"/><rect x="84" y="48" width="17" height="42" rx="3"/><rect x="6" y="8" width="32" height="24" rx="3"/><rect x="55" y="8" width="44" height="24" rx="3"/><rect x="116" y="74" width="36" height="16" rx="3"/></g><path class="rt0" d="M46 120V98H108V40H160" fill="none" stroke="#E1001433" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="rt1" d="M46 120V98H108V40H160" fill="none" stroke="#E10014" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><g class="pin"><circle cx="160" cy="40" r="9" fill="#0B0B0C"/><circle cx="160" cy="40" r="3.500" fill="#fff"/></g><circle class="kur" r="9" fill="#E10014" stroke="#fff" stroke-width="3"/></svg></div>' +
      '<div class="sb">9:41<i></i></div><div class="sheet"><div class="eta"><b class="mn">18 daqiqa</b><span class="tag g">Yo\'lda</span></div><small>Amir Temur ko\'chasi, 42-uy</small><div class="pr"><i></i></div><div class="cr">' + av('BR', '#2B5C8A') + '<div><b>Bekzod R.</b><small>Kuryer · 4,9</small></div><u>Qo\'ng\'iroq</u></div><div class="btn">Buyurtma tafsilotlari</div></div></div></div>' +
      '<div class="bz card toast" data-a=".12" style="left:410px;top:158px;width:148px"><h6>' + ic('pay') + "To'lov qabul qilindi</h6><small>106 000 so'm · karta</small></div>",
      function (q, t) { var k = eio(seg(t, .16, .88)), p = one(q, '.rt1'), n = p.getTotalLength ? p.getTotalLength() : 1; p.style.strokeDashoffset = 1 - k; var z = p.getPointAtLength(n * k), c = one(q, '.kur'); c.setAttribute('cx', z.x); c.setAttribute('cy', z.y); txt(one(q, '.mn'), Math.max(2, Math.round(18 - 16 * k)) + ' daqiqa'); one(q, '.pr i').style.transform = 'scaleX(' + (.15 + .85 * k).toFixed(3) + ')'; });

    /* 4 web: an online shop on a laptop, with real products */
    var sofa = '<svg viewBox="0 0 120 80"><path d="M18 62v7M102 62v7" stroke="#6B4A2B" stroke-width="4"/><rect x="14" y="22" width="92" height="30" rx="9" fill="C1"/><rect x="6" y="34" width="18" height="29" rx="8" fill="C2"/><rect x="96" y="34" width="18" height="29" rx="8" fill="C2"/><rect x="20" y="43" width="80" height="19" rx="6" fill="C3"/><path d="M60 44v17" stroke="C2" stroke-width="2"/></svg>';
    var col = function (a, b, c) { return sofa.replace(/C1/g, a).replace(/C2/g, b).replace(/C3/g, c); };
    var chair = '<svg viewBox="0 0 120 80"><path d="M42 52l-7 24M78 52l7 24M46 52l2 20M74 52l-2 20" stroke="#8A5A2B" stroke-width="4" stroke-linecap="round"/><path d="M38 12q22-10 44 0l-3 30H41z" fill="#C9B79C"/><rect x="34" y="40" width="52" height="13" rx="6" fill="#B29D7F"/></svg>';
    var lamp = '<svg viewBox="0 0 120 80"><path d="M60 34v36" stroke="#3A3A3E" stroke-width="3.500"/><ellipse cx="60" cy="72" rx="17" ry="4" fill="#3A3A3E"/><path d="M46 8h28l11 28H35z" fill="#EAC36B"/><path d="M35 36h50l6 26H29z" fill="#EAC36B" opacity=".22"/></svg>';
    var shelf = '<svg viewBox="0 0 120 80"><g fill="#A97C50"><rect x="24" y="8" width="5" height="66"/><rect x="91" y="8" width="5" height="66"/><rect x="24" y="8" width="72" height="5"/><rect x="24" y="30" width="72" height="4"/><rect x="24" y="51" width="72" height="4"/><rect x="24" y="70" width="72" height="4"/></g><g><rect x="33" y="16" width="6" height="14" fill="#7A2B2B"/><rect x="41" y="18" width="5" height="12" fill="#2B5C8A"/><rect x="48" y="15" width="6" height="15" fill="#D8C9A8"/><circle cx="80" cy="25" r="5" fill="#5E8A4A"/><rect x="60" y="40" width="22" height="11" rx="2" fill="#E4DCCB"/><rect x="34" y="60" width="30" height="10" rx="2" fill="#CBB48E"/></g></svg>';
    S.b_veb = def("Onlayn do'kon: katalog, savat va buyurtma", .74,
      "<div class=\"bz lap\" style=\"left:4px;top:26px;width:552px\"><div class=\"scr\"><div class=\"site\"><div class=\"nav\"><b>Uy va Ofis</b><span>Katalog</span><span>Loyihalar</span><span>Доставка</span><span>Контакты</span><u class=\"ct\">" + ic('cart', 15) + '<i>2</i></u></div>' +
      '<div class="hero"><div><small>Yangi kolleksiya</small><h4>Ish va dam olish uchun mebel</h4><p>Bepul yetkazish va o\'rnatish</p><span class="btn">Katalogni ko\'rish</span></div><div class="big">' + col('#A8443C', '#8E3630', '#B9534A') + '</div></div>' +
      '<div class="gr">' + [[lamp, 'Torsher', '890 000'], [chair, 'Kreslo', '1 450 000'], [shelf, 'Javon', '2 100 000'], [col('#5E7382', '#4A5C69', '#6E8595'), 'Divan', '6 900 000']].map(function (p, i) { return '<div class="pd' + (i === 1 ? ' pk' : '') + '"><div class="im">' + p[0] + '</div><b>' + p[1] + '</b><small>' + p[2] + ' so\'m</small><span class="add">' + (i === 1 ? '<em>Savatga</em>' : 'Savatga') + '</span></div>'; }).join('') + '</div></div></div><div class="base"></div></div>' +
      '<div class="bz card toast tz" style="left:398px;top:8px;width:158px"><h6>' + ok + 'Savatga qo\'shildi</h6><small>Kreslo · 1 450 000 so\'m</small></div>' +
      '<svg class="bz cur" viewBox="0 0 20 24" width="20" height="24" style="left:0;top:0"><path d="M3 2l14 11-6.500 1 3.500 7-3 1.400-3.400-7L3 20z" fill="#0B0B0C" stroke="#fff" stroke-width="1.500"/></svg>',
      function (q, t) { var k = track([[0, 420, 330, 0], [.12, 380, 300, 1], [.36, 205, 337, 1], [.52, 205, 337, 1], [.7, 330, 250, 1], [.9, 420, 330, 0], [1, 420, 330, 0]], t); tf(one(q, '.cur'), k[1], k[2], 1 - .2 * pulse(t, .42, .47), 0, k[3]); var on = t > .45 && t < .975; one(q, '.pk').classList.toggle('on', on); txt(one(q, '.add em'), on ? "Qo'shildi" : 'Savatga'); txt(one(q, '.ct i'), on ? '3' : '2'); one(q, '.toast').classList.toggle('on', t > .48 && t < .68); });

    /* 5 backend: how requests travel: clients -> API -> services -> database, with a live log */
    var node = function (x, y, w, i, b, s, c) { return '<div class="bz nd ' + (c || '') + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px">' + ic(i, 17) + '<div><b>' + b + '</b><small>' + s + '</small></div></div>'; };
    var P5 = ['M126 66H168C188 66 188 118 208 118', 'M126 122H208', 'M126 178H168C188 178 188 126 208 126', 'M338 110C360 110 360 62 382 62', 'M338 122H382', 'M338 134C360 134 360 182 382 182'];
    S.b_backend = def("Server qismi: so'rovlar API orqali xizmatlarga va ma'lumotlar bazasiga boradi", .8,
      '<svg class="bz wr" style="left:0;top:0" width="560" height="260" viewBox="0 0 560 260">' + P5.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '<path d="M466 206V226"/>' + P5.map(function (d, i) { return '<circle class="pk" data-p="' + i + '" r="4"/>'; }).join('') + '</svg>' +
      node(4, 40, 122, 'web', 'Web-sayt', "Клиенты") + node(4, 96, 122, 'phone', "Мобильное приложение", 'iOS, Android') + node(4, 152, 122, 'chart', '1C, bank', 'Tashqi tizimlar') +
      '<div class="bz nd api" style="left:208px;top:74px;width:130px"><b>API</b><small>Yagona kirish nuqtasi</small><hr><small class="l">' + ic('shield', 12) + 'Avtorizatsiya</small><small class="l">' + ic('chart', 12) + 'Yuklama nazorati</small></div>' +
      node(382, 36, 172, 'cart', 'Buyurtmalar xizmati', '3 nusxa ishlayapti') + node(382, 96, 172, 'pay', "To'lovlar xizmati", '3 nusxa ishlayapti') + node(382, 156, 172, 'box', 'Ombor xizmati', '2 nusxa ishlayapti') +
      '<div class="bz win log" style="left:4px;top:226px;width:356px;height:166px">' + bar("So'rovlar jurnali", '<b class="live">Jonli</b>') + '<div class="lg2">' + [['POST', '/orders', '201', '38 ms'], ['GET', '/stock/2140', '200', '12 ms'], ['POST', '/payments', '201', '64 ms'], ['GET', '/orders/48213', '200', '9 ms'], ['PUT', '/stock/2140', '200', '21 ms']].map(function (r, i) { return '<div data-a="' + (.08 + i * .15).toFixed(2) + '"><b>' + r[0] + '</b><span>' + r[1] + '</span><i>' + r[2] + '</i><u>' + r[3] + '</u></div>'; }).join('') + '</div></div>' +
      '<div class="bz nd dbn" style="left:382px;top:226px;width:172px;height:166px"><div class="dh">' + ic('db', 26) + '<div><b>PostgreSQL</b><small>Asosiy baza</small></div></div><p class="rw">Zaxira nusxa' + ok + '</p><p class="rw">Replikatsiya' + ok + '</p><p class="rw">Shifrlash' + ok + '</p></div>',
      function (q, t) { if (!q.p) { q.p = $$(q.r, '.z-wr path').slice(0, 6); q.c = $$(q.r, '.z-pk'); q.n = q.p.map(function (p) { return p.getTotalLength(); }); } q.c.forEach(function (c, i) { var k = (t * 5 + i * .37) % 1, z = q.p[i].getPointAtLength(q.n[i] * k); c.setAttribute('cx', z.x); c.setAttribute('cy', z.y); c.style.opacity = Math.min(1, k * 6, (1 - k) * 6); }); });

    /* 6 devops: monitoring wall and a release without stopping */
    var area = function (seed, h, amp) { var p = []; for (var i = 0; i <= 40; i++) p.push([i * 7.5, h - amp * (.45 + .22 * Math.sin(i * .5 + seed) + .16 * Math.sin(i * 1.3 + seed * 2) + .1 * Math.sin(i * 2.9))]); return p; };
    var L6 = area(1, 92, 88).map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('');
    S.b_infra = def("Infratuzilma nazorati va to'xtovsiz yangilanish", .84,
      '<div class="bz win" style="left:6px;top:24px;width:548px;height:232px">' + bar('Infratuzilma holati', '<b class="live">Barcha tizimlar ishlayapti</b>') + '<div class="mon"><div class="gh"><div class="lb"><b>So\'rovlar soni</b><small>oxirgi 1 soat</small></div><svg viewBox="0 0 300 96" width="318" height="104" preserveAspectRatio="none"><g stroke="var(--rs-line)" stroke-width="1"><path d="M0 24H300M0 48H300M0 72H300"/></g><path d="' + L6 + 'L300 96L0 96Z" fill="#E10014" opacity=".13"/><path class="gl" d="' + L6 + '" fill="none" stroke="#E10014" stroke-width="2.200" pathLength="1" stroke-dasharray="1"/></svg><div class="k3"><span><small>Protsessor</small><b>42%</b></span><span><small>Xotira</small><b>61%</b></span><span><small>Javob vaqti</small><b>48 ms</b></span></div></div>' +
      '<div class="sv">' + [['web-01', 38], ['web-02', 41], ['api-01', 56], ['db-01', 63]].map(function (s) { return '<div>' + ic('srv', 16) + '<b>' + s[0] + '</b><span><i style="width:' + s[1] + '%"></i></span><em></em></div>'; }).join('') + '</div></div></div>' +
      '<div class="bz card rel" style="left:6px;top:272px;width:548px;height:120px"><h6>Yangilanish 2.4.1 <span class="tag" data-t>Bajarilmoqda</span></h6><div class="pl">' + [["Kod tekshiruvi", '1 daq 12 s', .1], ['Avtomatik testlar', '318 ta test', .28], ["Безопасность", 'zaiflik topilmadi', .46], ['Sinov muhiti', 'tasdiqlandi', .62], ['Ishga tushirish', "to'xtovsiz", .78]].map(function (s) { return '<div data-a="' + s[2] + '">' + ok + '<b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join('') + '</div></div>',
      function (q, t) { one(q, '.gl').style.strokeDashoffset = 1 - eio(seg(t, 0, .4)); txt(one(q, '[data-t]'), t > .78 && t < .975 ? 'Ishga tushdi' : 'Bajarilmoqda'); one(q, '[data-t]').classList.toggle('z-g', t > .78 && t < .975); });

    /* 7 ERP / CRM: sales, stock and money in one working window */
    S.b_tizim = def("ERP va CRM: savdo, ombor va moliya bitta oynada", .8,
      '<div class="bz win erp" style="left:4px;top:22px;width:552px;height:378px"><div class="sd">' + LOGO + [['chart', 1], ['cart'], ['box'], ['users'], ['doc'], ['bell']].map(function (i) { return '<span class="' + (i[1] ? 'on' : '') + '">' + ic(i[0], 16) + '</span>'; }).join('') + "</div><div class=\"mn2\"><div class=\"tp\"><div><b>Торговля</b><small>Dekabr, 2026</small></div><span>Barcha filiallar</span><u>+ Yangi buyurtma</u></div>" +
      '<div class="kp"><div><small>Tushum</small><b class="v1">1 284 mln</b></div><div><small>Buyurtmalar</small><b class="v2">342</b></div><div><small>Qarzdorlik</small><b>96 mln</b></div></div>' +
      '<div class="tbl"><div class="th"><span>Mijoz</span><span>Mas\'ul</span><span>Summa</span><span>Holat</span></div>' +
      '<div class="tr new" data-a=".34"><span>Savdo tarmog\'i</span><span>Malika S.</span><span>48 200 000</span><span><b class="tag r">Yangi</b></span></div>' +
      [["Qurilish kompaniyasi", 'Jasur T.', '126 000 000', 'Shartnoma', ''], ["Oziq-ovqat do'koni", 'Malika S.', '34 500 000', "To'landi", 'g'], ["Tikuv fabrikasi", 'Otabek N.', '87 300 000', "Yo'lda", '']].map(function (r) { return '<div class="tr"><span>' + r[0] + '</span><span>' + r[1] + '</span><span>' + r[2] + '</span><span><b class="tag ' + r[4] + '">' + r[3] + '</b></span></div>'; }).join('') + '</div>' +
      '<div class="bt"><div class="bx"><h6>Ombor qoldig\'i</h6>' + [['Sement M400', 78, 1], ['Armatura 12 mm', 54, 2], ["G'isht", 18, 3]].map(function (r) { return '<p><span>' + r[0] + '</span><i><u class="w' + r[2] + '" style="width:' + r[1] + '%"></u></i></p>'; }).join('') + '</div><div class="bx"><h6>Haftalik tushum</h6><div class="wk">' + [44, 62, 51, 78, 66, 92, 58].map(function (h, i) { return '<i style="height:' + h + '%"' + (i === 5 ? ' class="x"' : '') + '></i>'; }).join('') + '</div></div></div></div></div>' +
      '<div class="bz card toast tz" style="left:356px;top:4px;width:200px"><h6>' + ic('bell') + 'G\'isht qoldig\'i kam</h6><small>Yetkazib beruvchiga buyurtma tayyorlandi</small></div>',
      function (q, t) { var k = eo(seg(t, .34, .46)) * (t < .975 ? 1 : 0); txt(one(q, '.v1'), fmt(1236 + 48 * k) + ' mln'); txt(one(q, '.v2'), String(Math.round(341 + k))); one(q, '.toast').classList.toggle('on', t > .52 && t < .74); });

    /* 8 startup: the same screen as a sketch and as a finished product; the line reveals the result */
    var scr = function (w) { return '<div class="sc ' + (w ? 'wf' : 'fn') + '"><div class="sb">9:41<i></i></div><div class="h">' + (w ? '<i class="b1"></i><i class="b2"></i>' : '<small>Salom, Nodira</small><b>Bugungi darslar</b>') + '</div><div class="bn">' + (w ? '<i class="x"></i>' : '<b>Ingliz tili</b><small>14:00 · 45 daqiqa</small><u>Darsga kirish</u><svg viewBox="0 0 70 70" width="66" height="66"><circle cx="35" cy="35" r="29" fill="none" stroke="#ffffff40" stroke-width="7"/><circle cx="35" cy="35" r="29" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="124 200" stroke-linecap="round" transform="rotate(-90 35 35)"/><text x="35" y="40" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">68%</text></svg>') + '</div>' + [['Matematika', '16:00', '#2B5C8A'], ['Fizika', '17:30', '#157F3C'], ['Dasturlash', '19:00', '#8A5A2B']].map(function (r) { return '<div class="r">' + (w ? '<i class="q"></i><i class="b1"></i><i class="b2"></i>' : '<i class="q" style="background:' + r[2] + '">' + r[0][0] + '</i><div><b>' + r[0] + '</b><small>' + r[1] + '</small></div>') + '</div>'; }).join('') + '<div class="tb2">' + (w ? '<i></i><i></i><i></i>' : ic('web', 16) + ic('chart', 16) + ic('users', 16)) + '</div></div>'; };
    S.b_startap = def("G'oyadan tayyor mahsulotgacha: eskiz va tayyor ilova", .66,
      '<div class="bz ph big" style="left:26px;top:10px">' + scr(1) + '<div class="rv">' + scr(0) + '</div><i class="lnr"></i></div>' +
      '<div class="bz rm" style="left:270px;top:40px;width:284px">' + [['Tahlil', 'Bozor, foydalanuvchi, talablar', .04], ['Prototip', "Sinab ko'riladigan dizayn", .2], ['MVP', 'Asosiy funksiyalar bilan birinchi versiya', .4], ['Ishga tushirish', 'App Store, Google Play, veb', .6], ['Rivojlantirish', "O'lchaymiz va yangilaymiz", .78]].map(function (s, i) { return '<div class="p" data-a="' + s[2] + '"><span>' + (i + 1) + ok + '</span><div><b>' + s[0] + '</b><small>' + s[1] + '</small></div></div>'; }).join('') + '</div>',
      function (q, t) { var k = eio(seg(t, .16, .62)) * (1 - eio(seg(t, .955, 1))); one(q, '.rv').style.clipPath = 'inset(0 ' + (100 - 100 * k).toFixed(2) + '% 0 0)'; var l = one(q, '.lnr'); l.style.left = (100 * k).toFixed(2) + '%'; l.style.opacity = k > .01 && k < .99 ? 1 : 0; });
  })();

  window.RonnaScenes = { mount: mount, mountAll: mountAll, names: Object.keys(S), version: '1.2.0' };
  try { window.dispatchEvent(new CustomEvent('ronna:scenes-ready', { detail: window.RonnaScenes })); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mountAll(); });
  else mountAll();
})();
