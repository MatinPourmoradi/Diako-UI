import type { MetaDescriptor } from "react-router";
import { REPO_URL, SITE_NAME, SITE_URL } from "../site.ts";

interface PageSeo {
  /** Without the site's name. */
  title: string;
  description: string;
  /** From the site's root; "/" for the home page. */
  path: string;
  /** Structured data (schema.org) besides the page's place in the site. */
  data?: Record<string, unknown>[];
}

/** Folders are served with a trailing slash, so links that search engines see carry one. */
export const pageUrl = (path: string) => `${SITE_URL}${path.endsWith("/") ? path : `${path}/`}`;

/** Search results cut longer texts off mid-word. */
const MAX_DESCRIPTION = 160;
export function plainText(markdown: string) {
  const text = markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length <= MAX_DESCRIPTION
    ? text
    : `${text.slice(0, MAX_DESCRIPTION - 1).replace(/\s+\S*$/, "")}…`;
}

/** Title, description, share card and structured data of one page. */
export function pageMeta({ title, description, path, data = [] }: PageSeo): MetaDescriptor[] {
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;
  const url = pageUrl(path);
  const image = `${SITE_URL}/share.png`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Diako UI, a React kit for panels" },
    { name: "twitter:card", content: "summary_large_image" },
    ...data.map((item) => ({ "script:ld+json": { "@context": "https://schema.org", ...item } })),
  ];
}

export const breadcrumbs = (...trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(({ name, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: pageUrl(path),
  })),
});

export const softwareData = {
  "@type": "SoftwareSourceCode",
  name: SITE_NAME,
  url: pageUrl("/"),
  codeRepository: REPO_URL,
  programmingLanguage: "TypeScript",
  runtimePlatform: "React",
  license: "https://opensource.org/license/mit",
};
