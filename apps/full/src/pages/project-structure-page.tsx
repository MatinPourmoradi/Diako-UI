import { DocPage } from "../components/doc-page.tsx";
import { Link } from "react-router";
import { CodeBlock } from "../components/code-block.tsx";
import { CommandBlock, YarnNote } from "../components/command-block.tsx";
import { DocSection } from "../components/doc-section.tsx";
import { inlineCodeClass } from "../components/inline-markdown.tsx";
import { PageHeader } from "../components/page-header.tsx";
import { REGISTRY_URL } from "../docs/generated/install.generated.ts";
import { COMMANDS, RUNNERS } from "../lib/package-manager.ts";

const TREE = `template-panel/
├── diako-ui/                     Design spec (source of truth). Read-only: change it, then regenerate.
│   ├── tokens.json              Every value: colours, type, spacing, radius, motion …
│   ├── naming-map.md            Token → Tailwind utility names
│   ├── index.d.ts               Props contract of every component
│   ├── components/<Name>/       Behaviour spec (README.md) + reference markup (preview.html)
│   └── DESIGN.md · IMPLEMENTATION.md · MOTION.md
│
├── packages/
│   ├── create-diakokit/         npm create diakokit — starts a new panel; its template is built from apps/starter
│   └── ui/                      diakokit — the component library every panel uses
│       └── src/
│           ├── components/      Components, by family (added as they are built)
│           │   ├── ui/          Buttons, forms, overlays, feedback, data display, charts
│           │   ├── signature/   Tile, BentoGrid, OrbitGauge … (the Diako look)
│           │   └── layout/      AppShell, Sidebar, Topbar, PageHeader …
│           ├── lib/
│           │   ├── diako-provider.tsx   Theme, direction, locale, panel → <html> attributes
│           │   ├── cn.ts               Class merging (knows Diako's token names)
│           │   ├── format.ts           Numbers, percents, dates (Persian digits, Jalali calendar)
│           │   ├── motion.ts           Motion tokens and hooks
│           │   └── tokens.generated.ts GENERATED — token names
│           ├── styles/
│           │   ├── globals.css         Import once in every app
│           │   ├── tokens.css          GENERATED — CSS variables + Tailwind theme
│           │   └── tokens.vars.css     GENERATED — CSS variables only (no Tailwind)
│           ├── themes/                 Panel themes (token overrides only), e.g. customer.css
│           └── index.ts                Public exports
│
├── apps/
│   ├── full/                    This docs site: one handoff page per component
│   │   └── src/
│   │       ├── pages/           Routes: overview, tokens, component page
│   │       ├── layout/          Docs shell and navigation
│   │       ├── components/      Docs-only building blocks (preview, code block, props table)
│   │       └── docs/
│   │           ├── components/<slug>/doc.ts   Hand-written: examples, keyboard, responsive
│   │           └── generated/                  GENERATED — catalog, props and install data
│   │   └── public/r/            GENERATED (not committed) — the copy-in registry, served with the docs
│   ├── demo/                    A finished admin panel (orders, insights, team …) built with diakokit
│   └── starter/                 A bare panel shell (sign-in, 404, theme and language) to start a project from
│
└── scripts/
    ├── build-tokens.ts          diako-ui/tokens.json → packages/ui/src/styles + tokens.generated.ts
    ├── build-docs-data.ts       diako-ui/ → apps/full/src/docs/generated
    ├── build-registry.ts        packages/ui imports → public/r/*.json + install data
    └── create-panel.ts          apps/starter → apps/<name>`;

const SCRIPTS = [
  ["npm run dev", "Generate tokens and docs data, then start the docs site."],
  ["npm run build", "Generate, type-check and build the docs site for production."],
  [
    "npm run generate",
    "Regenerate tokens, docs data and the registry after changing diako-ui/ or packages/ui.",
  ],
  ["npm run typecheck", "Type-check scripts, the library and the apps."],
  ["npm run lint", "ESLint, including the ban on physical-direction classes (margin-left and friends)."],
  ["npm run format", "Format every file with Prettier."],
  ["npm run create-panel -- <name>", "Create a new panel in apps/ from the starter."],
] as const;

const WHERE = [
  ["A new component", "packages/ui/src/components/<family>/<name>.tsx, exported from src/index.ts"],
  ["Its docs page", "apps/full/src/docs/components/<slug>/doc.ts (+ examples/*.tsx)"],
  ["A new panel theme", 'packages/ui/src/themes/<panel>.css, scoped to [data-panel="<panel>"]'],
  ["A token value", "diako-ui/tokens.json, then npm run generate — never the generated CSS"],
  ["A new panel (app)", "apps/<name>/, made by npm run create-panel -- <name>"],
] as const;

const RULES = [
  "Tokens only: no raw colours, radii, shadows or durations. A missing value becomes a new token.",
  "Components read role and component tokens (bg-button-primary, rounded-control), so panel themes can reach them.",
  "Logical direction only: ms-/me-/ps-/pe-/start-/end-/text-start. Physical classes fail the lint.",
  "Sizes are rem; display type and the page gutter are fluid with clamp().",
  "Files are kebab-case (date-picker.tsx); components are PascalCase (DatePicker).",
  "Generated files (*.generated.ts, tokens*.css) are never edited by hand.",
];

