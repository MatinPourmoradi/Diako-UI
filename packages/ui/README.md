# halokit

Components for admin and customer panels, built with React 19, Tailwind CSS v4 and Base UI. They come with
light and dark themes, read left-to-right or right-to-left, and are accessible. Import only the components
you use: everything else stays out of your bundle.

**Requirements:** React 19 and Tailwind CSS v4. Works with Vite, Next.js (App Router) and other bundlers,
from TypeScript or plain JavaScript.

## Install

```bash
npm install halokit
```

## Set up the styles

Import halokit's stylesheet in your main CSS file, **in place of** `@import "tailwindcss"`. It already
loads Tailwind, adds the design tokens and tells Tailwind where halokit's class names are:

```css
/* src/index.css (Vite) or app/globals.css (Next.js) */
@import "halokit/globals.css";
```

halokit uses the **Urbanist** font (and **Vazirmatn** for Persian). Load them yourself, for example from
Google Fonts or with `next/font`. Without them it falls back to the system font.

## Use a component

```tsx
import { Button } from "halokit/button";

export function Save() {
  return <Button onClick={save}>Save</Button>;
}
```

Every component has its own entry point: `halokit/button`, `halokit/modal`, `halokit/sidebar`,
`halokit/app-shell`, and so on. You can also import everything from `halokit`; modern bundlers still keep
only what you use.

### Next.js

Components that need the browser are marked `"use client"` inside the package, so you can render them from
Server Components directly; you don't need to wrap them.

## Theme, direction and language

Wrap your app in `HaloProvider` to set the theme (`light`, `dark` or `system`), the language (`en` or
`fa`) and the direction (`ltr` or `rtl`, taken from the language by default):

```tsx
import { HaloProvider } from "halokit/halo-provider";

<HaloProvider theme="system" locale="fa">
  <App />
</HaloProvider>;
```

## Optional dependency: GSAP

A few animated components (the counters and the magnetic hover) load [GSAP](https://gsap.com) when they
run. If you use them, install it: `npm install gsap`. Other components never load it.

## Copy the code instead

If you'd rather keep a component's source in your own project, you can copy it in with the shadcn CLI. The
docs site shows the command for each component.

## License

MIT © Matin Poormoradi
