/* Ronna block: shared/analytics. Google Analytics on every page: i18n/translate.mjs puts this file into the head of each page of all three languages.
   ID is public (Google Analytics > Admin > Data streams > the web stream: "Measurement ID", G-...). While it is empty, or the page stands on another host (GitHub Pages, localhost), nothing is loaded from Google and nothing is counted.
   The tag is Google's own, as its guide gives it; what it measures is set in Google Analytics, not here. Nothing is given to advertising.
   A page counts once, as it opens. A request that reached our server counts as generate_lead (shared/send-request.js): only that it happened, never what was written. */
(function () {
  'use strict';
  var ID = 'G-SEWH09J9S5', HOSTS = ['ronna.uz', 'www.ronna.uz'], L = window.RonnaLang;
  if (!ID || HOSTS.indexOf(location.hostname) < 0) return;
  if (L && L.now === 'uz' && L.want !== 'uz') return;   // lang.js is taking this visitor to /ru/ or /en/: that page counts, not this one
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  window.gtag('js', new Date());
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID; document.head.appendChild(s);
})();
