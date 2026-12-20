/**
 * Builds the copy-in registry from packages/ui's import graph:
 *  - apps/full/public/r/<item>.json: shadcn registry items (`npx shadcn add <url>`), served with the docs.
 *  - apps/full/src/docs/generated/install.generated.ts: per-page install data for the docs.
 *
 * Items: `core` (lib/ + styles, installed once), one item per component file, and `all` (everything plus the
 * index.ts barrel). Files keep their packages/ui layout under src/diakokit/, so relative imports keep working.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, posix, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** Where the docs site serves /r/. Change it when the docs move; DIAKOKIT_REGISTRY_URL overrides it for local tests. */
export const REGISTRY_URL =
  process.env.DIAKOKIT_REGISTRY_URL ?? "https://matinpourmoradi.github.io/diakokit/r";
const TARGET_ROOT = "src/diakokit";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "packages/ui/src");
const outRegistry = resolve(root, "apps/full/public/r");
const outDocs = resolve(root, "apps/full/src/docs/generated/install.generated.ts");

const rel = (file: string) => relative(src, file).split("\\").join("/");
const read = (file: string) => readFileSync(file, "utf8");
const list = (dir: string, ext: RegExp) =>
  readdirSync(resolve(src, dir))
    .filter((name) => ext.test(name))
    .map((name) => resolve(src, dir, name));

const coreFiles = [
  ...list("lib", /\.tsx?$/),
  resolve(src, "styles/globals.css"),
  resolve(src, "styles/tokens.css"),
];
const componentFiles = ["ui", "signature", "layout"].flatMap((family) =>
  list(`components/${family}`, /\.tsx?$/),
);

const IMPORT = /(?:from\s+|import\s*\(\s*)["']([^"']+)["']/g;
const packageName = (spec: string) =>
  spec
    .split("/")
    .slice(0, spec.startsWith("@") ? 2 : 1)
    .join("/");
const PEERS = new Set(["react", "react-dom"]);

interface Graph {
  files: string[];
  dependencies: Set<string>;
}

/** Direct imports of one file: other component files, and npm packages (react excluded). */
function scan(file: string): Graph {
  const files: string[] = [];
  const dependencies = new Set<string>();
  for (const [, spec] of read(file).matchAll(IMPORT)) {
    if (!spec) continue;
    if (spec.startsWith(".")) files.push(resolve(dirname(file), spec));
    else if (!PEERS.has(packageName(spec))) dependencies.add(packageName(spec));
  }
  return { files, dependencies };
}

const isCore = (file: string) => coreFiles.includes(file);
const itemName = (file: string) => basename(file).replace(/\.tsx?$/, "");

const direct = new Map(componentFiles.map((file) => [file, scan(file)]));
const coreDependencies = new Set(
  coreFiles.filter((f) => /\.tsx?$/.test(f)).flatMap((f) => [...scan(f).dependencies]),
);

/** A component file plus every component file it reaches (core excluded), and all their npm packages. */
function closure(file: string, seen = new Set<string>()): Set<string> {
  if (seen.has(file) || isCore(file)) return seen;
  seen.add(file);
  for (const next of direct.get(file)?.files ?? []) closure(next, seen);
  return seen;
}

const fileEntry = (file: string) => ({
  path: rel(file),
  type: "registry:file",
  target: posix.join(TARGET_ROOT, rel(file)),
  content: read(file),
});

const item = (
  name: string,
  title: string,
  files: string[],
  dependencies: Iterable<string>,
  registry: string[],
) => ({
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name,
  type: "registry:block",
  title,
  dependencies: [...new Set(dependencies)].sort(),
  registryDependencies: registry.map((dep) => `${REGISTRY_URL}/${dep}.json`),
  files: files.map(fileEntry),
});

rmSync(outRegistry, { recursive: true, force: true });
mkdirSync(outRegistry, { recursive: true });
const write = (name: string, data: unknown) =>
  writeFileSync(resolve(outRegistry, `${name}.json`), `${JSON.stringify(data, null, 2)}\n`);

write("core", item("core", "diakokit core", coreFiles, coreDependencies, []));
for (const [file, graph] of direct) {
  const needs = graph.files.filter((f) => !isCore(f)).map(itemName);
  write(itemName(file), item(itemName(file), itemName(file), [file], graph.dependencies, ["core", ...needs]));
}
write(
  "all",
  item(
    "all",
    "diakokit (everything)",
    [resolve(src, "index.ts"), ...componentFiles],
    [...direct.values()].flatMap((g) => [...g.dependencies]),
    ["core"],
  ),
);

/** Docs: map each exported name to its file through index.ts, so a page can find its files by `api`. */
const exportsByName: Record<string, string> = {};
for (const [, names, spec] of read(resolve(src, "index.ts")).matchAll(
  /export\s*\{([^}]*)\}\s*from\s*"([^"]+)"/g,
)) {
  if (!names || !spec?.startsWith("./components/")) continue;
  for (const raw of names.split(",")) {
    const name = raw.replace(/^\s*type\s+/, "").trim();
    if (name) exportsByName[name] = itemName(spec);
  }
}

const byItem = new Map(componentFiles.map((file) => [itemName(file), file]));
const install: Record<string, { items: string[]; files: string[]; dependencies: string[] }> = {};
for (const [name, item] of Object.entries(exportsByName)) {
  const file = byItem.get(item);
  if (!file) continue;
  const files = [...closure(file)];
  install[name] = {
    items: [item],
    files: files.map(rel),
    dependencies: [
      ...new Set([...coreDependencies, ...files.flatMap((f) => [...(direct.get(f)?.dependencies ?? [])])]),
    ].sort(),
  };
}

writeFileSync(
  outDocs,
  `// Generated by scripts/build-registry.ts from packages/ui imports. Do not edit.\n\n` +
    `export const REGISTRY_URL = ${JSON.stringify(REGISTRY_URL)};\n\n` +
    `/** Install data per exported name: its registry item, the component files it needs (core excluded) and npm packages. */\n` +
    `export const installByExport: Record<string, { items: string[]; files: string[]; dependencies: string[] }> = ${JSON.stringify(install, null, 2)};\n\n` +
    `export const coreFiles: string[] = ${JSON.stringify(coreFiles.map(rel), null, 2)};\n`,
);

console.log(`Registry: ${direct.size + 2} items → apps/full/public/r/, install.generated.ts`);
