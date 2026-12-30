/* Ronna block: shared/send-request. Every order form sends through here: Google reCAPTCHA first, then the request goes to our own server (forms/), which checks the reCAPTCHA token and posts the request to the staff's private Telegram channel. Without a tick in the consent box nothing is sent.
   SITE_KEY is public (Google Cloud console > Fraud Defense > Keys). While it is empty, or the page stands on another host (GitHub Pages, localhost), nothing is sent and the form says it is a sample.
   With the admin panel beside the site (shared/panel.js) the request goes there, into the same database and chat; reCAPTCHA is asked only on HOSTS.
   RonnaRequest.guard(form)              the consent box with the link to privacy/, and the line about reCAPTCHA, whose script is fetched when somebody starts to fill the form
   RonnaRequest.send(form, status, fields)   status = the line in the form that tells how it went; fields = what is sent besides name and contact */
(function () {
  'use strict';
  var SITE_KEY = '6Le-AVIuAAAAALZYedhAVXMDi-ja39AkNplvNap9', URL = '/api/request.php', HOSTS = ['ronna.uz', 'www.ronna.uz'], ACTION = 'request', WAIT = 20000;
  var P = window.RonnaPanel, asks = !!SITE_KEY && HOSTS.indexOf(location.hostname) >= 0, live = asks || !!P; if (P) URL = '/api/public/requests';
  var D = document, L = window.RonnaLang, captcha = null;
  // kind of message, its title, the message, and the line in the form when it says more than the message
  var SAY = {
    sample: ['ogoh', "This is a sample", "The form is not connected yet, nothing was sent.", "This is a sample: the form is not connected yet, nothing was sent."],
    consent: ['ogoh', "Consent needed", "Tick the consent box to send."],
    sent: ['yaxshi', "Request sent", "We will contact you.", "Request sent. We will contact you."],
    network: ['xato', "Not sent", "Check your internet and press again.", "Not sent. Check your internet and press again."],
    captcha: ['xato', "Not sent", "Google's check did not open. Check your internet and ad blocker, then press again."],
    400: ['xato', "Not sent", "The details were not accepted. Check them and press again."],
    403: ['xato', "Not sent", "Google's check did not let the request through. Press again or call us."],
    429: ['xato', "Not sent", "Too many tries. Press again in 10 minutes."],
    503: ['xato', "Not sent", "Requests are not being accepted right now. Try again a little later or call us."]
  };
  function load() {   // once; after a failure the next press tries again
    return captcha = captcha || new Promise(function (ok, no) {
      var s = D.createElement('script'); s.src = 'https://www.google.com/recaptcha/api.js?render=' + SITE_KEY; s.onerror = no;
      s.onload = function () { window.grecaptcha.ready(function () { ok(window.grecaptcha); }); }; D.head.appendChild(s);
    }).catch(function () { captcha = null; throw 'captcha'; });
  }
  function within(ms, work, why) { return Promise.race([work, new Promise(function (_, no) { setTimeout(no, ms, why); })]); }
  function token() { return !asks ? Promise.resolve('') : within(WAIT, load().then(function (g) { return g.execute(SITE_KEY, { action: ACTION }); }), 'captcha').catch(function () { throw 'captcha'; }); }
  function post(body) {
    return within(WAIT, fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), 'network')
      .catch(function () { throw 'network'; }).then(function (r) { if (!r.ok) throw SAY[r.status] ? r.status : 503; return 'sent'; });
  }
  function empty(form) { form.elements.rozilik.checked = false; [].forEach.call(form.querySelectorAll('input:not([type=radio],[type=checkbox]),textarea'), function (i) { i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); }); }

  window.RonnaRequest = {
    guard: function (form) {
      if (!live) return;
      var box = D.createElement('label'), at = form.querySelector('[type=submit]'); box.className = 'u-b u-rz';
      box.innerHTML = "<input type=\"checkbox\" name=\"rozilik\" required><span>I agree that my name, contact and message are used to answer my request, and are sent abroad through Telegram for that. <a href=\"" + L.to(L.now, 'privacy/') + "\" target=\"_blank\" rel=\"noopener\">Privacy policy</a></span>";
      while (at.parentNode !== form) at = at.parentNode; form.insertBefore(box, at);
      if (!asks) return;
      var p = D.createElement('p'); p.className = 'u-rc'; p.textContent = "This site is protected by reCAPTCHA."; form.appendChild(p);
      form.addEventListener('focusin', function () { load().catch(function () { }); }, { once: true });
    },
    send: function (form, status, fields) {
      var button = form.querySelector('[type=submit]'), tell = function (k) { var m = SAY[k]; status.textContent = m[3] || m[2]; window.RonnaUI.xabar({ tur: m[0], nom: m[1], matn: m[2] }); };
      if (!live) { tell('sample'); return Promise.resolve('sample'); }
      if (button.disabled) return Promise.resolve('busy');
      if (!form.elements.rozilik.checked) { tell('consent'); form.elements.rozilik.focus(); return Promise.resolve('consent'); }
      button.disabled = true; status.textContent = "Sending";
      return token().then(function (t) { return post(Object.assign({ token: t, name: form.ism.value.trim(), contactType: form.tur.value, contact: form.aloqa.value.trim(), page: location.pathname, language: D.documentElement.lang, consent: true }, fields)); })
        .then(function (k) { empty(form); return k; }, function (k) { return k; })
        .then(function (k) { button.disabled = false; tell(k); if (k === 'sent' && window.dataLayer) window.dataLayer.push({ event: 'generate_lead' }); return k; });   // counted through Google Tag Manager (shared/analytics.js)
    }
  };
})();
