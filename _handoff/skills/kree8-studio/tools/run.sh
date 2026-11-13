#!/bin/bash
# run.sh URL NAME [W H PORT]: dissect a page and save viewport screenshots down its whole length.
URL="$1"; NAME="$2"; W="${3:-1440}"; H="${4:-900}"; PORT="${5:-9340}"
cd "$(dirname "$0")"
node -e '
const n=process.argv[1], h=+process.argv[2];
const s=[{file:"dissect.js",as:"d"},{file:"frames.js",as:"H"}];
for(let i=0;i<40;i++){ s.push({js:`(window.__k8go(${i}*${Math.round(h*0.85)}), window.__k8H)`,as:"y"+i},{wait:900},{shot:"v"+String(i).padStart(2,"0")}); }
require("fs").writeFileSync(`steps-${n}.json`,JSON.stringify(s));' "$NAME" "$H"
STEPS_FILE="steps-$NAME.json" LOAD=7000 PRINT=0 node drive.mjs "$URL" "out/$NAME" "$W" "$H" "$PORT" >/dev/null 2>&1
# drop duplicate frames past the end of the page
node -e '
const fs=require("fs"),c=require("crypto");const d=`out/${process.argv[1]}`;let prev="";
for(const f of fs.readdirSync(d).filter(f=>/^v\d+\.jpg$/.test(f)).sort()){const h=c.createHash("md5").update(fs.readFileSync(`${d}/${f}`)).digest("hex");if(h===prev)fs.unlinkSync(`${d}/${f}`);prev=h;}' "$NAME"
echo "$NAME: $(ls out/$NAME | grep -c '^v') frames"
