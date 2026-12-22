import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defaultClientConditions, defineConfig } from "vite";

const ui = (path: string) => fileURLToPath(new URL(`../../packages/ui/src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The kit is one file on purpose.
    chunkSizeWarningLimit: 750,
    rolldownOptions: {
      output: {
        codeSplitting: {
          // One file for the kit and one for React, instead of two hundred small requests per page.
          groups: [
            {
              name: "react",
              test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/,
              priority: 2,
            },
            {
              name: "kit",
              test: /packages[\\/]ui[\\/]src|node_modules[\\/]@(base-ui|floating-ui)/,
              priority: 1,
            },
          ],
        },
      },
    },
  },
  // Listen on IPv4: on some Windows setups (VPN, proxy) localhost resolves to 127.0.0.1 and an IPv6-only server is unreachable.
  server: { host: "127.0.0.1" },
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
