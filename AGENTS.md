# Project implementation rules

- Import MapLibre GL as an ES module namespace, not a default export, because the installed version exposes named exports only.
- Set the globe projection after the MapLibre style loads, because projection is a style setting rather than a map constructor option.