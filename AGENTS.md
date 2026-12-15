# Project implementation rules

- Import MapLibre GL as an ES module namespace, not a default export, because the installed version exposes named exports only.
- Set the globe projection and transparent sky after the MapLibre style loads, because they are style settings and the CSS orbit background must remain visible.
- Keep tile errors recoverable; show a blocking globe fallback only when the map style is unavailable.
- Style water and place labels on the existing vector layers after style load; preserve progressive city/town/village zoom thresholds so map detail remains readable.
- Store images as real files in src/assets imported through Vite, never as Lovable CDN .asset.json pointers, because the site is also hosted on Cloudflare Pages where /__l5e URLs do not exist.
- Load the MapLibre worker as the prebuilt file via ?url, never re-bundled with ?worker, because Vite's production minification breaks the worker's class-name serialization (white water, no labels on the published site).
