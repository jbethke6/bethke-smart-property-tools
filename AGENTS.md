# Project implementation rules

- Import MapLibre GL as an ES module namespace, not a default export, because the installed version exposes named exports only.
- Set the globe projection after the MapLibre style loads, because projection is a style setting rather than a map constructor option.- Store images as real files in src/assets imported through Vite, never as Lovable CDN .asset.json pointers, because the site is also hosted on Cloudflare Pages where /__l5e URLs do not exist.
