/**
 * Builds packages/mcp/data.json, everything the MCP server answers with, from what the docs site already shows:
 * the catalog, props, live examples, DESIGN.md, tokens.json and the package README. Nothing is written twice.
 * Runs on `npm pack`/`npm publish` of diakokit-mcp (prepack). Needs `npm run generate` first.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";
import type { ApiEntry, ComponentDoc } from "../apps/full/src/docs/types.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = resolve(ROOT, "apps/full/src/docs");
const OUT = resolve(ROOT, "packages/mcp/data.json");
const read = (path: string) => readFileSync(resolve(ROOT, path), "utf8");

if (!existsSync(resolve(DOCS, "generated/catalog.generated.ts"))) {
  throw new Error("build-mcp-data: run `npm run generate` first (the generated docs data is missing)");
}

/** A page's doc.ts imports each example twice: to run it, and as text. Here only the text matters. */
registerHooks({
  resolve: (specifier, context, next) =>
    specifier === "diakokit"
      ? { url: "diakokit:tokens", format: "module", shortCircuit: true }
      : next(specifier, context),
  load(url, context, next) {
    if (url === "diakokit:tokens") {
      const tokens = pathToFileURL(resolve(ROOT, "packages/ui/src/lib/tokens.generated.ts")).href;
      const source = `export * as tokens from ${JSON.stringify(tokens)};`;
      return { format: "module", shortCircuit: true, source };
    }
    if (url.endsWith("?raw")) {
      const text = readFileSync(fileURLToPath(url.slice(0, -"?raw".length)), "utf8");
      return { format: "module", shortCircuit: true, source: `export default ${JSON.stringify(text)};` };
    }
    if (url.endsWith(".tsx")) return { format: "module", shortCircuit: true, source: "export default null;" };
    return next(url, context);
  },
});

const load = (path: string) => import(pathToFileURL(resolve(ROOT, path)).href);
const { componentData } = (await load(
  "apps/full/src/docs/component-data.server.ts",
)) as typeof import("../apps/full/src/docs/component-data.server.ts");
const { api } = (await load("apps/full/src/docs/generated/props.generated.ts")) as {
  api: Record<string, ApiEntry>;
};
const { catalog } = (await load(
  "apps/full/src/docs/generated/catalog.generated.ts",
)) as typeof import("../apps/full/src/docs/generated/catalog.generated.ts");
const { extensions } = (await load(
  "apps/full/src/docs/extensions.ts",
)) as typeof import("../apps/full/src/docs/extensions.ts");
const { colour } = (await load(
  "apps/full/src/tokens/colours.ts",
)) as typeof import("../apps/full/src/tokens/colours.ts");

/**
 * The spec also describes its HTML reference design, whose `.hl-*` classes are not in the npm package.
 * An assistant would copy them, so the sentences that name one are left out.
 */
