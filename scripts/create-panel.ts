/**
 * Creates a new panel app from apps/starter.
 *
 *   npm run create-panel -- <name>                       → apps/<name>, using the workspace halokit
 *   npm run create-panel -- <name> --standalone          → ../<name>, a project outside this repo, halokit from npm
 *   npm run create-panel -- <name> --standalone --copy   → same, with halokit's source copied into src/halokit/
 *   add --out <dir> to choose the standalone folder.
 */
import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STARTER = resolve(ROOT, "apps/starter");
const UI = resolve(ROOT, "packages/ui");
const SKIP = new Set(["node_modules", "dist"]);

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    standalone: { type: "boolean", default: false },
    copy: { type: "boolean", default: false },
    out: { type: "string" },
  },
});

const fail = (message: string): never => {
  console.error(`create-panel: ${message}`);
  process.exit(1);
};

const name = positionals[0] ?? fail("give a name, e.g. npm run create-panel -- acme-admin");
if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) fail(`"${name}" must be lowercase letters, digits and dashes`);
if (values.copy && !values.standalone) fail("--copy only works with --standalone");
if (values.out && !values.standalone) fail("--out only works with --standalone");

const target = values.standalone
  ? resolve(values.out ?? resolve(ROOT, "..", name))
  : resolve(ROOT, "apps", name);
if (existsSync(target)) fail(`${target} already exists`);

const readJson = (path: string) => JSON.parse(readFileSync(path, "utf8"));
const write = (path: string, text: string) => writeFileSync(resolve(target, path), text);
const writeJson = (path: string, data: unknown) => write(path, `${JSON.stringify(data, null, 2)}\n`);

cpSync(STARTER, target, { recursive: true, filter: (source) => !SKIP.has(basename(source)) });

const pkg = readJson(resolve(target, "package.json"));
pkg.name = name;

if (values.standalone) {
  const ui = readJson(resolve(UI, "package.json"));
  const base = readJson(resolve(ROOT, "tsconfig.base.json"));
  delete base.compilerOptions.customConditions;
  const compilerOptions = { ...base.compilerOptions, types: ["vite/client"] };

  if (values.copy) {
    // halokit's source lives in src/halokit/ (same layout as the copy-in registry); "halokit" points at it.
    cpSync(resolve(UI, "src"), resolve(target, "src/halokit"), { recursive: true });
    delete pkg.dependencies.halokit;
    Object.assign(pkg.dependencies, ui.dependencies, { gsap: ui.devDependencies.gsap });
    compilerOptions.paths = { halokit: ["./src/halokit/index.ts"] };
    write("src/styles.css", '@import "./halokit/styles/globals.css";\n');
    write(
      "vite.config.ts",
      `import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // halokit's source is in src/halokit/; edit it freely.
    alias: [{ find: /^halokit$/, replacement: "/src/halokit/index.ts" }],
  },
});
`,
    );
  } else {
    pkg.dependencies.halokit = `^${ui.version}`;
    write(
      "vite.config.ts",
      `import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
`,
    );
  }

  writeJson("tsconfig.json", { compilerOptions, include: ["src", "vite.config.ts"] });
  write(".gitignore", "node_modules\ndist\n");
}

writeJson("package.json", pkg);

const where = relative(process.cwd(), target) || ".";
console.log(`Created ${name} in ${target}\n\nNext:`);
console.log(
  values.standalone
    ? `  cd ${where}\n  npm install\n  npm run dev`
    : `  npm install\n  npm run dev -w ${name}`,
);
