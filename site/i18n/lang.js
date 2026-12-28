/* Which language this visit is in. Stands first in every page (i18n/translate.mjs puts it there with LANG = the language of the page, ROOT = the way to the site's root, PAGE = the page inside its language).
   Uzbek lives at the root, Russian in /ru/, English in /en/. The root chooses by itself: what the visitor picked before, else the languages of the browser. An address with /ru/ or /en/ is kept as it was given.
   The buttons are drawn by _blocks/pages/color-mode.js.
   A change of language does not open the page again: words.js puts the words of the standing page into the other language (owner, 2026-12-27). It comes only when the flag list is opened. */
(function (LANG, ROOT, PAGE) {
  var KEY = 'ronna-lang', saved = null, ok = /^(uz|ru|en)$/;
  try { saved = localStorage.getItem(KEY); } catch (e) { }
  var asked = (/[?&]lang=(uz|ru|en)\b/.exec(location.search) || [])[1];
  var HOME = new URL(ROOT, location.href).href;   // once: the address changes with the language
  function to(t, page) { return HOME + (t === 'uz' ? '' : t + '/') + (page === undefined ? PAGE : page); }
  function guess() {
    var L = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'uz']).map(function (l) { return l.toLowerCase().split('-')[0]; });
    if (L.indexOf('uz') >= 0) return 'uz';
    for (var i = 0; i < L.length; i++) { if (L[i] === 'ru' || L[i] === 'en') return L[i]; if (/^(kk|ky|tg|tk|be|uk|hy|az|tt)$/.test(L[i])) return 'ru'; }
    return 'en';
  }
  var want = asked || (ok.test(saved || '') ? saved : /bot|crawl|spider|preview|inspectiontool|googleother|facebookexternalhit|telegram|whatsapp/i.test(navigator.userAgent) ? 'uz' : guess());
  window.RonnaLang = {
    now: LANG, want: want, to: to, page: PAGE, root: HOME, words: '__WORDS__', say: function (s) { return s; },
    keep: function (t) { try { localStorage.setItem(KEY, t); sessionStorage.removeItem('ronna-uy'); } catch (e) { return false; } return true; }
  };
  if (LANG === 'uz' && want !== 'uz' && PAGE !== '404.html') location.replace(to(want) + location.search + location.hash);
  /* where the admin panel answers beside the site (deploy/Caddyfile). While it does not answer, the site stands with its own words */
  if (['ronna.uz', 'localhost', '127.0.0.1'].indexOf(location.hostname) >= 0) document.write('<script src="/api/public/site.js"><\/script><script src="' + HOME + '_blocks/shared/panel.js?v=' + window.RonnaLang.words + '"><\/script>');
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) addEventListener('load', function () { navigator.serviceWorker.register(HOME + 'sw.js', { updateViaCache: 'none' }).catch(function () { }); });
})
