import { useOutletContext } from "react-router";
import { catalogItems } from "../docs/catalog.ts";
import type { SiteContext } from "../hooks/use-preferences.ts";
import { pageMeta, softwareData } from "../lib/seo.ts";
import { HomePage } from "../pages/home-page.tsx";

export const meta = () =>
  pageMeta({
    title: "Diako UI: React components for admin panels",
    description: `${catalogItems.length} React components for admin panels and dashboards, built with Tailwind CSS v4 and TypeScript. Point at one to watch it work. Free and open source.`,
    path: "/",
    data: [softwareData],
  });

export default function Home() {
  const { update } = useOutletContext<SiteContext>();
  return <HomePage onPreference={update} />;
}
