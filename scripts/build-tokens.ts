/**
 * Generates the Diako token files from the design spec (diako-ui/tokens.json + diako-ui/naming-map.md):
 *   packages/ui/src/styles/tokens.vars.css  plain CSS variables, no Tailwind (previews, non-Tailwind consumers)
 *   packages/ui/src/styles/tokens.css       the same variables + the Tailwind v4 theme
 *   packages/ui/src/lib/tokens.generated.ts token names for tailwind-merge and the docs app
 * Run with `npm run tokens`. Never edit the generated files by hand.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// ── Spec types ────────────────────────────────────────────────────────────────

type Themed = { light: string; dark: string };
type Token<V = string> = { name: string; value: V };
type TokenGroup<V = string> = { tokens: Token<V>[] };
type TypeStyle = {
  name: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
  letterSpacing?: string;
};

interface Spec {
  color: TokenGroup<string | Themed>;
  type: { families: Record<"sans" | "fa" | "mono", string>; groups: { styles: TypeStyle[] }[] };
  spacing: TokenGroup;
  radius: TokenGroup;
  shadow: TokenGroup<Themed>;
  size: TokenGroup;
  breakpoint: TokenGroup;
  borderWidth: TokenGroup;
  zIndex: TokenGroup;
  opacity: TokenGroup;
  duration: TokenGroup;
  easing: TokenGroup;
  fontWeight: TokenGroup;
  tracking: TokenGroup;
  travel: TokenGroup;
  scale: TokenGroup;
}

// ── Paths and project decisions ───────────────────────────────────────────────

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SPEC_DIR = resolve(ROOT, "diako-ui");
const STYLES_DIR = resolve(ROOT, "packages/ui/src/styles");
const LIB_DIR = resolve(ROOT, "packages/ui/src/lib");

const ROOT_FONT_SIZE = 16;
const PX_PER_TAILWIND_STEP = 4;

/** Utility names that would collide with a type style (`text-code` must be the code font size, not a colour). */
const COLOR_NAME_OVERRIDES: Record<string, string> = { "code-bg": "code-fill", "kbd-bg": "kbd-fill" };

/** Tokens that scale with the viewport between 360px and 1440px; value = minimum in px (maximum is the spec value). */
const FLUID_MIN_PX: Record<string, number> = {
  "display-xl": 40,
  "display-lg": 36,
  "fa-display": 40,
  "pad-page-x": 20,
};
const FLUID_VIEWPORT_PX = { min: 360, max: 1440 };

/** Values that must stay in px: hairlines and the pill radius. */
const KEEP_PX = new Set(["1px", "9999px"]);

// ── Value helpers ─────────────────────────────────────────────────────────────

const round = (n: number) => Number(n.toFixed(4)).toString();
const pxValue = (value: string) => /^(-?\d*\.?\d+)px$/.exec(value)?.[1];

function toRem(value: string): string {
  const px = pxValue(value);
  if (px === undefined || KEEP_PX.has(value)) return value;
  return Number(px) === 0 ? "0" : `${round(Number(px) / ROOT_FONT_SIZE)}rem`;
}

function fluid(minPx: number, maxPx: number): string {
  const { min, max } = FLUID_VIEWPORT_PX;
  const slope = (maxPx - minPx) / (max - min);
  const intercept = minPx - slope * min;
  const rem = (px: number) => `${round(px / ROOT_FONT_SIZE)}rem`;
  return `clamp(${rem(minPx)}, ${rem(intercept)} + ${round(slope * 100)}vw, ${rem(maxPx)})`;
}

function sizeValue(name: string, value: string): string {
  const minPx = FLUID_MIN_PX[name];
  const maxPx = pxValue(value);
  return minPx !== undefined && maxPx !== undefined ? fluid(minPx, Number(maxPx)) : toRem(value);
}

/** "{neutral-50}" → "var(--neutral-50)" */
const resolveAliases = (value: string) => value.replace(/\{([a-z0-9-]+)\}/g, "var(--$1)");

// ── CSS writers ───────────────────────────────────────────────────────────────

type Decl = [name: string, value: string];

function assertNoSelfReference([name, value]: Decl): void {
  if (value === `var(--${name})`) throw new Error(`Token --${name} references itself.`);
}

function block(selector: string, decls: Decl[], comment?: string): string {
  decls.forEach(assertNoSelfReference);
  const body = decls.map(([name, value]) => `  --${name}: ${value};`).join("\n");
  return `${comment ? `/* ${comment} */\n` : ""}${selector} {\n${body}\n}`;
}

// ── Token sets ────────────────────────────────────────────────────────────────

function readNamingMap(): Map<string, string> {
  const markdown = readFileSync(resolve(SPEC_DIR, "naming-map.md"), "utf8");
  const rows = markdown.matchAll(/^\|\s*`(?<token>[a-z0-9-]+)`\s*\|\s*`(?<utility>[a-z0-9-]+)`\s*\|/gm);
  const pairs = [...rows].flatMap(({ groups }): [string, string][] => {
    const { token, utility } = groups ?? {};
    return token && utility ? [[token, utility]] : [];
  });
  return new Map(pairs);
}

