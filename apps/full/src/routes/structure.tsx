import { breadcrumbs, pageMeta } from "../lib/seo.ts";

export const meta = () =>
  pageMeta({
    title: "Project structure",
    description:
      "How the Diako UI repository is laid out: the component package, the docs site, the starter and the design tokens.",
    path: "/docs/structure",
    data: [breadcrumbs({ name: "Home", path: "/" }, { name: "Project structure", path: "/docs/structure" })],
  });

export { ProjectStructurePage as default } from "../pages/project-structure-page.tsx";
