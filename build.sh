#!/bin/sh
# builds the site into site-<time>/ronna-web, the way GitHub Pages serves it at /ronna-web/
set -e
npm run build --silent -w ronna-site
OUT="site-$(date +%m%d-%H%M%S)"; W="$OUT/ronna-web"; mkdir -p "$W"
cp -R site/dist/. "$W/"
# the dust signs for the service pages: signs.js picks the look, the dark and the light drawing are files of their own, with only the parts of three they use
node_modules/.bin/rolldown site/src/page/signs.js --dir "$W/services" --format esm --minify --platform browser >/dev/null
# the same site in Russian and in English (site/i18n: the words, how they are put in, how the language is chosen)
node site/i18n/translate.mjs "$W"
# every shared file gets its own mark (?v=...) that changes only with its content: a new version shows at once, the browser never keeps an old one
for L in "" -ru -en; do python3 stamp.py "$W$L"; done
mv "$W-ru" "$W/ru"; mv "$W-en" "$W/en"
echo "$OUT" > .last-build
