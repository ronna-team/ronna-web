/* Ronna block: shared/analytics. Google Tag Manager on every page: i18n/translate.mjs puts this file into the head of each page of all three languages.
   ID is public (Google Tag Manager > the container ronna.uz: GTM-...). While it is empty, or the page stands on another host (GitHub Pages, localhost), nothing is loaded from Google and nothing is counted.
   Google Analytics lives inside the container, not here: never add its tag (G-...) to the site as well, every visit would count twice. What is set in the container works only after Submit > Publish there.
   The container hears of two things: the page opened, and a request reached our server (event generate_lead, shared/send-request.js): only that it happened, never what was written. Nothing is given to advertising. */
(function () {
  'use strict';
  var ID = 'GTM-NWLFCSCH', HOSTS = ['ronna.uz', 'www.ronna.uz'], L = window.RonnaLang;
  if (!ID || HOSTS.indexOf(location.hostname) < 0) return;
  if (L && L.now === 'uz' && L.want !== 'uz') return;   // lang.js is taking this visitor to /ru/ or /en/: that page counts, not this one
  var data = window.dataLayer = window.dataLayer || [];
  (function () { data.push(arguments); })('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });   // Google reads a command only as "arguments"
  data.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID; document.head.appendChild(s);
})();
