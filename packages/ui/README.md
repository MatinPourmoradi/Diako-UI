# diakokit

Components for admin and customer panels, built with React 19, Tailwind CSS v4 and Base UI. They come with
light and dark themes, read left-to-right or right-to-left, and are accessible. Import only the components
you use: everything else stays out of your bundle.

**Requirements:** React 19 and Tailwind CSS v4. Works with Vite, Next.js (App Router) and other bundlers,
from TypeScript or plain JavaScript.

## Install

```bash
npm install diakokit    # or: pnpm add diakokit, yarn add diakokit, bun add diakokit
```

## Set up the styles

Import diakokit's stylesheet in your main CSS file, **in place of** `@import "tailwindcss"`. It already
loads Tailwind, adds the design tokens and tells Tailwind where diakokit's class names are:

```css
/* src/index.css (Vite) or app/globals.css (Next.js) */
@import "diakokit/globals.css";
```

diakokit uses the **Urbanist** font (and **Vazirmatn** for Persian). Load them yourself, for example from
Google Fonts or with `next/font`. Without them it falls back to the system font.

## Use a component

```tsx
import { Button } from "diakokit/button";

export function Save() {
  return <Button onClick={save}>Save</Button>;
}
```

Every component has its own entry point: `diakokit/button`, `diakokit/modal`, `diakokit/sidebar`,
`diakokit/app-shell`, and so on. You can also import everything from `diakokit`; modern bundlers still keep
only what you use.

### Next.js

Components that need the browser are marked `"use client"` inside the package, so you can render them from
Server Components directly; you don't need to wrap them.

## Theme, direction and language

Wrap your app in `DiakoProvider` to set the theme (`light`, `dark` or `system`), the language (`en` or
`fa`) and the direction (`ltr` or `rtl`, taken from the language by default):

```tsx
import { DiakoProvider } from "diakokit/diako-provider";

<DiakoProvider theme="system" locale="fa">
  <App />
</DiakoProvider>;
```

## Optional dependency: GSAP

A few animated components (the counters and the magnetic hover) load [GSAP](https://gsap.com) when they
run. If you use them, install `gsap` the same way as diakokit. Other components never load it.

## Use it with an AI assistant

[diakokit-mcp](https://www.npmjs.com/package/diakokit-mcp) is an MCP server: Claude, Cursor, VS Code, Codex and others ask
it for the real components, props, examples and design rules while they write your panel. In Claude Code:

```bash
claude mcp add diakokit -- npx -y diakokit-mcp
```

## Copy the code instead

If you'd rather keep a component's source in your own project, you can copy it in with the shadcn CLI. The
docs site shows the command for each component.

## License

MIT © Matin Poormoradi
