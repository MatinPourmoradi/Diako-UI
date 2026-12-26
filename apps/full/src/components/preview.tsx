import { IconButton, SlideToggle } from "diakokit";
import { RotateCcw } from "lucide-react";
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
export function Preview({ children, start }: { children: ReactNode; start?: ReactNode }) {
  const [theme, setTheme] = useState<PreviewTheme>("page");
  const [dir, setDir] = useState<PreviewDir>("page");
  // Bumping the key remounts the example, so entrance animations (reveal, count-up, typing) play again.
  const [run, setRun] = useState(0);

  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-card border border-subtle">
      {/* One row that scrolls sideways on a phone; three rows of switches would push the example away. */}
      {/* Contained: the switches' hidden inputs are `fixed`, and a page full of them gave Chrome a hundred layers to sort per frame. */}
      <div className="soft-x flex items-center gap-2 overflow-x-auto border-b contain-layout border-subtle bg-tile-quiet p-2 [scrollbar-width:none] *:shrink-0">
        <div className="me-auto">{start}</div>
        <SlideToggle aria-label="Preview theme" options={THEMES} value={theme} onValueChange={setTheme} />
        <SlideToggle aria-label="Preview direction" options={DIRS} value={dir} onValueChange={setDir} />
        <IconButton
          size="sm"
          variant="ghost"
          icon={<RotateCcw className="rtl:-scale-x-100" />}
          aria-label="Replay example"
          onClick={() => setRun((value) => value + 1)}
        />
      </div>
      <div
        key={run}
        data-theme={theme === "page" ? undefined : theme}
        dir={dir === "page" ? undefined : dir}
        lang={dir === "rtl" ? "fa" : dir === "ltr" ? "en" : undefined}
        className="nests-none bg-surface text-primary"
      >
        <div className="soft-x flex min-h-40 flex-wrap items-center justify-center gap-4 overflow-x-auto p-(--pad-card)">
          {children}
        </div>
      </div>
    </div>
  );
}
