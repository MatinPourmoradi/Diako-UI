# Halo UI

A React panel template (admin, customer, back-office) built from the Halo UI design system: React 19,
TypeScript, Tailwind CSS v4 and Base UI, with English (LTR) and Persian (RTL) from one codebase.

- `halo-ui/` — the design spec (source of truth)
- `packages/ui` — `halokit`, the component library
- `apps/full` — the docs site: a handoff page for every component
- `apps/starter` — a bare panel (shell, sign-in, 404, theme and language toggles) to start new panels from
- `scripts/` — generate tokens and docs data from the spec

The docs site's **Project structure** page explains every folder in detail.

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # generate tokens and docs data, then start the docs site
```

| Command             | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| `npm run dev`       | Generate, then start the docs site                     |
| `npm run build`     | Generate, type-check and build for production          |
| `npm run generate`  | Regenerate tokens and docs data after changing halo-ui |
| `npm run typecheck` | Type-check scripts, the library and the apps           |
| `npm run lint`      | ESLint (including the RTL rule)                        |
| `npm run format`    | Prettier                                               |

## Start a new panel

```bash
npm run create-panel -- acme-admin                       # apps/acme-admin, uses the workspace halokit
npm run create-panel -- acme-admin --standalone          # ../acme-admin, its own project, halokit from npm
npm run create-panel -- acme-admin --standalone --copy   # same, with halokit's source in src/halokit/ to edit
```

Add `--out <dir>` to put a standalone panel somewhere else. Then `npm install` and `npm run dev`
(inside the workspace: `npm run dev -w acme-admin`).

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