function buildColors(spec: Spec) {
  const namingMap = readNamingMap();
  const tokens = spec.color.tokens.map((token) => ({
    name: token.name,
    utility: COLOR_NAME_OVERRIDES[token.name] ?? namingMap.get(token.name) ?? token.name,
    themed: typeof token.value !== "string",
    light: resolveAliases(typeof token.value === "string" ? token.value : token.value.light),
    dark: typeof token.value === "string" ? undefined : resolveAliases(token.value.dark),
  }));
  const duplicates = tokens.filter((t, i) => tokens.findIndex((o) => o.utility === t.utility) !== i);
  if (duplicates.length)
    throw new Error(`Duplicate colour utility names: ${duplicates.map((t) => t.utility)}`);
  return tokens;
}

function buildTypeStyles(spec: Spec) {
  return spec.type.groups.flatMap((group) =>
    group.styles.map((style) => {
      const isFluid = style.name in FLUID_MIN_PX;
      const ratio = Number(pxValue(style.lineHeight)) / Number(pxValue(style.fontSize));
      return {
        name: style.name,
        decls: [
          [`text-${style.name}`, sizeValue(style.name, style.fontSize)],
          [`text-${style.name}--line-height`, isFluid ? round(ratio) : toRem(style.lineHeight)],
          [`text-${style.name}--font-weight`, String(style.fontWeight)],
          ...(style.letterSpacing ? [[`text-${style.name}--letter-spacing`, style.letterSpacing]] : []),
        ] as Decl[],
        tracked: Boolean(style.letterSpacing && style.letterSpacing !== "0" && style.letterSpacing !== "0em"),
      };
    }),
  );
}

// ── Generation ────────────────────────────────────────────────────────────────

