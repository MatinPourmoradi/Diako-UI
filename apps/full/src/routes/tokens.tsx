import { breadcrumbs, pageMeta } from "../lib/seo.ts";

export const meta = () =>
  pageMeta({
    title: "Design tokens",
    description:
      "The colours, type, spacing, corners and motion behind every Diako UI component. Change a token and the whole panel follows.",
    path: "/tokens",
    data: [breadcrumbs({ name: "Home", path: "/" }, { name: "Design tokens", path: "/tokens" })],
  });

export { TokensPage as default } from "../pages/tokens-page.tsx";
