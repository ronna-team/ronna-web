#!/bin/sh
# builds the site into site-<time>/ronna-web, the way GitHub Pages serves it at /ronna-web/
set -e
npm run build --silent -w ronna-site
OUT="site-$(date +%m%d-%H%M%S)"; W="$OUT/ronna-web"; mkdir -p "$W"
cp -R site/dist/. "$W/"
# the dust signs for the service pages: signs.js picks the look, the dark and the light drawing are files of their own, with only the parts of three they use
node_modules/.bin/rolldown site/src/page/signs.js --dir "$W/services" --format esm --minify --platform browser >/dev/null
# every shared file gets its own mark (?v=...) that changes only with its content: a new version shows at once, the browser never keeps an old one
python3 stamp.py "$W"
echo "$OUT" > .last-build