function generate(spec: Spec) {
  const colors = buildColors(spec);
  const typeStyles = buildTypeStyles(spec);

  const clashes = colors.filter((c) => typeStyles.some((t) => t.name === c.utility));
  if (clashes.length)
    throw new Error(`Colour names clash with type styles: ${clashes.map((c) => c.utility)}`);

  const lightDecls: Decl[] = [
    ...colors.map((c): Decl => [c.name, c.light]),
    ...spec.shadow.tokens.map((t): Decl => [t.name, t.value.light]),
  ];
  const darkDecls: Decl[] = [
    ...colors.flatMap((c): Decl[] => (c.dark === undefined ? [] : [[c.name, c.dark]])),
    ...spec.shadow.tokens.map((t): Decl => [t.name, t.value.dark]),
  ];
  const rem = (group: TokenGroup) => group.tokens.map((t): Decl => [t.name, sizeValue(t.name, t.value)]);
  const raw = (group: TokenGroup) => group.tokens.map((t): Decl => [t.name, t.value]);
  const scaleDecls: Decl[] = [
    ...rem(spec.spacing),
    ...rem(spec.size),
    ...rem(spec.travel),
    ...raw(spec.borderWidth),
    ...raw(spec.zIndex),
    ...raw(spec.opacity),
    ...raw(spec.duration),
    ...raw(spec.scale),
    ...raw(spec.fontWeight),
    ["hl-dir", "1"],
  ];

  // Values Tailwind owns: it emits each as a :root variable with the same name the components read.
  const fonts: Decl[] = [
    ["font-sans", spec.type.families.sans],
    ["font-fa", spec.type.families.fa],
    ["font-mono", spec.type.families.mono],
  ];
  const themeDecls: Decl[] = [
    ...rem(spec.radius),
    ...raw(spec.easing),
    ...raw(spec.tracking),
    ...fonts,
    ...typeStyles.flatMap((t) => t.decls),
  ];
  const breakpoints = spec.breakpoint.tokens.map((t): Decl => [
    t.name.replace(/^bp-/, "breakpoint-"),
    toRem(t.value),
  ]);

  const shared = [
    block(':root, [data-theme="light"]', lightDecls, "Colours and shadows, light theme (default)."),
    block('[data-theme="dark"]', darkDecls, "Colours and shadows, dark theme."),
    block(
      ":root",
      scaleDecls,
      "Spacing, sizes, borders, layers, motion. Sizes are rem so they follow the user's font size.",
    ),
    block('[dir="ltr"]', [["hl-dir", "1"]], "Every horizontal offset multiplies by --hl-dir."),
    block('[dir="rtl"]', [["hl-dir", "-1"]]),
    block(
      ":root, [data-theme], [data-panel]",
      [
        [
          "shadow-focus",
          "0 0 0 var(--focus-offset) var(--focus-gap), 0 0 0 calc(var(--focus-offset) + var(--focus-width)) var(--focus-ring)",
        ],
      ],
      "Composed, not stored: re-declared wherever a theme or panel can re-point focus-ring or focus-gap.",
    ),
    block(
      '[dir="rtl"], [lang="fa"]',
      typeStyles.filter((t) => t.tracked).map((t): Decl => [`text-${t.name}--letter-spacing`, "0"]),
      "Persian script never takes tracking.",
    ),
    '[dir="rtl"], [lang="fa"] {\n  font-family: var(--font-fa);\n}',
  ];

  const header = (target: string) =>
    `/* Diako UI — ${target}. Generated by scripts/build-tokens.ts from diako-ui/tokens.json. Do not edit. */\n`;

  const typeClasses = typeStyles.map(
    ({ name }) =>
      `.${name} { font-size: var(--text-${name}); line-height: var(--text-${name}--line-height); ` +
      `font-weight: var(--text-${name}--font-weight); letter-spacing: var(--text-${name}--letter-spacing, 0); }`,
  );
  const varsCss = [
    header("plain CSS variables (no Tailwind)"),
    block(":root", [
      ...themeDecls,
      ...breakpoints.map(([n, v]): Decl => [n.replace("breakpoint-", "bp-"), v]),
    ]),
    ...shared,
    ":root {\n  font-family: var(--font-sans);\n}",
    ...typeClasses,
  ].join("\n\n");

  const shadowUtilities = [...spec.shadow.tokens.map((t) => t.name), "shadow-focus"].map(
    (name) => `@utility ${name} {\n  box-shadow: var(--${name});\n}`,
  );
  const tailwindCss = [
    header("Tailwind v4 theme"),
    '@import "tailwindcss";',
    '@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));',
    ...shared,
    "/* Literal theme values: radius, easing, tracking, fonts, type styles, breakpoints, spacing. */\n" +
      "@theme {\n" +
      "  --radius-*: initial;\n  --ease-*: initial;\n  --tracking-*: initial;\n  --text-*: initial;\n" +
      "  --breakpoint-*: initial;\n  --shadow-*: initial;\n" +
      `  --spacing: ${round(PX_PER_TAILWIND_STEP / ROOT_FONT_SIZE)}rem;\n` +
      "  --default-font-family: var(--font-sans);\n  --default-mono-font-family: var(--font-mono);\n" +
      [...themeDecls, ...breakpoints].map(([n, v]) => `  --${n}: ${v};`).join("\n") +
      "\n}",
    block(
      "@theme inline",
      [["color-*", "initial"], ...colors.map((c): Decl => [`color-${c.utility}`, `var(--${c.name})`])],
      "Colour utilities: bg-surface, text-primary, border-subtle … (see diako-ui/naming-map.md).",
    ),
    "/* Shadows are utilities that read their variable, so dark-theme and composed values stay live. */",
    ...shadowUtilities,
  ].join("\n\n");

  const list = (names: string[]) => `[\n${names.map((n) => `  "${n}",`).join("\n")}\n] as const`;
  const generatedTs = [
    "/* Generated by scripts/build-tokens.ts. Do not edit. */",
    `export const colorTokens = [\n${colors
      .map((c) => `  { name: "${c.name}", utility: "${c.utility}", themed: ${c.themed} },`)
      .join("\n")}\n] as const;`,
    `export const typeStyles = ${list(typeStyles.map((t) => t.name))};`,
    `export const radiusTokens = ${list(spec.radius.tokens.map((t) => t.name.replace(/^radius-/, "")))};`,
    `export const shadowTokens = ${list([...spec.shadow.tokens.map((t) => t.name.replace(/^shadow-/, "")), "focus"])};`,
    `export const easingTokens = ${list(spec.easing.tokens.map((t) => t.name.replace(/^ease-/, "")))};`,
    `export const trackingTokens = ${list(spec.tracking.tokens.map((t) => t.name.replace(/^tracking-/, "")))};`,
    `export const spacingTokens = ${list(spec.spacing.tokens.map((t) => t.name))};`,
    `export const sizeTokens = ${list(spec.size.tokens.map((t) => t.name))};`,
    "",
  ].join("\n\n");

  return { varsCss, tailwindCss, generatedTs };
}

const spec = JSON.parse(readFileSync(resolve(SPEC_DIR, "tokens.json"), "utf8")) as Spec;
const { varsCss, tailwindCss, generatedTs } = generate(spec);

mkdirSync(STYLES_DIR, { recursive: true });
mkdirSync(LIB_DIR, { recursive: true });
writeFileSync(resolve(STYLES_DIR, "tokens.vars.css"), `${varsCss}\n`);
writeFileSync(resolve(STYLES_DIR, "tokens.css"), `${tailwindCss}\n`);
writeFileSync(resolve(LIB_DIR, "tokens.generated.ts"), generatedTs);
console.log("Diako tokens generated: tokens.css, tokens.vars.css, tokens.generated.ts");
