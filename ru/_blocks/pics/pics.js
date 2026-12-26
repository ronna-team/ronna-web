/* Ronna category pictures (Blender). Keys: catalog group id, or ai-<direction>. Paths are relative to this file. */
(function () {
  var base = (document.currentScript && document.currentScript.src || '').replace(/pics\.js(\?.*)?$/, '');
  var P = {
    "ai-llm": {
      "src": "ai-llm.webp",
      "src800": "ai-llm-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Shisha shar ichida porlayotgan qizil neyron yadro va tugunlar to'ri"
    },
    "ai-robot": {
      "src": "ai-robot.webp",
      "src800": "ai-robot-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Inson qo'li va androyd qo'li bitta porlayotgan chipga tegmoqda"
    },
    "ai": {
      "src": "ai.webp",
      "src800": "ai-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Sun'iy intellekt: inson va robot birga ishlaydi",
      "srcLight": "ai-light.webp",
      "src800Light": "ai-light-800.webp"
    },
    "audit": {
      "src": "audit.webp",
      "src800": "audit-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot qo'li bino maketi oldida lupa tutib, qizil qavatni topmoqda",
      "srcLight": "audit-light.webp",
      "src800Light": "audit-light-800.webp"
    },
    "avto": {
      "src": "avto.webp",
      "src800": "avto-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot qo'li konveyerdagi hujjatlarga muhr bosmoqda",
      "srcLight": "avto-light.webp",
      "src800Light": "avto-light-800.webp"
    },
    "backend": {
      "src": "backend.webp",
      "src800": "backend-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot qo'li server bloki ustidagi qizil yadroni boshqarmoqda",
      "srcLight": "backend-light.webp",
      "src800Light": "backend-light-800.webp"
    },
    "boshqa": {
      "src": "boshqa.webp",
      "src800": "boshqa-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Ichida qizil tola porlayotgan shisha lampochka"
    },
    "davlat": {
      "src": "davlat.webp",
      "src800": "davlat-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Ustunli shisha bino, ichidan iliq yorug'lik"
    },
    "dizayn": {
      "src": "dizayn.webp",
      "src800": "dizayn-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot qo'li havoda chizgan qizil nur chizig'i ekranga aylanmoqda",
      "srcLight": "dizayn-light.webp",
      "src800Light": "dizayn-light-800.webp"
    },
    "fin": {
      "src": "fin.webp",
      "src800": "fin-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Seyf eshigi, bank kartasi va tangalar"
    },
    "infra": {
      "src": "infra.webp",
      "src800": "infra-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot qo'lidagi nur halqasi kunduz ham, tun ham yonib turibdi",
      "srcLight": "infra-light.webp",
      "src800Light": "infra-light-800.webp"
    },
    "log": {
      "src": "log.webp",
      "src800": "log-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Qorong'i shahar xaritasida yuk mashinasi va qizil yo'nalish"
    },
    "mahsulot": {
      "src": "mahsulot.webp",
      "src800": "mahsulot-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Shisha vitrinada noutbuk va telefon"
    },
    "malumot": {
      "src": "malumot.webp",
      "src800": "malumot-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot barmog'i ustunli diagrammaning eng baland qizil ustunini ko'tarmoqda",
      "srcLight": "malumot-light.webp",
      "src800Light": "malumot-light-800.webp"
    },
    "market": {
      "src": "market.webp",
      "src800": "market-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Bitta platformada ko'plab kichik do'konlar"
    },
    "media": {
      "src": "media.webp",
      "src800": "media-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Kamera obyektividan yorug' kadrlar oqimi chiqmoqda",
      "srcLight": "media-light.webp",
      "src800Light": "media-light-800.webp"
    },
    "mobil": {
      "src": "mobil.webp",
      "src800": "mobil-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot kafti ustida porlayotgan telefon ekrani",
      "srcLight": "mobil-light.webp",
      "src800Light": "mobil-light-800.webp"
    },
    "qurilma": {
      "src": "qurilma.webp",
      "src800": "qurilma-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot qo'lidagi sensordan qurilmaga qizil signal to'lqinlari bormoqda",
      "srcLight": "qurilma-light.webp",
      "src800Light": "qurilma-light-800.webp"
    },
    "sifat": {
      "src": "sifat.webp",
      "src800": "sifat-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot barmog'i planshetga tegmoqda, ustida qizil belgi",
      "srcLight": "sifat-light.webp",
      "src800Light": "sifat-light-800.webp"
    },
    "startap": {
      "src": "startap.webp",
      "src800": "startap-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot kaftida qizil tolasi porlayotgan lampochka: g'oya",
      "srcLight": "startap-light.webp",
      "src800Light": "startap-light-800.webp"
    },
    "tizim": {
      "src": "tizim.webp",
      "src800": "tizim-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot barmog'i odamlar, ombor va hisobotni bog'lagan taxtadagi qizil tugmani bosmoqda",
      "srcLight": "tizim-light.webp",
      "src800Light": "tizim-light-800.webp"
    },
    "veb": {
      "src": "veb.webp",
      "src800": "veb-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot qo'li sayt oynasiga yangi blokni joylamoqda",
      "srcLight": "veb-light.webp",
      "src800Light": "veb-light-800.webp"
    },
    "xavfsizlik": {
      "src": "xavfsizlik.webp",
      "src800": "xavfsizlik-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Robot qo'li qizil yadroni yopgan shisha gumbazni ushlab turibdi",
      "srcLight": "xavfsizlik-light.webp",
      "src800Light": "xavfsizlik-light-800.webp"
    },
    "yetkazish": {
      "src": "yetkazish.webp",
      "src800": "yetkazish-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Kuryer qutisi ustida qizil manzil belgisi"
    },
    "yordam": {
      "src": "yordam.webp",
      "src800": "yordam-800.webp",
      "w": 1600,
      "h": 1000,
      "alt": "Inson qo'li androyd kaftiga suyanib turibdi",
      "srcLight": "yordam-light.webp",
      "src800Light": "yordam-light-800.webp"
    }
  };
  Object.keys(P).forEach(function (k) { ['src', 'src800', 'srcLight', 'src800Light'].forEach(function (f) { if (P[k][f]) P[k][f] = base + P[k][f]; }); });
  window.RonnaPics = P;
  try { window.dispatchEvent(new CustomEvent('ronna:pics-ready', { detail: P })); } catch (e) {}
})();
