import { Suspense, useState, type ReactNode } from "react";
import { Link, Outlet } from "react-router";
import { DocsNav } from "./docs-nav.tsx";

const NAV_ID = "docs-nav";

function PageFallback() {
  return <div className="h-40 animate-pulse rounded-tile bg-tile-quiet" aria-busy="true" />;
}

/**
 * Docs shell: header with the preference switches, a sticky navigation rail from `lg`,
 * and a toggled navigation panel below it.
 */
export function DocsLayout({ toolbar }: { toolbar: ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="mx-auto flex max-w-(--content-max) flex-col gap-(--gap-bento) p-(--gap-bento)">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-tile bg-tile-quiet px-(--pad-tile) py-3">
        <button
          type="button"
          aria-expanded={navOpen}
          aria-controls={NAV_ID}
          onClick={() => setNavOpen((open) => !open)}
          className="h-(--control-sm) rounded-control bg-sunken px-(--pad-control-x-sm) text-label-sm text-primary focus-visible:shadow-focus lg:hidden"
        >
          {navOpen ? "Close menu" : "Menu"}
        </button>
        <Link to="/" className="text-h4 text-primary focus-visible:shadow-focus">
          Diako UI
        </Link>
        <div className="flex flex-1 flex-wrap items-center justify-end gap-2">{toolbar}</div>
      </header>

      <div className="grid grid-cols-1 items-start gap-(--gap-bento) lg:grid-cols-[var(--sidebar-width)_minmax(0,1fr)]">
        <aside
          id={NAV_ID}
          className={
            "rounded-tile bg-sidebar p-2 lg:sticky lg:top-(--gap-bento) lg:block " +
            "lg:max-h-[calc(100dvh-2*var(--gap-bento))] lg:overflow-y-auto " +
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
    </div>
  );
}
