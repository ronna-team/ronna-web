/* Ronna block: service-types/request-form. The order form at the end of a service page. The product the visitor looked at is already chosen.
   RonnaTur.ariza.manzil = '' : nothing is sent anywhere yet. When the owner gives an address, set it here (one place) and the form posts JSON to it. */
(function () {
  'use strict';
  var U = window.RonnaUI, T = window.RonnaTur = window.RonnaTur || {}, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var A = T.ariza = { manzil: '', mount: mount, tanla: tanla }, host, f, nom = '';
  function mount(h, R) {
    host = h; h.classList.add('u-ui'); h.innerHTML = "<div class=\"tu-amt\"><h2 id=\"tu-ah\">Don't wait for tomorrow, start today.</h2><p>Leave your contact details and we will get in touch.</p></div><form novalidate>" +
      '<div class="a-2">' + U.ism('tu-1') + U.aloqa('tu-2') + "</div><button class=\"u-t kt\" type=\"submit\">Send " + U.svg('ok', 'o m') + '</button><p class="tu-xb" role="status"></p></form>';
    f = h.querySelector('form'); var tek = U.bog(f); yoz(R[0] || "Other");
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = tek(); if (bad) { bad.focus(); return; }
      var x = f.querySelector('.tu-xb'); if (!A.manzil) { x.textContent = "This is a sample: the form is not connected yet, nothing was sent."; U.xabar({ tur: 'ogoh', nom: "This is a sample", matn: "The form is not connected yet, nothing was sent." }); return; }
      fetch(A.manzil, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nima: nom, ism: f.ism.value, tur: f.tur.value, aloqa: f.aloqa.value }) }).then(function (r) { if (!r.ok) throw 0; x.textContent = "Request sent. We will contact you."; U.xabar({ tur: 'yaxshi', nom: "Request sent", matn: "We will contact you." }); }).catch(function () { x.textContent = "Not sent. Check your internet and press again."; U.xabar({ tur: 'xato', nom: "Not sent", matn: "Check your internet and press again." }); });
    });
  }
  function yoz(s) { nom = s; }   // the kind the visitor was looking at goes with the order
  // chosen from outside: a product of the page, or a name from the "boshqa tizimlar" list (then it becomes a choice of its own)
  function tanla(s) {
    if (f) yoz(s);
  }
})();
