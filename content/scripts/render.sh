#!/bin/bash
# Render each live page in headless Chrome (runs Framer + verdexo-content.js) and save the final DOM.
C="$1"; PROF="$2"
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
while IFS=$'\t' read -r url type; do
  path="${url#https://verdexoventures.com}"; path="${path#/}"; path="${path%/}"
  slug="${path//\//__}"; [ -z "$slug" ] && slug="home"
  [ -s "$C/raw/rendered/$slug.html" ] && continue
  "$CH" --headless=new --disable-gpu --no-first-run --user-data-dir="$PROF" --window-size=1440,900 \
    --virtual-time-budget=20000 --dump-dom "$url" > "$C/raw/rendered/$slug.html" 2>/dev/null
  echo "$(wc -c < "$C/raw/rendered/$slug.html") $slug"
  sleep 1
done < "$C/scripts/urls.tsv"
echo DONE
