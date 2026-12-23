import type { Config } from "@react-router/dev/config";
import { existsSync } from "node:fs";
import { cp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { build } from "vite";
import { PAGES } from "./src/pages.ts";

/** Set by the deploy when the site lives in a folder of its host, e.g. "/Diako-UI/". */
const base = process.env.SITE_BASE ?? "/";

/** Pages are written into the host's folder, next to their assets; the host wants them side by side. */
async function unfold(client: string) {
  const pages = join(client, base);
  await cp(pages, client, { recursive: true });
  await rm(pages, { recursive: true });
}

/** The demo panel (apps/demo) is an app of its own, served from the site's /demo/ folder. */
async function addDemo(client: string) {
  const demo = `${base}demo/`;
  await build({
    root: resolve(import.meta.dirname, "../demo"),
    base: demo,
    logLevel: "warn",
    build: { outDir: resolve(client, "demo"), emptyOutDir: true },
  });
  // It has one file for all its pages, so the 404 page hands their addresses back to it.
  const page = join(client, "404.html");
  const toDemo =
    `<script>if(location.pathname.startsWith("${demo}"))location.replace("${demo}?/"` +
    `+location.pathname.slice(${demo.length})+location.search.replace("?","&")+location.hash)</script>`;
  await writeFile(page, (await readFile(page, "utf8")).replace("<head>", `<head>${toDemo}`));
}

export default {
  appDirectory: "src",
  buildDirectory: "dist",
  basename: base,
  // Every page is rendered while the site is built and served as a file: no server, and search engines get all of it.
  ssr: false,
  prerender: [...PAGES, "/sitemap.xml"],
  async buildEnd({ reactRouterConfig: { buildDirectory } }) {
    const client = join(buildDirectory, "client");
    // The page without a page: static hosts answer an unknown address with 404.html.
    const fallback = join(client, "__spa-fallback.html");
    await rename(existsSync(fallback) ? fallback : join(client, "index.html"), join(client, "404.html"));
    if (base !== "/") await unfold(client);
    await addDemo(client);
  },
} satisfies Config;
