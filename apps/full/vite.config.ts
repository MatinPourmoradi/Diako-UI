import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defaultClientConditions, defineConfig } from "vite";

const ui = (path: string) => fileURLToPath(new URL(`../../packages/ui/src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Listen on IPv4: on some Windows setups (VPN, proxy) localhost resolves to 127.0.0.1 and an IPv6-only server is unreachable.
  server: { host: "127.0.0.1" },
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
