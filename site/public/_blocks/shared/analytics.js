/* Ronna block: shared/analytics. Google Tag Manager on every page, and only after the visitor said yes: i18n/translate.mjs puts this file into the head of each page of all three languages.
   ID is public (Google Tag Manager > the container ronna.uz: GTM-...). While it is empty, or the page stands on another host (GitHub Pages, localhost), nobody is asked, nothing is loaded from Google and nothing is counted.
   A first visit gets the question (look: pages/extras.css, vs-); on the home page only below the opening. The answer is kept in this browser and holds for the whole site: "yes" loads the container at once and on every later page, "no" loads nothing. Where a browser keeps nothing, nobody is asked and nothing is counted.
   RonnaVisits() asks again, for a "change my answer" button on the privacy page; a "no" after a "yes" also deletes Google's cookies.
   Google Analytics lives inside the container, not here: never add its tag (G-...) to the site as well, every visit would count twice. What is set in the container works only after Submit > Publish there.
   The container hears of two things: the page opened, and a request reached our server (event generate_lead, shared/send-request.js): only that it happened, never what was written. Nothing is given to advertising. */
(function () {
  'use strict';
  var ID = 'GTM-NWLFCSCH', HOSTS = ['ronna.uz', 'www.ronna.uz'], KEY = 'ronna-visits', L = window.RonnaLang, D = document, answer, box = null;
  if (!ID || HOSTS.indexOf(location.hostname) < 0) return;
  if (L.now === 'uz' && L.want !== 'uz') return;   // lang.js is taking this visitor to /ru/ or /en/: that page asks and counts, not this one
  try { answer = localStorage.getItem(KEY); } catch (e) { return; }

  function load() {
    var data = window.dataLayer = window.dataLayer || [];
    (function () { data.push(arguments); })('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });   // Google reads a command only as "arguments"
    data.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = D.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID; D.head.appendChild(s);
  }
  function forget() {
    D.cookie.split('; ').forEach(function (c) { if (/^_ga/.test(c)) D.cookie = c.split('=')[0] + '=; Max-Age=0; path=/; domain=ronna.uz'; });
    location.reload();   // the container of this page is already running
  }
  function say(yes) {
    var was = answer; answer = yes ? 'yes' : 'no'; box.remove(); box = null;
    try { localStorage.setItem(KEY, answer); } catch (e) { return; }
    if (yes && was !== 'yes') load(); else if (!yes && was === 'yes') forget();
  }
  function ask() {
    if (box) return;
    box = D.createElement('section'); box.className = 'vs'; box.setAttribute('aria-label', 'Tashriflarni sanash');
    box.innerHTML = '<p>Google Analytics yordamida tashriflarni sanashga ruxsat berasizmi? U brauzeringizda cookie saqlaydi. <a href="' + L.to(L.now, 'privacy/') + '">Maxfiylik siyosati</a></p><div><button type="button">Ha</button><button type="button">Yo\'q</button></div>';
    [].forEach.call(box.querySelectorAll('button'), function (b, i) { b.addEventListener('click', function () { say(!i); }); });
    D.body.appendChild(box);
  }
  /* The first page of the home belongs to the word and the slogans under it: the question waits until the visitor goes down, and steps aside when they come back up */
  function askBelow() {
    function look() {
      var below = scrollY > innerHeight * .6;
      if (box) box.hidden = !below; else if (answer === 'yes' || answer === 'no') removeEventListener('scroll', look); else if (below) ask();
    }
    addEventListener('scroll', look, { passive: true }); look();
  }

  window.RonnaVisits = ask;
  if (answer === 'yes') load(); else if (answer !== 'no') { if (D.documentElement.hasAttribute('data-xiz')) askBelow(); else ask(); }
})();
