import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useTypeOnce } from "../../lib/motion.ts";
import { Divider } from "../ui/divider.tsx";
import { Kbd } from "../ui/kbd.tsx";
import { DateDisc } from "./date-disc.tsx";

export interface HeroBandProps {
  date: Date;
  calendar?: "gregory" | "persian";
  /** The page's <h1>. */
  greeting: string;
  /** The one forward action (a CtaButton). */
  cta?: ReactNode;
  /** Round actions beside the CTA (RingButtons). */
  actions?: ReactNode;
  /** A large command prompt; focusing it (or pressing the shortcut) is the hook to open a CommandPalette. */
  prompt?: { placeholder: string; onFocus?: () => void; shortcut?: string[] };
  /** Type the greeting once per session. Default true. */
  typeOnce?: boolean;
  className?: string;
}

/** ["Mod", "K"] matches ⌘K on Apple devices and Ctrl+K elsewhere. */
function matchesShortcut(event: KeyboardEvent, shortcut: string[]) {
  const key = shortcut.at(-1)?.toLowerCase();
  const needsMod = shortcut.includes("Mod");
  return event.key.toLowerCase() === key && (!needsMod || event.metaKey || event.ctrlKey);
}

function Greeting({ text, typeOnce }: { text: string; typeOnce: boolean }) {
  const typedRef = useRef<HTMLSpanElement>(null);
  useTypeOnce(typedRef, typeOnce ? text : "", { key: `hero:${text}` });
  return (
    <h1 className="text-display-md rtl:text-fa-h1">
      <span className="sr-only">{text}</span>
      {typeOnce ? <span ref={typedRef} aria-hidden /> : <span aria-hidden>{text}</span>}
    </h1>
  );
}

/**
 * The opening band of the home dashboard: today's date in a disc, the one thing to do next, and a large
 * command prompt. The greeting types once per session; the band rises in before the tiles.
 */
export function HeroBand({
  date,
  calendar,
  greeting,
  cta,
  actions,
  prompt,
  typeOnce = true,
  className,
}: HeroBandProps) {
  const promptRef = useRef<HTMLInputElement>(null);
  const shortcut = prompt?.shortcut;

  useEffect(() => {
    if (!shortcut) return;
    const focusPrompt = (event: KeyboardEvent) => {
      if (!matchesShortcut(event, shortcut)) return;
      event.preventDefault();
      promptRef.current?.focus();
    };
    window.addEventListener("keydown", focusPrompt);
    return () => window.removeEventListener("keydown", focusPrompt);
  }, [shortcut]);

  return (
    <section
      className={cn(
        "flex animate-[hl-rise_var(--duration-slower)_var(--ease-expo)_backwards] flex-wrap items-center justify-between",
        "gap-8 rounded-tile bg-tile-quiet px-(--pad-page-x) py-8",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-5">
        <DateDisc date={date} calendar={calendar} />
        {(cta || actions) && <Divider orientation="vertical" className="h-12" />}
        {cta}
        {actions}
      </div>
      {/* A div, not a label: a heading cannot sit inside a label. The input carries its own aria-label. */}
      <div className="flex max-w-140 min-w-70 flex-1 items-center gap-5">
        <div className="grid min-w-0 flex-1">
          <Greeting text={greeting} typeOnce={typeOnce} />
          {prompt && (
            <input
              ref={promptRef}
              type="text"
              aria-label={prompt.placeholder}
              placeholder={prompt.placeholder}
              onFocus={prompt.onFocus}
              className="w-full bg-transparent text-h1 font-normal text-primary caret-brand outline-none placeholder:text-muted rtl:text-fa-h2"
            />
          )}
        </div>
        {prompt && shortcut && <Kbd keys={shortcut} className="shrink-0" />}
      </div>
    </section>
  );
}
