# Diako UI

A React panel template (admin, customer, back-office) built from the Diako UI design system: React 19,
TypeScript, Tailwind CSS v4 and Base UI, with English (LTR) and Persian (RTL) from one codebase.

- `diako-ui/` — the design spec (source of truth)
- `packages/ui` — `diakokit`, the component library
- `packages/create-diakokit` — `npm create diakokit`, which starts a new panel
- `apps/full` — the docs site: a handoff page for every component
- `apps/demo` — a finished admin panel built with diakokit
- `apps/starter` — a bare panel (shell, sign-in, 404, theme and language toggles) to start new panels from
- `scripts/` — generate tokens and docs data from the spec

The docs site's **Project structure** page explains every folder in detail.

## Getting started

Requires Node.js 22.18 or newer (the scripts run as TypeScript directly).

```bash
npm install
npm run dev        # generate tokens and docs data, then start the docs site
```

| Command             | What it does                                            |
| ------------------- | ------------------------------------------------------- |
| `npm run dev`       | Generate, then start the docs site                      |
| `npm run build`     | Generate, type-check and build for production           |
| `npm run generate`  | Regenerate tokens and docs data after changing diako-ui |
| `npm run typecheck` | Type-check scripts, the library and the apps            |
| `npm run lint`      | ESLint (including the RTL rule)                         |
| `npm run format`    | Prettier                                                |

## Start a new panel

Anywhere, from npm (`packages/create-diakokit`, its template built from `apps/starter`):

```bash
npm create diakokit@latest acme-admin              # diakokit installed from npm
npm create diakokit@latest acme-admin -- --copy    # diakokit's source in src/diakokit/ to edit
```

Inside this repo, using the workspace diakokit's live source:

```bash
npm run create-panel -- acme-admin   # apps/acme-admin
npm install
npm run dev -w acme-admin
```

## Branches

| Branch      | Purpose                                                                                |
| ----------- | -------------------------------------------------------------------------------------- |
| `main`      | Stable. Only receives merges from `develop` (or `hotfix/*`); releases are tagged here. |
| `develop`   | Integration. Every feature lands here first.                                           |
| `feature/*` | One component or task, branched from `develop`, e.g. `feature/floating-rail`.          |
| `fix/*`     | A bug fix, branched from `develop`.                                                    |
| `hotfix/*`  | An urgent fix, branched from `main` and merged into `main` and `develop`.              |

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/):
`feat(ui): add SlideToggle`, `fix(select): align popup with trigger`, `docs: …`, `chore: …`.

Before pushing: `npm run typecheck && npm run lint && npm run build`.
