/* Ronna block: service-types/request-form. The order form at the end of a service page. The product the visitor looked at is already chosen.
   RonnaTur.ariza.manzil = '' : nothing is sent anywhere yet. The address of the admin server goes here (one place, without a path); the form of the contact page uses it too. */
(function () {
  'use strict';
  var U = window.RonnaUI, T = window.RonnaTur = window.RonnaTur || {}, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var A = T.ariza = { manzil: '', mount: mount, tanla: tanla }, host, f, nom = '';
  // o.xabar: a field for a few words of their own, on the contact page only. o.xizmat: the page of which service it is, by its name in the address
  function mount(h, R, o) {
    o = o || {}; var xabar = o.xabar; host = h; h.classList.add('u-ui'); h.innerHTML = "<div class=\"tu-amt\"><h2 id=\"tu-ah\">Don't wait for tomorrow, start today.</h2><p>Leave your contact details and we will get in touch.</p></div><form novalidate>" +
      '<div class="a-2">' + U.ism('tu-1') + U.aloqa('tu-2') + (xabar ? U.field({ nom: "Your message (optional)", inp: "<textarea name=\"xabar\" rows=\"3\" maxlength=\"2000\" placeholder=\"Tell us what you need\"></textarea>" }) : '') + "</div><button class=\"u-t kt\" type=\"submit\">Send " + U.svg('ok', 'o m') + '</button><p class="tu-xb" role="status"></p></form>';
    f = h.querySelector('form'); var tek = U.bog(f); yoz(R[0]);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = tek(); if (bad) { bad.focus(); return; }
      var x = f.querySelector('.tu-xb'); if (!A.manzil) { x.textContent = "This is a sample: the form is not connected yet, nothing was sent."; U.xabar({ tur: 'ogoh', nom: "This is a sample", matn: "The form is not connected yet, nothing was sent." }); return; }
      fetch(A.manzil + '/api/public/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nima: nom, xizmat: o.xizmat || '', ism: f.ism.value.trim(), tur: ['telefon', 'telegram', 'whatsapp', 'email', 'boshqa'][[].findIndex.call(f.querySelectorAll('[name=tur]'), function (r) { return r.checked; })], aloqa: f.aloqa.value.trim(), xabar: f.xabar ? f.xabar.value.trim() : '', til: document.documentElement.lang }) }).then(function (r) { if (!r.ok) throw 0; x.textContent = "Request sent. We will contact you."; U.xabar({ tur: 'yaxshi', nom: "Request sent", matn: "We will contact you." }); }).catch(function () { x.textContent = "Not sent. Check your internet and press again."; U.xabar({ tur: 'xato', nom: "Not sent", matn: "Check your internet and press again." }); });
    });
  }
  function yoz(s) { nom = s; }   // the kind the visitor was looking at goes with the order
  // chosen from outside: a product of the page, or a name from the "boshqa tizimlar" list (then it becomes a choice of its own)
  function tanla(s) {
    if (f) yoz(s);
  }
})();
