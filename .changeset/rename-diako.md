---
"diakokit": minor
"create-diakokit": minor
---

Renamed from halokit to **diakokit** (Diako UI). Install `diakokit` instead of `halokit` and change the imports (`from "halokit"` → `from "diakokit"`, `@import "halokit/globals.css"` → `@import "diakokit/globals.css"`). `HaloProvider` is now `DiakoProvider` (and `HaloProviderProps` → `DiakoProviderProps`). Saved preferences move from `halo-*` to `diako-*` localStorage keys, so a theme or language choice is asked again once. New panels: `npm create diakokit@latest`.
