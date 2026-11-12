import { SlideToggle } from "@halo/ui";
import { useState, type ReactNode } from "react";

type PreviewTheme = "page" | "light" | "dark";
type PreviewDir = "page" | "ltr" | "rtl";

const THEMES = [
  { value: "page", label: "Page" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

const DIRS = [
  { value: "page", label: "Page" },
  { value: "ltr", label: "LTR" },
  { value: "rtl", label: "RTL" },
] as const;

/**
 * Live stage for an example. Its own theme and direction switches re-scope the tokens on the stage only,
 * so one page can show light and dark, LTR and RTL side by side.
 */
export function Preview({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<PreviewTheme>("page");
  const [dir, setDir] = useState<PreviewDir>("page");

  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-card border border-subtle">
      <div className="flex flex-wrap items-center justify-end gap-2 border-b border-subtle bg-tile-quiet p-2">
        <SlideToggle aria-label="Preview theme" options={THEMES} value={theme} onValueChange={setTheme} />
        <SlideToggle aria-label="Preview direction" options={DIRS} value={dir} onValueChange={setDir} />
      </div>
      <div
        data-theme={theme === "page" ? undefined : theme}
        dir={dir === "page" ? undefined : dir}
        lang={dir === "rtl" ? "fa" : dir === "ltr" ? "en" : undefined}
        className="flex min-h-40 flex-wrap items-center justify-center gap-4 overflow-x-auto bg-surface p-(--pad-card) text-primary"
      >
        {children}
      </div>
    </div>
  );
}
