import { useEffect, useMemo, useState, type ReactNode } from "react";
import { highlight } from "sugar-high";

type Language = "tsx" | "ts" | "bash" | "text";

interface CodeBlockProps {
  code: string;
  /** tsx and ts are highlighted with line numbers; bash and text are shown as they are. */
  language?: Language;
  /** Shown in the header instead of the language (a file name, "Dependencies", a switch). */
  label?: ReactNode;
}

const LANGUAGE_LABEL: Record<Language, string> = {
  tsx: "TSX",
  ts: "TypeScript",
  bash: "Terminal",
  text: "Text",
};
const HIGHLIGHTED: Language[] = ["tsx", "ts"];
/** CodeBlock spec: never more than ~20 visible lines without a way to collapse. */
const COLLAPSED_LINES = 16;
const COPIED_MS = 2000;

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="h-(--control-sm) rounded-control px-(--pad-control-x-sm) text-label-sm text-secondary transition-colors duration-(--duration-fast) hover:bg-hover hover:text-primary focus-visible:shadow-focus focus-visible:outline-none"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

/**
 * Source code for the docs: a header with the language (or a label) and Copy, syntax colours from Diako
 * tokens with line numbers, and long blocks collapsed to 16 lines. Always LTR, in every locale; Copy always
 * copies the whole code.
 */
export function CodeBlock({ code, language = "tsx", label }: CodeBlockProps) {
  const [expanded, setExpanded] = useState(false);
  const source = code.trimEnd();
  const lines = source.split("\n");
  const collapsible = lines.length > COLLAPSED_LINES + 2;
  const shown = collapsible && !expanded ? lines.slice(0, COLLAPSED_LINES).join("\n") : source;
  const isHighlighted = HIGHLIGHTED.includes(language);
  // sugar-high escapes the source and wraps tokens in spans coloured by the --sh-* variables in code.css.
  const html = useMemo(() => (isHighlighted ? highlight(shown) : ""), [isHighlighted, shown]);

  return (
    <div dir="ltr" className="min-w-0 overflow-hidden rounded-card bg-code-fill text-on-code">
      <div className="flex items-center justify-between gap-3 border-b border-subtle py-1 ps-(--pad-card-compact) pe-1">
        <span className="min-w-0 font-mono text-caption text-muted">{label ?? LANGUAGE_LABEL[language]}</span>
        <CopyButton code={source} />
      </div>
      <pre className="soft-x overflow-x-auto p-(--pad-card-compact) font-mono text-code">
        {isHighlighted ? (
          <code className="code-block" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <code>{shown}</code>
        )}
      </pre>
      {collapsible && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className="w-full border-t border-subtle py-2 text-label-sm text-secondary transition-colors duration-(--duration-fast) hover:bg-hover hover:text-primary focus-visible:shadow-focus focus-visible:outline-none"
        >
          {expanded ? "Show less" : `Show all ${lines.length} lines`}
        </button>
      )}
    </div>
  );
}
