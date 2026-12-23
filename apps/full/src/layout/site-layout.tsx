import { Suspense, type ReactNode } from "react";
import { Outlet, useOutletContext } from "react-router";
import { Veils } from "../components/veils.tsx";
import { SiteHeader } from "./site-header.tsx";

export function PageFallback() {
  return <div className="h-[60vh] animate-pulse rounded-tile bg-tile-quiet" aria-busy="true" />;
}

/** Frame of every page: the floating header above the page's own layout, or above `children`. */
export function SiteLayout({ controls, children }: { controls: ReactNode; children?: ReactNode }) {
  const context: unknown = useOutletContext();
  return (
    <div className="mx-auto flex max-w-(--content-max) flex-col gap-(--gap-bento) p-(--gap-bento)">
      <SiteHeader controls={controls} />
      <Veils />
      <Suspense fallback={<PageFallback />}>{children ?? <Outlet context={context} />}</Suspense>
    </div>
  );
}