const withoutReference = (text: string) =>
  text
    .split("\n")
    .map((line) =>
      line
        .split(/(?<=[.!?)])\s+(?=[A-Z`*])/)
        .filter((sentence) => !/hl-(?!dir)/.test(sentence))
        .join(" "),
    )
    .filter((line, i, lines) => line.trim() || lines[i - 1]?.trim())
    .join("\n");

// ── Props ─────────────────────────────────────────────────────────────────────

/** `type Tone = "neutral" | "brand" …` in the spec: short names the props use without exporting them. */
const aliases = new Map<string, string>();
const collectAliases = (text: string) =>
  ts.createSourceFile("types.tsx", text, ts.ScriptTarget.Latest, true).forEachChild((node) => {
    if (ts.isTypeAliasDeclaration(node) && !aliases.has(node.name.text))
      aliases.set(node.name.text, node.getText().replace(/\s+/g, " "));
  });
collectAliases(read("diako-ui/index.d.ts"));
for (const file of ["signature/tile", "ui/stepper", "ui/table"])
  collectAliases(read(`packages/ui/src/components/${file}.tsx`));

const describe = (entry: ApiEntry) =>
  entry.kind === "function"
    ? `${entry.signature}${entry.description ? `\n${entry.description}` : ""}`
    : [
        ...(entry.extends.length ? [`Also takes: ${entry.extends.join(", ")}`] : []),
        ...entry.members.map(
          (m) =>
            `- \`${m.name}${m.optional ? "" : " (required)"}\`: \`${m.type}\`${m.description ? `. ${m.description}` : ""}`,
        ),
      ].join("\n");

const typeText = (entry: ApiEntry) =>
  entry.kind === "function"
    ? entry.signature
    : [...entry.extends, ...entry.members.map((m) => m.type)].join(" ");

/** Every interface and alias the given entries mention, and the ones those mention in turn. */
function mentioned(entries: ApiEntry[]): string[] {
  const seen = new Set(entries.map((entry) => entry.name));
  const out: string[] = [];
  const queue = entries.map(typeText);
  for (let text = queue.shift(); text !== undefined; text = queue.shift()) {
    // `React.Ref` and words inside string literals are not names of ours.
    for (const [name] of text.replace(/"[^"]*"/g, "").matchAll(/(?<![.\w])[A-Z]\w+/g)) {
      if (seen.has(name)) continue;
      seen.add(name);
      const entry = api[name];
      const alias = aliases.get(name);
      if (entry) {
        out.push(`### ${name}\n${describe(entry)}`);
        queue.push(typeText(entry));
      } else if (alias) {
        out.push(`### ${name}\n\`${alias}\``);
        queue.push(alias);
      }
    }
  }
  return out;
}

const exported = new Set(
  [...read("packages/ui/src/index.ts").matchAll(/\{([^}]*)\}/g)].flatMap(([, names = ""]) =>
    names.split(",").map((name) => name.replace(/^\s*type\s+/, "").trim()),
  ),
);

// ── Components ────────────────────────────────────────────────────────────────

/** Variants, states and tokens are left to the props: those sections describe the reference design. */
const SECTIONS = ["When to use", "Don't", "Accessibility", "Direction (LTR / RTL)"];

async function component(slug: string) {
  const data = componentData(slug);
  if (!data) throw new Error(`No component data for "${slug}"`);
  const { entry, props, install } = data;
  const file = `apps/full/src/docs/components/${slug}/doc.ts`;
  const doc: ComponentDoc = existsSync(resolve(ROOT, file)) ? (await load(file)).default : { examples: [] };
  // Hooks and helpers have no module of their own in the install data; the package itself exports them.
  const alone = entry.api.filter((name) => !install.imports.match(new RegExp(`\\b${name}\\b`)));
  const wrong = alone.filter((name) => !exported.has(name));
  if (wrong.length)
    throw new Error(`${entry.name} documents what diakokit does not export: ${wrong.join(", ")}`);
  const imports = [install.imports, alone.length ? `import { ${alone.join(", ")} } from "diakokit";` : ""]
    .filter(Boolean)
    .join("\n");
  const documented = props.flatMap(({ api: entry }) => (entry ? [entry] : []));

  const parts = [
    `# ${entry.name}`,
    entry.summary,
    `\`\`\`tsx\n${imports}\n\`\`\``,
    ...SECTIONS.flatMap((title) => {
      const text = withoutReference(entry.sections[title] ?? "").trim();
      return text ? [`**${title}:** ${text}`] : [];
    }),
    ...(doc.responsive?.length ? [`**Responsive:**\n${doc.responsive.map((r) => `- ${r}`).join("\n")}`] : []),
    ...(entry.related.length
      ? [`**Related:**\n${entry.related.map((r) => `- ${r.name}: ${r.rule}`).join("\n")}`]
      : []),
    ...(documented.length ? ["## Props"] : []),
    ...props.flatMap(({ name, api: found }) => (found ? [`### ${name}\n${describe(found)}`] : [])),
    ...mentioned(documented),
  ];
  return {
    name: entry.name,
    slug,
    group: entry.group,
    summary: entry.summary,
    when: withoutReference(entry.sections["When to use"] ?? ""),
    exports: entry.api,
    doc: parts.join("\n\n"),
    examples: doc.examples.map(({ title, description, code }) => ({ title, description, code: code.trim() })),
  };
}

// ── Guides ────────────────────────────────────────────────────────────────────

