import { DocPage } from "../components/doc-page.tsx";
import { Link } from "react-router";
import { CodeBlock } from "../components/code-block.tsx";
import { DocSection } from "../components/doc-section.tsx";
import { inlineCodeClass } from "../components/inline-markdown.tsx";
import { PageHeader } from "../components/page-header.tsx";

const TREE = `template-panel/
├── halo-ui/                     Design spec (source of truth). Read-only: change it, then regenerate.
│   ├── tokens.json              Every value: colours, type, spacing, radius, motion …
│   ├── naming-map.md            Token → Tailwind utility names
│   ├── index.d.ts               Props contract of every component
│   ├── components/<Name>/       Behaviour spec (README.md) + reference markup (preview.html)
│   └── DESIGN.md · IMPLEMENTATION.md · MOTION.md
│
├── packages/
│   └── ui/                      @halo/ui — the component library every panel uses
│       └── src/
│           ├── components/      Components, by family (added as they are built)
│           │   ├── ui/          Buttons, forms, overlays, feedback, data display
│           │   ├── charts/      Sparkline, BarChart, LineChart …
│           │   ├── signature/   Tile, BentoGrid, OrbitGauge … (the Halo look)
│           │   └── layout/      AppShell, Sidebar, Topbar, PageHeader …
│           ├── lib/
│           │   ├── halo-provider.tsx   Theme, direction, locale, panel → <html> attributes
│           │   ├── cn.ts               Class merging (knows Halo's token names)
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
│   │           ├── components/<slug>/doc.ts   Hand-written: examples, install, keyboard, responsive
│   │           └── generated/                  GENERATED — catalog and props from halo-ui/
│   └── starter/                 (planned) Raw panel shell to start a new project from
│
└── scripts/
    ├── build-tokens.ts          halo-ui/tokens.json → packages/ui/src/styles + tokens.generated.ts
    └── build-docs-data.ts       halo-ui/ → apps/full/src/docs/generated`;

const COMMANDS = [
  ["npm run dev", "Generate tokens and docs data, then start the docs site."],
  ["npm run build", "Generate, type-check and build the docs site for production."],
  ["npm run generate", "Regenerate tokens and docs data after changing halo-ui/."],
  ["npm run typecheck", "Type-check scripts, the library and the apps."],
  ["npm run lint", "ESLint, including the ban on physical-direction classes (margin-left and friends)."],
  ["npm run format", "Format every file with Prettier."],
  ["npm run create-panel <name>", "(planned) Create a new panel from the starter."],
] as const;

const WHERE = [
  ["A new component", "packages/ui/src/components/<family>/<name>.tsx, exported from src/index.ts"],
  ["Its docs page", "apps/full/src/docs/components/<slug>/doc.ts (+ examples/*.tsx)"],
  ["A new panel theme", 'packages/ui/src/themes/<panel>.css, scoped to [data-panel="<panel>"]'],
  ["A token value", "halo-ui/tokens.json, then npm run generate — never the generated CSS"],
  ["A new panel (app)", "apps/<name>/ — copy apps/starter (or use create-panel when it exists)"],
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
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={head.join(" and ")}>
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
            <strong className="text-primary">halo-ui/</strong> is the design spec: tokens, rules and component
            specs.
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
          code={`halo-ui/tokens.json ──► scripts/build-tokens.ts ──► tokens.css        (Tailwind: bg-surface, rounded-card, text-label …)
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
      <DocSection id="where" title="Where things go">
        <Table head={["What", "Where"]} rows={WHERE} />
      </DocSection>
      <DocSection id="commands" title="Commands" description="Run from the repository root.">
        <Table head={["Command", "What it does"]} rows={COMMANDS} />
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
