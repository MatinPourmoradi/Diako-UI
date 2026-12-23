import { useHydrated } from "../lib/use-hydrated.ts";
import type { CSSProperties, ReactNode } from "react";

interface PanelWindowProps {
  /** What the address bar says after localhost. */
  path: string;
  /** Names in the sidebar; the first is the open page. */
  nav?: string[];
  /** Look of this window alone; the page around it keeps its own. */
  theme?: "light" | "dark";
  dir?: "ltr" | "rtl";
  tokens?: Record<string, string>;
  /** Only to look at: nothing in it can be pressed. */
  still?: boolean;
  className?: string;
  children: ReactNode;
}

/** A small browser window with a real page in it: what the code next to it gives you. */
export function PanelWindow({
  path,
  nav,
  theme,
  dir,
  tokens,
  still = false,
  className = "",
  children,
}: PanelWindowProps) {
  // The page inside has a title of its own, which does not belong in this page's HTML.
  const hydrated = useHydrated();
  return (
    <div
      className={`flex min-w-0 flex-col overflow-hidden rounded-tile border border-subtle bg-raised ${className}`}
    >
      <div dir="ltr" className="flex h-11 shrink-0 items-center gap-1.5 px-4">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-2.5 rounded-full bg-strong opacity-40" />
        ))}
        <span className="mx-auto truncate rounded-full bg-sunken px-4 py-1 font-mono text-caption text-muted">
          localhost:5173{path}
        </span>
        <span className="w-10" />
      </div>
      <div
        inert={still}
        dir={dir}
        lang={dir === "rtl" ? "fa" : undefined}
        data-theme={hydrated ? theme : undefined}
        data-panel={tokens ? "my-brand" : undefined}
        style={hydrated ? (tokens as CSSProperties | undefined) : undefined}
        className="flex min-h-96 flex-1 bg-canvas text-primary transition-colors duration-(--duration-slow)"
      >
        {nav && (
          <div className="flex w-32 shrink-0 flex-col gap-1 border-e border-subtle bg-sidebar p-2 text-body-sm max-sm:hidden">
            {nav.map((label, index) => (
              <span
                key={label}
                className={`truncate rounded-control px-3 py-1.5 ${
                  index === 0 ? "bg-sidebar-item-active text-on-sidebar-item-active" : "text-on-sidebar"
                }`}
              >
                {label}
              </span>
            ))}
          </div>
        )}
        <div className="grid min-w-0 flex-1 grid-cols-1 content-start gap-3 p-4">{hydrated && children}</div>
      </div>
    </div>
  );
}
