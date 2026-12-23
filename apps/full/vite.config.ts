import { setDefaultResultOrder } from "node:dns";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { reactRouter } from "@react-router/dev/vite";
import { defaultClientConditions, defaultServerConditions, defineConfig, type Plugin } from "vite";

// Some Windows setups (VPN, proxy) block the IPv6 localhost, which Node would pick first.
setDefaultResultOrder("ipv4first");

const ui = (path: string) => fileURLToPath(new URL(`../../packages/ui/src/${path}`, import.meta.url));

/** `npm run preview` answers like the static host: a folder gets its slash, an unknown address gets 404.html. */
const likeTheHost: Plugin = {
  name: "like-the-host",
  configurePreviewServer(server) {
    const file = (path: string) => fileURLToPath(new URL(`dist/client/${path}`, import.meta.url));
    server.middlewares.use((request, response, next) => {
      // The build asks this server for the pages it is still making; 404.html is the last file it writes.
      if (!existsSync(file("404.html"))) return next();
      const { pathname, search } = new URL(request.url ?? "/", "http://localhost");
      const path = decodeURIComponent(pathname).slice(1);
      if (path && !path.endsWith("/") && existsSync(file(`${path}/index.html`))) {
        response.writeHead(301, { Location: `${pathname}/${search}` }).end();
      } else if (!existsSync(file(path.endsWith("/") || !path ? `${path}index.html` : path))) {
        response.writeHead(404, { "Content-Type": "text/html" }).end(readFileSync(file("404.html")));
      } else next();
    });
  },
};

export default defineConfig(({ isSsrBuild }) => ({
  // Set by the deploy when the site lives in a folder of its host.
  base: process.env.SITE_BASE ?? "/",
  plugins: [reactRouter(), tailwindcss(), likeTheHost],
  build: isSsrBuild
    ? {}
    : {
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
  ssr: {
    noExternal: ["diakokit"],
    resolve: { conditions: ["diakokit-source", ...defaultServerConditions] },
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
}));