function Table({ head, rows }: { head: [string, string]; rows: readonly (readonly [string, string])[] }) {
  return (
    <div className="soft-x overflow-x-auto" tabIndex={0} role="region" aria-label={head.join(" and ")}>
      <table className="w-full min-w-lg border-collapse text-body-sm">
        <thead className="text-table-header text-table-header-ink">
          <tr className="border-b border-subtle">
            {head.map((title) => (
              <th key={title} scope="col" className="px-(--pad-cell-x) py-3 text-start">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, second]) => (
            <tr key={first} className="border-b border-subtle last:border-b-0">
              <td className="px-(--pad-cell-x) py-3 align-top whitespace-nowrap">
                <code className={inlineCodeClass} dir="ltr">
                  {first}
                </code>
              </td>
              <td className="px-(--pad-cell-x) py-3 text-secondary">{second}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProjectStructurePage() {
  return (
    <DocPage
      header={
        <PageHeader
          overline="Getting started"
          title="Project structure"
          description="How this monorepo is organised, where things go, and how the design spec turns into code."
        />
      }
    >
      <DocSection
        id="overview"
        title="Overview"
        description="One spec, one library, many panels. npm workspaces link them, so a library change reaches every app."
      >
        <ol className="flex list-decimal flex-col gap-1 ps-5 text-body text-secondary">
          <li>
            <strong className="text-primary">diako-ui/</strong> is the design spec: tokens, rules and
            component specs.
          </li>
          <li>
            <strong className="text-primary">scripts/</strong> turn the spec into code: CSS tokens and docs
            data.
          </li>
          <li>
            <strong className="text-primary">packages/ui</strong> is the component library, built on Base UI
            and Tailwind CSS v4.
          </li>
          <li>
            <strong className="text-primary">apps/</strong> are panels that use the library; this docs site is
            one of them.
          </li>
        </ol>
      </DocSection>
      <DocSection id="tree" title="Folders and files">
        <CodeBlock code={TREE} language="text" label="Folders" />
      </DocSection>
      <DocSection
        id="tokens-flow"
        title="How tokens flow"
        description="Edit the spec, never the output. The build checks for duplicate names, name clashes and self-references."
      >
        <CodeBlock
          language="text"
          label="Token pipeline"
          code={`diako-ui/tokens.json ──► scripts/build-tokens.ts ──► tokens.css        (Tailwind: bg-surface, rounded-card, text-label …)
                                               ├──► tokens.vars.css   (plain CSS variables)
                                               └──► tokens.generated.ts (names for cn() and the docs)`}
        />
        <p className="text-body text-secondary">
          See every token live on the{" "}
          <Link to="/tokens" className="text-link underline">
            Tokens
          </Link>{" "}
          page.
        </p>
      </DocSection>
      <DocSection
        id="install"
        title="Using diakokit in a project"
        description="Install it from npm, copy the source in, or work inside this repo."
      >
        <h3 className="text-h4 text-primary">As a package</h3>
        <p className="text-body text-secondary">
          Start a new panel, or add the package to a project that already uses React 19 and Tailwind CSS v4.
        </p>
        <CommandBlock
          code={(manager) => `# a new panel
${COMMANDS[manager].create} acme-admin
# an existing project
${COMMANDS[manager].add} diakokit`}
        />
        <h3 className="text-h4 text-primary">Inside this monorepo</h3>
        <p className="text-body text-secondary">
          Apps under <code className={inlineCodeClass}>apps/</code> depend on the workspace package and import
          from it directly. A change in the library reaches every app.
        </p>
        <CodeBlock language="tsx" code={`import { Pagination } from "diakokit";`} />
        <h3 className="text-h4 text-primary">In any other project (copy-in)</h3>
        <p className="text-body text-secondary">
          The shadcn CLI copies the source into <code className={inlineCodeClass}>src/diakokit/</code>,
          keeping the library layout so its relative imports work. The project needs React 19, Tailwind CSS v4
          and <code className={inlineCodeClass}>allowImportingTsExtensions</code> (on in Vite templates). The
          first component also installs <strong className="text-primary">diakokit core</strong>: lib/ (cn,
          format, provider, motion) and the token styles. Everything a component builds on comes along.
        </p>
        <CommandBlock
          code={(manager) => `${RUNNERS[manager]} shadcn@latest add ${REGISTRY_URL}/pagination.json
${RUNNERS[manager]} shadcn@latest add ${REGISTRY_URL}/all.json   # everything, with the index.ts barrel`}
        />
        <YarnNote />
        <CodeBlock
          language="tsx"
          label="Wire it up once"
          code={`/* src/index.css */
@import "./diakokit/styles/globals.css"; /* brings in Tailwind CSS */

/* src/main.tsx */
import { DiakoProvider } from "./diakokit/lib/diako-provider.tsx";

/* a page */
import { Pagination } from "./diakokit/components/ui/pagination.tsx";`}
        />
        <p className="text-body text-secondary">
          After <code className={inlineCodeClass}>all.json</code>, alias{" "}
          <code className={inlineCodeClass}>diakokit</code> to{" "}
          <code className={inlineCodeClass}>src/diakokit/index.ts</code> in tsconfig and Vite, and every
          example in these docs works unchanged.
        </p>
      </DocSection>
      <DocSection id="where" title="Where things go">
        <Table head={["What", "Where"]} rows={WHERE} />
      </DocSection>
      <DocSection id="commands" title="Commands" description="Run from the repository root.">
        <Table head={["Command", "What it does"]} rows={SCRIPTS} />
      </DocSection>
      <DocSection id="rules" title="Rules">
        <ul className="flex list-disc flex-col gap-1 ps-5 text-body text-secondary">
          {RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </DocSection>
    </DocPage>
  );
}
