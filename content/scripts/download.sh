#!/bin/bash
# Download static HTML of each live page (read-only GET), 1s delay between requests.
C="$1"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"
while IFS=$'\t' read -r url type; do
  path="${url#https://verdexoventures.com}"; path="${path#/}"; path="${path%/}"
  slug="${path//\//__}"; [ -z "$slug" ] && slug="home"
  [ -s "$C/raw/$slug.html" ] && continue
  code=$(curl -s -L -A "$UA" -o "$C/raw/$slug.html" -w "%{http_code}" "$url")
  echo "$code $slug"
  sleep 1
done < "$C/scripts/urls.tsv"
