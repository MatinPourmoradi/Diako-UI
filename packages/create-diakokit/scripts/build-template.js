/**
 * Builds template/ from the repo, so the published package needs nothing else:
 *  - template/app: apps/starter, made standalone (plain Vite config, tsconfig without the workspace base,
 *    diakokit from npm at the current version). `.gitignore` is stored as `gitignore`, since npm drops it.
 *  - template/diakokit: packages/ui/src, for `--copy`.
 * Runs on `npm pack`/`npm publish` (prepack). Needs `npm run generate` first (tokens.css is generated).
 */
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PKG = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = resolve(PKG, "../..");
const STARTER = resolve(ROOT, "apps/starter");
const UI = resolve(ROOT, "packages/ui");
const OUT = resolve(PKG, "template");
const APP = resolve(OUT, "app");
const SKIP = new Set(["node_modules", "dist"]);

if (!existsSync(resolve(UI, "src/styles/tokens.css"))) {
  console.error(
    "build-template: run `npm run generate` first (packages/ui/src/styles/tokens.css is missing)",
  );
  process.exit(1);
}

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const write = (path, text) => writeFileSync(resolve(APP, path), text);
const writeJson = (path, data) => write(path, `${JSON.stringify(data, null, 2)}\n`);

rmSync(OUT, { recursive: true, force: true });
cpSync(STARTER, APP, { recursive: true, filter: (source) => !SKIP.has(basename(source)) });
cpSync(resolve(UI, "src"), resolve(OUT, "diakokit"), { recursive: true });
cpSync(resolve(UI, "LICENSE"), resolve(OUT, "diakokit/LICENSE"));

const ui = readJson(resolve(UI, "package.json"));
const pkg = readJson(resolve(APP, "package.json"));
pkg.dependencies.diakokit = `^${ui.version}`;
writeJson("package.json", pkg);

const base = readJson(resolve(ROOT, "tsconfig.base.json"));
delete base.compilerOptions.customConditions;
writeJson("tsconfig.json", {
  compilerOptions: { ...base.compilerOptions, types: ["vite/client"] },
  include: ["src", "vite.config.ts"],
});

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
write("gitignore", "node_modules\ndist\n");

// What --copy adds to package.json: diakokit's own dependencies, plus gsap (loaded lazily by its motion helpers).
writeJson("../copy-dependencies.json", { ...ui.dependencies, gsap: ui.devDependencies.gsap });

console.log("build-template: template/ ready");
