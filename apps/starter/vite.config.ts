import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defaultClientConditions, defineConfig } from "vite";

const ui = (path: string) => fileURLToPath(new URL(`../../packages/ui/src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Use the workspace halokit's src/, not a built dist/: JS through the "halokit-source" export condition,
    // CSS through aliases (CSS resolvers ignore custom conditions).
    conditions: ["halokit-source", ...defaultClientConditions],
    alias: [
      { find: /^halokit\/(globals|tokens\.vars)\.css$/, replacement: ui("styles/$1.css") },
      { find: /^halokit\/themes\/(.+)$/, replacement: ui("themes/$1") },
    ],
  },
});
