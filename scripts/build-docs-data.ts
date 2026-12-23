/**
 * Extracts the docs-site data from the design spec, so no component page repeats the spec by hand:
 *   catalog.generated.ts  every component: group, summary, spec sections (README), React API names, related components
 *   props.generated.ts    every interface and hook signature in diako-ui/index.d.ts, as Props tables
 * Run with `npm run docs-data` (part of `npm run generate`). Never edit the generated files by hand.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import type { ApiEntry } from "../apps/full/src/docs/types.ts";

type Api = Record<string, ApiEntry>;

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SPEC_DIR = resolve(ROOT, "diako-ui");
const OUT_DIR = resolve(ROOT, "apps/full/src/docs/generated");

const read = (file: string) => readFileSync(resolve(SPEC_DIR, file), "utf8");

/** "DatePicker" → "date-picker", "OTPInput" → "otp-input" */
export const toSlug = (name: string) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();

// ── Catalog ───────────────────────────────────────────────────────────────────

/** Component → group, in the order of DIAKO-UI.md Part 5. */
function readGroups(): Map<string, string> {
  const part5 = /^# Part 5[^\n]*\n([\s\S]*?)^# Part 6/m.exec(read("DIAKO-UI.md"))?.[1] ?? "";
  const groups = new Map<string, string>();
  let group = "";
  for (const line of part5.split("\n")) {
    if (line.startsWith("## ")) group = line.slice(3).trim();
    else if (line.startsWith("### ")) groups.set(line.slice(4).trim(), group);
  }
  return groups;
}

/** Pairs from DESIGN.md "Which one?": "Card vs Tile" → each links to the other with the rule. */
function readRelated(): Map<string, { name: string; rule: string }[]> {
  const section = /^## Which one\?\n([\s\S]*?)^## /m.exec(read("DESIGN.md"))?.[1] ?? "";
  const related = new Map<string, { name: string; rule: string }[]>();
  for (const [, pair = "", rule = ""] of section.matchAll(
    /^\|\s*([^|]+? vs [^|]+?)\s*\|\s*([^|]+?)\s*\|$/gm,
  )) {
    const names = pair.split(" vs ").map((n) => n.replace(/\s*\(.*\)/, "").trim());
    for (const name of names) {
      const others = names.filter((other) => other !== name).map((other) => ({ name: other, rule }));
      related.set(name, [...(related.get(name) ?? []), ...others]);
    }
  }
  return related;
}

const SECTION_LINE = /^\*\*(.+?)\.\*\*\s+(.*)$/gm;

