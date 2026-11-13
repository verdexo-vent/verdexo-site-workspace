# Measuring tools

The kit used to dissect the sites, kept so you can re-measure kree8 or a new client site (they change).
Requires Google Chrome at `/Applications/Google Chrome.app` and Node 22+ (global `WebSocket`).

- `./run.sh URL NAME [W H PORT]`: loads the page in a real-time headless Chrome, runs `dissect.js`, then saves
  viewport screenshots down the whole page to `out/NAME/` (handles pages that scroll inside an inner container).
  `out/NAME/result.json` lists every type style, colour, background, gradient, radius, shadow, border, transition,
  animation, @keyframes, CSS custom property, loaded font and motion library in use, plus a section outline.
- `drive.mjs`: the CDP driver. `STEPS='[{"js":"…","as":"x"},{"wait":500},{"shot":"name"},{"full":"name"},{"file":"script.js","as":"y"}]' node drive.mjs URL OUTDIR W H PORT`.
  Set `LOAD=100` to capture a load sequence. Use distinct ports when running several at once.
- `frames.js`: defines `window.__k8go(y)` to scroll the real scroller.
- `k8tree.js`: annotated DOM dump (tags, Tailwind classes, sizes, inline styles, media). Tailwind sites spell their
  exact values in class names, so this is often the fastest way to read a section's recipe.
- `k8rules.js`: prints CSS rules whose selectors match a list of names (edit the list).
- `sheets.sh DIR [CROP]`: 4-across contact sheets of a page's frames (ImageMagick `convert`).

Use them to study, never to copy assets or copy text.
