import { breadcrumbs, pageMeta } from "../lib/seo.ts";

export const meta = () =>
  pageMeta({
    title: "Getting started",
    description:
      "Start a React admin panel with one command, or add Diako UI to a project you already have. Works with React 19, Tailwind CSS v4 and TypeScript.",
    path: "/docs/start",
    data: [breadcrumbs({ name: "Home", path: "/" }, { name: "Getting started", path: "/docs/start" })],
  });

export { StartPage as default } from "../pages/start-page.tsx";
