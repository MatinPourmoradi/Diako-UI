#!/usr/bin/env node
/**
 * npm create diakokit@latest <name>             → ./<name>, diakokit installed from npm
 * npm create diakokit@latest <name> -- --copy   → same, with diakokit's source in src/diakokit/ to edit freely
 * Also through pnpm, yarn and bun, which take --copy without the extra dashes.
 */
import { appendFileSync, cpSync, existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { basename, dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// Every package manager says who it is in this variable: "pnpm/10.29.2 npm/? node/v22 …".
const agent = process.env.npm_config_user_agent ?? "";
const manager = /^(pnpm|yarn|bun)\//.exec(agent)?.[1] ?? "npm";
const TEMPLATE = resolve(dirname(fileURLToPath(import.meta.url)), "template");

const fail = (message) => {
  console.error(`create-diakokit: ${message}`);
  process.exit(1);
};

let parsed;
try {
  parsed = parseArgs({
    allowPositionals: true,
    options: { copy: { type: "boolean", default: false }, help: { type: "boolean", short: "h" } },
  });
} catch (error) {
  fail(error.message);
}
const { values, positionals } = parsed;
// Windows PowerShell's npm shim can drop the `--`, so npm takes --copy as its own config and passes it as an env var.
const copy = values.copy || process.env.npm_config_copy === "true";

if (values.help || positionals.length === 0) {
  const usage = {
    npm: "npm create diakokit@latest <name> [-- --copy]",
    pnpm: "pnpm create diakokit@latest <name> [--copy]",
    yarn: "yarn create diakokit <name> [--copy]",
    bun: "bun create diakokit@latest <name> [--copy]",
  };
  console.log(`Usage: ${usage[manager]}

  <name>   folder to create (lowercase letters, digits and dashes)
  --copy   put diakokit's source in src/diakokit/ instead of installing the package`);
  process.exit(values.help ? 0 : 1);
}

const target = resolve(positionals[0]);
const name = basename(target);
if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) fail(`"${name}" must be lowercase letters, digits and dashes`);
if (existsSync(target)) fail(`${target} already exists`);

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const write = (path, text) => writeFileSync(resolve(target, path), text);
const writeJson = (path, data) => write(path, `${JSON.stringify(data, null, 2)}\n`);

cpSync(resolve(TEMPLATE, "app"), target, { recursive: true });
renameSync(resolve(target, "gitignore"), resolve(target, ".gitignore"));

// Yarn 2 and newer leave out node_modules unless told otherwise, and Vite does not support that.
if (manager === "yarn" && !agent.startsWith("yarn/1.")) {
  write(".yarnrc.yml", "nodeLinker: node-modules\n");
  appendFileSync(resolve(target, ".gitignore"), ".yarn/install-state.gz\n");
}

const pkg = readJson(resolve(target, "package.json"));
pkg.name = name;

if (copy) {
  cpSync(resolve(TEMPLATE, "diakokit"), resolve(target, "src/diakokit"), { recursive: true });
  delete pkg.dependencies.diakokit;
  Object.assign(pkg.dependencies, readJson(resolve(TEMPLATE, "copy-dependencies.json")));

  const tsconfig = readJson(resolve(target, "tsconfig.json"));
  tsconfig.compilerOptions.paths = { diakokit: ["./src/diakokit/index.ts"] };
  writeJson("tsconfig.json", tsconfig);
  write("src/styles.css", '@import "./diakokit/styles/globals.css";\n');
  write(
    "vite.config.ts",
    `import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // diakokit's source is in src/diakokit/; edit it freely.
    alias: [{ find: /^diakokit$/, replacement: "/src/diakokit/index.ts" }],
  },
});
`,
  );
}

pkg.dependencies = Object.fromEntries(
  Object.entries(pkg.dependencies).sort(([a], [b]) => a.localeCompare(b)),
);
writeJson("package.json", pkg);

console.log(`\nCreated ${name}${copy ? " (diakokit source in src/diakokit/)" : ""}\n\nNext:`);
console.log(`  cd ${relative(process.cwd(), target)}\n  ${manager} install\n  ${manager} run dev\n`);
