import { Suspense, useState } from "react";
import { Outlet } from "react-router";
import { DocsNav } from "./docs-nav.tsx";
import { PageFallback } from "./site-layout.tsx";

const NAV_ID = "docs-nav";

/** Docs frame: a sticky navigation rail from `lg`, and a toggled navigation panel below it. */
export function DocsLayout() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="grid grid-cols-1 items-start gap-(--gap-bento) lg:grid-cols-[var(--sidebar-width)_minmax(0,1fr)]">
      <button
        type="button"
        aria-expanded={navOpen}
        aria-controls={NAV_ID}
        onClick={() => setNavOpen((open) => !open)}
        className="h-(--control-md) rounded-control bg-tile px-(--pad-control-x) text-label text-primary outline-none focus-visible:shadow-focus lg:hidden"
      >
        {navOpen ? "Close the list" : "Browse components"}
      </button>
      <aside
        id={NAV_ID}
        className={
          // Above the veils: the rail has soft edges of its own.
          "rounded-tile bg-sidebar p-2 lg:sticky lg:top-(--site-sticky-top) lg:z-3 lg:flex " +
          "lg:max-h-[calc(100dvh-var(--site-sticky-top)-var(--gap-bento))] " +
          (navOpen ? "block" : "hidden")
        }
      >
        <DocsNav onNavigate={() => setNavOpen(false)} />
      </aside>
      <main className="min-w-0">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
