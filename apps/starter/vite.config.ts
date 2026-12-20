import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defaultClientConditions, defineConfig } from "vite";

const ui = (path: string) => fileURLToPath(new URL(`../../packages/ui/src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Use the workspace diakokit's src/, not a built dist/: JS through the "diakokit-source" export condition,
    // CSS through aliases (CSS resolvers ignore custom conditions).
    conditions: ["diakokit-source", ...defaultClientConditions],
    alias: [
      { find: /^diakokit\/(globals|tokens\.vars)\.css$/, replacement: ui("styles/$1.css") },
      { find: /^diakokit\/themes\/(.+)$/, replacement: ui("themes/$1") },
    ],
  },
});
