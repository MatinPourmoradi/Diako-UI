import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { defineConfig } from "tsdown";

/**
 * One public entry per module that src/index.ts re-exports, named after its file:
 * `import { Button } from "diakokit/button"`. Bundlers then pull in only what is imported.
 */
const modules = [...readFileSync("src/index.ts", "utf8").matchAll(/from "\.\/([^"]+)"/g)].flatMap((m) =>
  m[1] ? [m[1]] : [],
);
const entry: Record<string, string> = { index: "src/index.ts" };
for (const file of new Set(modules)) {
  const name = basename(file)
    .replace(/\.tsx?$/, "")
    .replace(/\.generated$/, "");
  entry[name] = `src/${file}`;
}

/** Modules safe to import from a React Server Component; every other output file gets "use client". */
const SERVER_SAFE = /(^|\/)(index|cn|format|merge-refs|shortcut|tokens|runtime)\.js$/;

export default defineConfig({
  entry,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  // One output file per source module: shared code is not duplicated, and tree-shaking stays per file.
  unbundle: true,
  // Readable output: Tailwind scans dist/ for class names, so the class strings must stay intact.
  minify: false,
  sourcemap: true,
  dts: true,
  banner: ({ fileName }) =>
    fileName.endsWith(".js") && !SERVER_SAFE.test(fileName) ? '"use client";' : undefined,
  copy: [
    { from: "src/styles", to: "dist" },
    { from: "src/themes", to: "dist" },
  ],
  exports: {
    // Inside this monorepo the docs app resolves the "diakokit-source" condition straight to src/.
    devExports: "diakokit-source",
    customExports: (exports) => ({
      ...exports,
      // CSS resolvers ignore custom conditions; the docs app maps these to src/ with a Vite alias.
      "./globals.css": "./dist/styles/globals.css",
      "./tokens.vars.css": "./dist/styles/tokens.vars.css",
      "./themes/*": "./dist/themes/*",
    }),
  },
  // A publint or attw finding stops the build, so a broken package is never published.
  failOnWarn: true,
  publint: true,
  // CSS entry points have no types by design.
  attw: { profile: "esm-only", excludeEntrypoints: [/\.css$/] },
});
