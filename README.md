# Diako UI

A React component kit and panel template for admin panels, customer panels and back-office tools. Built with
React 19, TypeScript, Tailwind CSS v4 and [Base UI](https://base-ui.com).

- **113 components**, from buttons and forms to data tables, charts, a kanban board and a command palette
- **Light and dark** themes
- **English (left-to-right) and Persian (right-to-left)** from one codebase, including a Jalali calendar
- **Accessible**: keyboard support, visible focus and reduced motion
- **One entry point per component**, so your bundle only gets what you import
- **A [Figma kit](https://www.figma.com/community/file/1718025866985785983/diako-ui-admin-panel-dashboard-ui-kit)** to design your screens with

Diako UI is at version 0.x: the API can still change between minor versions.

## Start a new panel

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

You get a sidebar and topbar shell, a sign-in page, a 404 page, and theme and language toggles. To own the
component source instead of installing it from npm, add `-- --copy` to the first command
(just `--copy` with pnpm, yarn and bun).

## Add it to an existing project

```bash
npm install diakokit    # or: pnpm add diakokit, yarn add diakokit, bun add diakokit
```

In your main CSS file, replace `@import "tailwindcss"` with:

```css
@import "diakokit/globals.css";
```

Then import the components you need:

```tsx
import { Button } from "diakokit/button";

export function Save() {
  return <Button onClick={() => console.log("Saved")}>Save</Button>;
}
```

It needs React 19 and Tailwind CSS v4, and works with Vite and Next.js. The
[package README](packages/ui/README.md) covers fonts, themes, language and direction.

## Use it with an AI assistant

[diakokit-mcp](https://www.npmjs.com/package/diakokit-mcp) is an MCP server: Claude, Cursor, VS Code, Codex and others ask
it for the real components, props, examples and design rules while they write your panel. In Claude Code:

```bash
claude mcp add diakokit -- npx -y diakokit-mcp
```

## What is in this repository

| Folder                     | What it is                                                           |
| -------------------------- | -------------------------------------------------------------------- |
| `packages/ui`              | `diakokit`, the component library                                    |
| `packages/create-diakokit` | `npm create diakokit`, which starts a new panel                      |
| `packages/mcp`             | `diakokit-mcp`, the MCP server for AI assistants                     |
| `apps/full`                | The docs site: examples, props and accessibility notes per component |
| `apps/demo`                | A finished admin panel for an example shop                           |
| `apps/starter`             | The bare panel that new projects start from                          |
| `diako-ui`                 | The design spec: tokens, component specs and props (source of truth) |
| `scripts`                  | Generate tokens, docs data and the copy-in registry from the spec    |

## Run it locally

Requires Node.js 22.18 or newer.

```bash
npm install
npm run dev              # the docs site
npm run dev -w demo      # the demo panel (run the docs site or `npm run generate` once first)
```

## Contributing

Bug reports and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](LICENSE) © Matin Poormoradi

The apps use the Urbanist and Vazirmatn fonts (SIL Open Font License 1.1). A few animated components use
[GSAP](https://gsap.com), an optional dependency with its own
[no-charge licence](https://gsap.com/standard-license).