/** The text of a Markdown file under its `## ` headings. */
const headings = (markdown: string) =>
  Object.fromEntries(
    markdown
      .split(/^## /m)
      .slice(1)
      .map((part) => {
        const end = part.indexOf("\n");
        return [part.slice(0, end).trim(), part.slice(end).trim()];
      }),
  );

interface Token {
  name: string;
  value: string | { light: string; dark: string };
  usage: string;
}
const tokenFile = JSON.parse(read("diako-ui/tokens.json"));
const value = (v: Token["value"]) => (typeof v === "string" ? v : `${v.light} (dark: ${v.dark})`);
const tokenList = (tokens: Token[], className: (name: string) => string) =>
  tokens.map((t) => `- \`${className(t.name)}\` ${value(t.value)}: ${t.usage}`).join("\n");
/** Themes and components must not use the raw palette, so it is not offered. */
const semantic = (tokenFile.color.tokens as Token[]).filter((t) => !t.usage.startsWith("Primitive"));

const tokens = {
  color: `Set the property you need by changing the prefix (\`bg-\`, \`text-\`, \`border-\`).\n${semantic
    .map((t) => `- \`${colour(t.name).className}\` (\`--${t.name}\`): ${t.usage}`)
    .join("\n")}`,
  type: (tokenFile.type.groups as { styles: { name: string; fontSize: string; usage: string }[] }[])
    .flatMap((group) => group.styles)
    .map((s) => `- \`text-${s.name}\` ${s.fontSize}: ${s.usage}`)
    .join("\n"),
  radius: tokenList(tokenFile.radius.tokens, (name) => name.replace("radius-", "rounded-")),
  shadow: tokenList(tokenFile.shadow.tokens, (name) => name),
  spacing: `Plain Tailwind steps also work (4px each: \`p-6\` is 24px).\n${tokenList(
    (tokenFile.spacing.tokens as Token[]).filter((t) => !t.name.startsWith("space-")),
    (name) => `${name.startsWith("gap") ? "gap" : "p"}-(--${name})`,
  )}`,
  size: tokenList(tokenFile.size.tokens, (name) => `h-(--${name})`),
  motion: [
    tokenList(tokenFile.duration.tokens, (name) => `duration-(--${name})`),
    tokenList(tokenFile.easing.tokens, (name) => name),
  ].join("\n"),
};

const readme = headings(read("packages/ui/README.md"));
const section = (title: string) => {
  const text = readme[title];
  if (!text) throw new Error(`packages/ui/README.md has no "${title}" section`);
  return `## ${title}\n\n${text}`;
};
const setup = [
  "# Set up diakokit",
  "## A new panel\n\n```bash\nnpm create diakokit@latest my-panel\ncd my-panel\nnpm install\nnpm run dev\n```\n\nIf the user works with another package manager, start with `pnpm create diakokit@latest my-panel`, `yarn create diakokit my-panel` or `bun create diakokit@latest my-panel`, then install and run with it.\n\nIt comes with the shell (sidebar and topbar), a dashboard, a sign-in page, and theme and language toggles. Add pages in `src/pages` and link them from `src/layout/panel-layout.tsx`.",
  "# In an existing project\n\nNeeds React 19 and Tailwind CSS v4.",
  section("Install"),
  section("Set up the styles"),
  section("Use a component"),
  section("Theme, direction and language"),
  section("Optional dependency: GSAP"),
  "## Icons\n\nThe examples use `lucide-react` (install it like diakokit). Any icon element works.",
].join("\n\n");

const slugs = [...catalog, ...extensions].map(({ slug }) => slug);
const withDocs = new Set(readdirSync(resolve(DOCS, "components")));
const undocumented = slugs.filter((slug) => !withDocs.has(slug));
if (undocumented.length) throw new Error(`Components without examples: ${undocumented.join(", ")}`);

const data = {
  version: JSON.parse(read("packages/ui/package.json")).version as string,
  setup,
  rules: Object.fromEntries(
    Object.entries(headings(read("diako-ui/DESIGN.md"))).map(([title, text]) => [
      title,
      withoutReference(text),
    ]),
  ),
  tokens,
  components: await Promise.all(slugs.map(component)),
};
writeFileSync(OUT, `${JSON.stringify(data)}\n`);
console.log(`MCP data: ${data.components.length} components → packages/mcp/data.json`);
