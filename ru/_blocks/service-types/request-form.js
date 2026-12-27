/* Ronna block: service-types/request-form. The order form at the end of a service page. The product the visitor looked at is already chosen.
   Sending, and Google reCAPTCHA before it: shared/send-request.js. */
(function () {
  'use strict';
  var U = window.RonnaUI, T = window.RonnaTur = window.RonnaTur || {}, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  T.ariza = { mount: mount, tanla: tanla }; var host, f, nom = '';
  // o.xabar: a field for a few words of their own, on the contact page only
  function mount(h, R, o) {
    host = h; h.classList.add('u-ui'); h.innerHTML = "<div class=\"tu-amt\"><h2 id=\"tu-ah\">Не ждите завтра, начните сегодня.</h2><p>Оставьте контакты, и мы свяжемся с вами.</p></div><form novalidate>" +
      '<div class="a-2">' + U.ism('tu-1') + U.aloqa('tu-2') + (o && o.xabar ? U.field({ nom: "Ваше сообщение (необязательно)", inp: "<textarea name=\"xabar\" rows=\"3\" maxlength=\"2000\" placeholder=\"Напишите, что вам нужно\"></textarea>" }) : '') + "</div><button class=\"u-t kt\" type=\"submit\">Отправить " + U.svg('ok', 'o m') + '</button><p class="tu-xb" role="status"></p></form>';
    f = h.querySelector('form'); var tek = U.bog(f); yoz(R[0]); window.RonnaRequest.guard(f);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = tek(); if (bad) { bad.focus(); return; }
      window.RonnaRequest.send(f, f.querySelector('.tu-xb'), { service: nom, details: f.xabar ? f.xabar.value.trim() : '' });
    });
  }
  function yoz(s) { nom = s; }   // the kind the visitor was looking at goes with the order
  // chosen from outside: a product of the page, or a name from the "boshqa tizimlar" list (then it becomes a choice of its own)
  function tanla(s) {
    if (f) yoz(s);
  }
})();
