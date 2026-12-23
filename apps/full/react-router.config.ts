import type { Config } from "@react-router/dev/config";
import { existsSync } from "node:fs";
import { cp, rename, rm } from "node:fs/promises";
import { join } from "node:path";
import { PAGES } from "./src/pages.ts";

/** Set by the deploy when the site lives in a folder of its host, e.g. "/Diako-UI/". */
const base = process.env.SITE_BASE ?? "/";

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
    if (base === "/") return;
    // Pages are written into the host's folder, next to their assets; the host wants them side by side.
    const pages = join(client, base);
    await cp(pages, client, { recursive: true });
    await rm(pages, { recursive: true });
  },
} satisfies Config;
