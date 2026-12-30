/* Ronna block: pages/products. The company's own products, between the services and the order form. Nothing is shown, in the page or in the menu, while there is no product.
   RonnaProducts.list = [{ name, text, url, image }]; the admin panel will fill it (GET /api/public/site). Address with ?products=sample shows a labelled sample. Look: products.css (pd-) */
(function () {
  'use strict';
  var esc = function (s) { return String(s || '').replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var P = window.RonnaProducts = { id: 'mahsulotlar', name: 'Mahsulotlar', list: [] }, sample = new URLSearchParams(location.search).get('products');
  if (sample) for (var i = 0; i < (sample === 'sample' ? 1 : Math.min(+sample || 1, 6)); i++) P.list.push({ sample: true, name: 'Mahsulot nomi', text: 'Mahsulot nima qilishi shu yerda bir-ikki jumlada yoziladi.', url: '#' + P.id, image: './_blocks/pics/product-sample.webp' });
  P.section = function (arrow) {
    if (!P.list.length) return null;
    var s = document.createElement('section'); s.id = P.id; s.className = 'pd'; s.setAttribute('aria-labelledby', 'pd-h');
    s.innerHTML = '<h2 id="pd-h">' + P.name + '</h2><div class="pd-l">' + P.list.map(function (p) {
      return '<article class="pd-i' + (p.image ? '' : ' pd-x') + '">' + (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" width="1600" height="1000" loading="lazy" decoding="async">' : '') + '<div>' + (p.sample ? '<small>Namuna</small>' : '') + '<h3>' + esc(p.name) + '</h3><p>' + esc(p.text) + '</p>'
        + (/^(https:\/\/|#|\.?\/)/.test(p.url || '') ? '<a class="rn-btn rn-btn--primary" href="' + esc(p.url) + '">Batafsil ' + arrow + '</a>' : '') + '</div></article>';
    }).join('') + '</div>';
    return s;
  };
})();
