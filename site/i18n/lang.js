/* Which language this visit is in. Stands first in every page (i18n/translate.mjs puts it there with LANG = the language of the page, ROOT = the way to the site's root, PAGE = the page inside its language).
   Uzbek lives at the root, Russian in /ru/, English in /en/. The root chooses by itself: what the visitor picked before, else the languages of the browser. An address with /ru/ or /en/ is kept as it was given.
   The buttons are drawn by _blocks/pages/color-mode.js.
   A change of language looks like one page (owner, 2026-12-27): the old picture stays on the screen until the new page stands in the same place, then the words melt over. swap = what the old page left for the new one; while it is there nothing gathers from dust again. */
(function (LANG, ROOT, PAGE) {
  var KEY = 'ronna-lang', saved = null, ok = /^(uz|ru|en)$/;
  try { saved = localStorage.getItem(KEY); } catch (e) { }
  var asked = (/[?&]lang=(uz|ru|en)\b/.exec(location.search) || [])[1];
  function to(t) { return new URL(ROOT + (t === 'uz' ? '' : t + '/') + PAGE, location.href).href; }
  function guess() {
    var L = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'uz']).map(function (l) { return l.toLowerCase().split('-')[0]; });
    if (L.indexOf('uz') >= 0) return 'uz';
    for (var i = 0; i < L.length; i++) { if (L[i] === 'ru' || L[i] === 'en') return L[i]; if (/^(kk|ky|tg|tk|be|uk|hy|az|tt)$/.test(L[i])) return 'ru'; }
    return 'en';
  }
  var want = asked || (ok.test(saved || '') ? saved : /bot|crawl|spider|preview|facebookexternalhit|telegram|whatsapp/i.test(navigator.userAgent) ? 'uz' : guess());
  window.RonnaLang = {
    now: LANG, want: want, to: to, page: PAGE, swap: null,
    keep: function (t) { try { localStorage.setItem(KEY, t); sessionStorage.removeItem('ronna-uy'); } catch (e) { return false; } return true; }
  };
  try {
    var left = JSON.parse(sessionStorage.getItem('ronna-swap')); sessionStorage.removeItem('ronna-swap');
    if (left && left.to === LANG && Date.now() - left.at < 20000) {
      window.RonnaLang.swap = left; var st = document.createElement('style'); st.id = 'ronna-swap';
      st.textContent = '@view-transition{navigation:auto}@keyframes rl-stay{from,to{opacity:1}}@keyframes rl-go{to{opacity:0}}::view-transition-group(root){animation:none}::view-transition-old(root){z-index:2;mix-blend-mode:normal;animation:rl-stay 6s both}::view-transition-new(root){mix-blend-mode:normal;animation:none}.rl-go::view-transition-old(root){animation:rl-go .32s ease both}';
      document.head.appendChild(st);
    }
  } catch (e) { }
  if (LANG === 'uz' && want !== 'uz' && PAGE !== '404.html') location.replace(to(want) + location.search + location.hash);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) addEventListener('load', function () { navigator.serviceWorker.register(new URL(ROOT + 'sw.js', location.href).href, { updateViaCache: 'none' }).catch(function () { }); });
})
