# create-halokit

Create a React admin panel built on [halokit](https://www.npmjs.com/package/halokit): React 19, Tailwind CSS v4,
light and dark themes, English (LTR) and Persian (RTL).

```bash
npm create halokit@latest my-panel
cd my-panel
npm install
npm run dev
```

You get a sidebar and topbar shell, a dashboard placeholder, a sign-in page, a 404 page, and theme and language
toggles. Add pages in `src/pages` and link them from `src/layout/panel-layout.tsx`.

## Own the component code

```bash
npm create halokit@latest my-panel -- --copy
```

`--copy` puts halokit's source in `src/halokit/` instead of installing it from npm, so you can change any
component. Updates are then yours to bring in by hand.

Requires Node.js 20 or newer.

## Licence

MIT
