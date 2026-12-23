import { DocPage } from "../components/doc-page.tsx";
import { formatDate, formatNumber, formatPercent, tokens, useLocale } from "diakokit";
import type { CSSProperties } from "react";
import { DocSection as Section } from "../components/doc-section.tsx";
import { PageHeader } from "../components/page-header.tsx";

/** Token gallery: every swatch reads its CSS variable, so it follows theme, panel and direction live. */

const PRIMITIVE = /^(neutral|violet|lime|red|amber|blue)-\d+$/;
const SEMANTIC_COLORS = tokens.colorTokens.filter((token) => !PRIMITIVE.test(token.name));
const PRIMITIVE_COLORS = tokens.colorTokens.filter((token) => PRIMITIVE.test(token.name));
const SHOWN_SPACING = tokens.spacingTokens.filter((name) => !name.startsWith("space-"));

const grid = "grid grid-cols-[repeat(auto-fill,minmax(min(100%,11rem),1fr))] gap-3";
const code = "font-mono text-code text-secondary break-all";

function ColorGrid({ colors }: { colors: readonly { name: string; utility: string }[] }) {
  return (
    <ul className={grid}>
      {colors.map(({ name, utility }) => (
        <li key={name} className="flex items-center gap-3">
          <span
            className="size-10 shrink-0 rounded-check border border-subtle"
            style={{ background: `var(--${name})` }}
          />
          <span className="min-w-0">
            <span className="block text-label-sm text-primary">{name}</span>
            <span className={code} dir="ltr">
              {utility}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function TypeScale() {
  const locale = useLocale();
  const sample = locale === "fa" ? "داشبورد مدیریت ۱۲۳" : "Dashboard overview 123";
  return (
    <ul className="flex flex-col divide-y divide-subtle">
      {tokens.typeStyles.map((name) => (
        <li key={name} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6">
          <span className={`${code} sm:w-32 sm:shrink-0`} dir="ltr">
            text-{name}
          </span>
          <span
            className="min-w-0 truncate text-primary"
            style={{
              fontSize: `var(--text-${name})`,
              lineHeight: `var(--text-${name}--line-height)`,
              fontWeight: `var(--text-${name}--font-weight)`,
              letterSpacing: `var(--text-${name}--letter-spacing, 0)`,
            }}
          >
            {sample}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ShapeGrid({
  items,
  styleFor,
}: {
  items: readonly string[];
  styleFor: (name: string) => CSSProperties;
}) {
  return (
    <ul className={grid}>
      {items.map((name) => (
        <li key={name} className="flex flex-col items-start gap-2">
          <span className="h-16 w-full bg-sunken" style={styleFor(name)} />
          <span className={code} dir="ltr">
            {name}
          </span>
        </li>
      ))}
    </ul>
  );
}

function SpacingScale() {
  return (
    <ul className="flex flex-col gap-2">
      {SHOWN_SPACING.map((name) => (
        <li key={name} className="flex items-center gap-4">
          <span className={`${code} w-36 shrink-0`} dir="ltr">
            {name}
          </span>
          <span className="h-3 rounded-full bg-brand" style={{ inlineSize: `var(--${name})` }} />
        </li>
      ))}
    </ul>
  );
}

function FormattingDemo() {
  const locale = useLocale();
  const rows = [
    ["formatNumber(1395.5)", formatNumber(1395.5, locale)],
    ["formatPercent(33, exceptZero)", formatPercent(33, locale, { signDisplay: "exceptZero" })],
    ["formatDate(date)", formatDate(new Date(2026, 2, 21), locale, { dateStyle: "full" })],
  ];
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-[max-content_1fr]">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className={code} dir="ltr">
            {label}
          </dt>
          <dd className="text-body text-primary">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TokensPage() {
  return (
    <DocPage
      header={
        <PageHeader
          overline="Foundations"
          title="Tokens"
          description="Every value in Diako comes from a token. Generated from diako-ui/tokens.json by npm run tokens."
        />
      }
    >
      <Section
        title="Colours"
        description="Semantic, role and component colours. Utility name under each token."
      >
        <ColorGrid colors={SEMANTIC_COLORS} />
      </Section>
      <Section
        title="Primitives"
        description="Reference only through semantic tokens; never used in components."
      >
        <ColorGrid colors={PRIMITIVE_COLORS} />
      </Section>
      <Section
        title="Typography"
        description="Persian switches to Vazirmatn with zero tracking. Display sizes are fluid."
      >
        <TypeScale />
      </Section>
      <Section title="Radius" description="Role tokens; a panel theme can square the whole system.">
        <ShapeGrid
          items={tokens.radiusTokens}
          styleFor={(name) => ({ borderRadius: `var(--radius-${name})` })}
        />
      </Section>
      <Section title="Shadows" description="Resting surfaces have none; shadows are for things that float.">
        <ShapeGrid
          items={tokens.shadowTokens}
          styleFor={(name) => ({ boxShadow: `var(--shadow-${name})`, borderRadius: "var(--radius-card)" })}
        />
      </Section>
      <Section title="Spacing roles" description="pad-page-x is fluid between phone and desktop.">
        <SpacingScale />
      </Section>
      <Section
        title="Formatting"
        description="Locale-aware numbers and dates (Persian digits and Jalali calendar in FA)."
      >
        <FormattingDemo />
      </Section>
    </DocPage>
  );
}
