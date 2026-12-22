import { useEffect } from "react";
import { catalogGroups } from "../docs/catalog.ts";
import { ComponentIndex } from "../home/component-index.tsx";
import { Hero } from "../home/hero.tsx";
import { Showcase } from "../home/showcase.tsx";
import { Start } from "../home/start.tsx";
import { ThemeStudio } from "../home/theme-studio.tsx";
import { SiteFooter } from "../layout/site-footer.tsx";

const COMPONENT_COUNT = catalogGroups.reduce((sum, [, entries]) => sum + entries.length, 0);

export function HomePage() {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0 });
  }, []);
  return (
    <main className="flex flex-col gap-(--gap-bento)">
      <Hero componentCount={COMPONENT_COUNT} />
      <Showcase />
      <ThemeStudio />
      <ComponentIndex componentCount={COMPONENT_COUNT} />
      <Start />
      <SiteFooter />
    </main>
  );
}
