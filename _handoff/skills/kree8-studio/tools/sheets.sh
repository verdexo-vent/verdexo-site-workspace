#!/bin/bash
# sheets.sh DIR: 4-across contact sheets of a page's frames, 12 frames per sheet, sidebar cropped off.
C=/opt/ImageMagick/bin/convert; d="$1"; crop="${2:-1120x900+320+0}"
files=($(ls $d/v*.jpg)); n=${#files[@]}; k=0
for ((s=0; s<n; s+=12)); do rows=()
  for ((r=s; r<s+12 && r<n; r+=4)); do row=("${files[@]:r:4}"); $C "${row[@]}" -crop "$crop" +repage -resize 560x +append $d/row$r.jpg 2>/dev/null; rows+=($d/row$r.jpg); done
  $C "${rows[@]}" -append $d/sheet$k.jpg 2>/dev/null; rm -f "${rows[@]}"; k=$((k+1)); done
echo "$d $n frames -> $k sheets"
