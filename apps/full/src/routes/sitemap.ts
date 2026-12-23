import { pageUrl } from "../lib/seo.ts";
import { PAGES } from "../pages.ts";

/** Written to sitemap.xml while the site is built. */
export const loader = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map(
      (path) => `  <url><loc>${pageUrl(path)}</loc></url>`,
    ).join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
