# create-diakokit

Create a React admin panel built on [diakokit](https://www.npmjs.com/package/diakokit): React 19, Tailwind CSS v4,
light and dark themes, English (LTR) and Persian (RTL).

```bash
npm create diakokit@latest my-panel
cd my-panel
npm install
npm run dev
```

With another package manager, use its own command; it then tells you what to run next:

```bash
pnpm create diakokit@latest my-panel
yarn create diakokit my-panel
bun create diakokit@latest my-panel
```

You get a sidebar and topbar shell, a dashboard placeholder, a sign-in page, a 404 page, and theme and language
toggles. Add pages in `src/pages` and link them from `src/layout/panel-layout.tsx`.

## Own the component code

```bash
npm create diakokit@latest my-panel -- --copy    # pnpm, yarn and bun: just --copy
```

`--copy` puts diakokit's source in `src/diakokit/` instead of installing it from npm, so you can change any
component. Updates are then yours to bring in by hand.

Requires Node.js 20 or newer.

## Licence

MIT