function readComponent(name: string, group: string, related: ReturnType<typeof readRelated>) {
  const readme = read(`components/${name}/README.md`);
  const summary = readme.split("\n").find((line) => line.trim() && !line.startsWith("#")) ?? "";
  const sections: Record<string, string> = {};
  for (const [, label = "", text = ""] of readme.matchAll(SECTION_LINE)) sections[label] = text;
  const api = [
    ...(/`[^`]+`(?:,\s*`[^`]+`)*/.exec(sections["React API"] ?? "")?.[0] ?? "").matchAll(/`([^`]+)`/g),
  ].map(([, apiName = ""]) => apiName);
  delete sections["React API"];
  return {
    name,
    slug: toSlug(name),
    group,
    summary,
    sections,
    api,
    related: (related.get(name) ?? []).map((r) => ({ ...r, slug: toSlug(r.name) })),
  };
}

function buildCatalog() {
  const groups = readGroups();
  const related = readRelated();
  const folders = new Set(readdirSync(resolve(SPEC_DIR, "components")));
  const missing = [...folders].filter((name) => !groups.has(name));
  if (missing.length) throw new Error(`Components without a group in DIAKO-UI.md: ${missing}`);
  return [...groups]
    .filter(([name]) => folders.has(name))
    .map(([name, group]) => readComponent(name, group, related));
}

// ── Props ─────────────────────────────────────────────────────────────────────

/** JSDoc in the trivia before a node. The spec puts several members on one line, which TypeScript's
 *  leading-comment API attributes to the previous member, so the trivia is read directly. */
function jsDocBefore(source: ts.SourceFile, node: ts.Node): string {
  const trivia = source.text.slice(node.getFullStart(), node.getStart(source));
  return [...trivia.matchAll(/\/\*\*([\s\S]*?)\*\//g)]
    .map(([, body = ""]) => body.replace(/^\s*\* ?/gm, "").trim())
    .join(" ");
}

const LIBRARY_COMPONENTS = resolve(ROOT, "packages/ui/src/components");

/**
 * Interfaces from the spec first; exported interfaces of library-only components (e.g. Anchor) fill the gaps.
 * Fails when a library prop is missing from the spec, so the props tables cannot fall behind the code.
 */
function buildProps() {
  const api: Api = {};
  const missing: string[] = [];
  readApi(ts.createSourceFile("index.d.ts", read("index.d.ts"), ts.ScriptTarget.Latest, true), api);
  const libraryFiles = readdirSync(LIBRARY_COMPONENTS, { recursive: true, encoding: "utf8" }).filter((file) =>
    file.endsWith(".tsx"),
  );
  for (const file of libraryFiles) {
    const text = readFileSync(resolve(LIBRARY_COMPONENTS, file), "utf8");
    const library: Api = {};
    readApi(ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true), library);
    for (const [name, entry] of Object.entries(library)) {
      if (entry.kind !== "interface") continue;
      const spec = api[name];
      if (spec?.kind !== "interface") {
        api[name] = entry;
        continue;
      }
      const known = new Set(spec.members.map((member) => member.name));
      missing.push(...entry.members.filter((m) => !known.has(m.name)).map((m) => `${name}.${m.name}`));
    }
  }
  if (missing.length) throw new Error(`Props missing in diako-ui/index.d.ts: ${missing.join(", ")}`);
  return api;
}

const isPropertyOrMethod = (node: ts.TypeElement) =>
  ts.isPropertySignature(node) || ts.isMethodSignature(node);

/** `show(toast: ToastProps): string` is documented as the property it is: `(toast: ToastProps) => string`. */
function memberType(source: ts.SourceFile, member: ts.PropertySignature | ts.MethodSignature): string {
  const type = member.type?.getText(source) ?? "unknown";
  if (ts.isPropertySignature(member)) return type.replace(/\s+/g, " ");
  const generics = member.typeParameters?.length
    ? `<${member.typeParameters.map((t) => t.getText(source)).join(", ")}>`
    : "";
  const parameters = member.parameters.map((p) => p.getText(source)).join(", ");
  return `${generics}(${parameters}) => ${type}`.replace(/\s+/g, " ");
}

function readApi(source: ts.SourceFile, api: Api) {
  const isExported = (node: ts.Node) =>
    source.isDeclarationFile ||
    (ts.canHaveModifiers(node) && ts.getModifiers(node)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword));

  source.forEachChild((node) => {
    if (!isExported(node)) return;
    if (ts.isInterfaceDeclaration(node)) {
      api[node.name.text] = {
        kind: "interface",
        name: node.name.text,
        extends: node.heritageClauses?.flatMap((clause) => clause.types.map((t) => t.getText(source))) ?? [],
        members: node.members.filter(isPropertyOrMethod).map((member) => ({
          name: member.name.getText(source).replace(/^"|"$/g, ""),
          type: memberType(source, member),
          optional: Boolean(member.questionToken),
          description: jsDocBefore(source, member),
        })),
      };
    } else if (ts.isFunctionDeclaration(node) && node.name) {
      api[node.name.text] = {
        kind: "function",
        name: node.name.text,
        signature: node
          .getText(source)
          .replace(/^export declare function /, "")
          .replace(/\s+/g, " ")
          .replace(/;$/, ""),
        description: jsDocBefore(source, node),
      };
    }
  });
}

// ── Output ────────────────────────────────────────────────────────────────────

const HEADER = "/* Generated by scripts/build-docs-data.ts from diako-ui/. Do not edit. */";

mkdirSync(OUT_DIR, { recursive: true });
const catalog = buildCatalog();
// What every page needs (lists, search); the full catalog stays on the server.
writeFileSync(
  resolve(OUT_DIR, "index.generated.ts"),
  `${HEADER}\nimport type { CatalogItem } from "../types.ts";\n\n` +
    `export const catalogIndex: CatalogItem[] = ${JSON.stringify(
      catalog.map(({ name, slug, group, summary }) => ({ name, slug, group, summary })),
      null,
      2,
    )};\n`,
);
writeFileSync(
  resolve(OUT_DIR, "catalog.generated.ts"),
  `${HEADER}\nimport type { CatalogEntry } from "../types.ts";\n\n` +
    `export const catalog: CatalogEntry[] = ${JSON.stringify(catalog, null, 2)};\n`,
);
writeFileSync(
  resolve(OUT_DIR, "props.generated.ts"),
  `${HEADER}\nimport type { ApiEntry } from "../types.ts";\n\n` +
    `export const api: Record<string, ApiEntry> = ${JSON.stringify(buildProps(), null, 2)};\n`,
);
console.log("Docs data generated: index.generated.ts, catalog.generated.ts, props.generated.ts");
