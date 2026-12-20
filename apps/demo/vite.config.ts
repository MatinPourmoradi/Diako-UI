import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defaultClientConditions, defineConfig } from "vite";

const ui = (path: string) => fileURLToPath(new URL(`../../packages/ui/src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Listen on IPv4: on some Windows setups localhost resolves to 127.0.0.1 and an IPv6-only server is unreachable.
  server: { host: "127.0.0.1" },
  build: {
    rolldownOptions: {
      output: {
        // React and the router change less often than the panel: their own files stay cached across deploys.
        codeSplitting: {
          groups: [
            { name: "react", test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: "router", test: /node_modules[\\/]react-router[\\/]/ },
            { name: "base-ui", test: /node_modules[\\/](@base-ui|@floating-ui)[\\/]/ },
          ],
        },
      },
    },
  },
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
