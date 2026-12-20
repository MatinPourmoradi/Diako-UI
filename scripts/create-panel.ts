/**
 * Creates a new panel app in this workspace from apps/starter:
 *
 *   npm run create-panel -- <name>   → apps/<name>, using the workspace diakokit's live source
 *
 * For a project outside this repo, use `npm create diakokit@latest <name>`.
 */
import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STARTER = resolve(ROOT, "apps/starter");
const SKIP = new Set(["node_modules", "dist"]);

const fail = (message: string): never => {
  console.error(`create-panel: ${message}`);
  process.exit(1);
};

const name = process.argv[2] ?? fail("give a name, e.g. npm run create-panel -- acme-admin");
if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) fail(`"${name}" must be lowercase letters, digits and dashes`);

const target = resolve(ROOT, "apps", name);
if (existsSync(target)) fail(`${target} already exists`);

cpSync(STARTER, target, { recursive: true, filter: (source) => !SKIP.has(basename(source)) });

const pkgPath = resolve(target, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
pkg.name = name;
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);

console.log(`Created apps/${name}\n\nNext:\n  npm install\n  npm run dev -w ${name}`);
