# Contributing to Diako UI

Thank you for helping. For anything larger than a small fix, please open an issue first so we can agree on
the approach before you write the code.

## Report a bug

[Open an issue](https://github.com/MatinPourmoradi/Diako-UI/issues) with:

- the `diakokit` version, your browser and your framework (Vite, Next.js …)
- the smallest code that shows the problem
- what you expected, and what happened
- whether it depends on the theme (light, dark) or the direction (LTR, RTL)

## Set up

Requires Node.js 22.18 or newer (the scripts run as TypeScript directly).

```bash
npm install
npm run dev        # generate tokens and docs data, then start the docs site
```

To try a change in a real panel, make one inside the repository. It uses the library's live source:

```bash
npm run create-panel -- my-test    # creates apps/my-test; do not commit it
npm install
npm run dev -w my-test
```

## Change or add a component

1. Start from its spec in `diako-ui/components/<Name>/`. Props are declared in `diako-ui/index.d.ts`.
2. Write the code in `packages/ui/src/components/` and export it from `packages/ui/src/index.ts`.
3. Add or update its docs page in `apps/full/src/docs/components/<slug>/`: `doc.ts` and `examples/`.
4. Run `npm run generate`. Never edit generated files by hand.

Every component must:

- work in light and dark, and in LTR and RTL
- work with the mouse and with the keyboard
- use design tokens only: no raw colours, sizes, radii, shadows or durations
- use logical direction classes (`ms-2`, `start-0`), not physical ones (`ml-2`, `left-0`); lint checks this
- respect reduced motion

## Before you open a pull request

Run these checks (CI runs them too, except `npm test`):

```bash
npm run generate
npm run typecheck
npm run lint
npm test
npx prettier --check .
npm run build
npm run build:package
npm run size -w diakokit
```

`npm test` opens every example of the docs in Chrome and in Safari's engine: light, dark and right-to-left. Run
`npx playwright install webkit` once before it. It does not click or look, so check your change in the browser too.

If your change affects people who use the library, run `npx changeset` and describe the change in one or two
sentences.

## Branches and commits

Branch from `develop` and open the pull request against `develop`.

| Branch      | Purpose                                                                  |
| ----------- | ------------------------------------------------------------------------ |
| `main`      | Stable: what is published on npm                                         |
| `develop`   | Integration: every change lands here first                               |
| `feature/*` | A component or task, branched from `develop`                             |
| `fix/*`     | A bug fix, branched from `develop`                                       |
| `hotfix/*`  | An urgent fix, branched from `main` and merged into `main` and `develop` |

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), for example
`feat(ui): add SlideToggle` or `fix(select): align popup with trigger`.

## Licence

By contributing, you agree that your work is released under the [MIT licence](LICENSE).
