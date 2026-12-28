import { useMemo, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { CopyButton } from "./copy-button.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    copyLabel: "Copy code",
    code: "Code",
  },
  fa: {
    copyLabel: "کپی کد",
    code: "کد",
  },
};

export interface CodeBlockProps {
  code: string;
  /** Shown in the header when there is no title ("json", "bash"). "text" turns highlighting off. */
  language?: string;
  /** Filename or label in the header bar. */
  title?: string;
  copyable?: boolean;
  /** Wrap long lines instead of scrolling sideways (logs). */
  wrap?: boolean;
  /** Visible lines before the block scrolls. Default 20. */
  maxLines?: number;
  /** Name of the scroll area for screen readers. Default: title, language or "Code". */
  "aria-label"?: string;
  copyLabel?: string;
  copiedLabel?: string;
  className?: string;
}

export interface CodeProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

const KEYWORDS =
  "const|let|var|function|return|if|else|for|while|import|from|export|default|async|await|new|class|extends|type|interface|true|false|null|undefined|def|in|of|try|catch|throw";
// One pass: comments, strings, numbers, keywords. Anything else stays plain text.
const TOKENS = new RegExp(
  String.raw`(\/\/[^\n]*|#(?=[\s!])[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|` +
    "`(?:\\\\.|[^`\\\\])*`" +
    String.raw`)|(\b\d+(?:\.\d+)?\b)|\b(${KEYWORDS})\b`,
  "g",
);
const CLASS = ["text-muted", "text-success-ink", "text-info-ink", "text-brand-ink"];

/** Light, dependency-free highlighting for snippets: comments, strings, numbers and common keywords. */
function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKENS)) {
    const at = match.index;
    if (at > last) out.push(code.slice(last, at));
    const group = match.slice(1).findIndex(Boolean);
    out.push(
      <span key={at} className={CLASS[group]}>
        {match[0]}
      </span>,
    );
    last = at + match[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

/**
 * Code or logs on a sunken ground with an optional filename bar and copy button. Always LTR and left
 * aligned, in every locale. The scroll area is focusable so keyboard users can scroll it.
 */
export function CodeBlock({
  code,
  language,
  title,
  copyable = true,
  wrap = false,
  maxLines = 20,
  "aria-label": ariaLabel,
  copyLabel,
  copiedLabel,
  className,
}: CodeBlockProps) {
  const texts = useText(TEXT);
  copyLabel ??= texts.copyLabel;
  const nodes = useMemo(() => (language === "text" ? code : highlight(code)), [code, language]);
  const heading = title ?? (language !== "text" ? language : undefined);
  const copy = copyable && <CopyButton value={code} label={copyLabel} copiedLabel={copiedLabel} />;

  return (
    <div
      dir="ltr"
      className={cn("relative overflow-hidden rounded-card bg-code-fill text-start text-on-code", className)}
    >
      {heading ? (
        <div className="flex items-center justify-between gap-3 border-b border-default py-2 ps-4 pe-2 font-mono text-caption text-muted">
          <span className={cn("min-w-0 truncate", /[\u0600-\u06ff]/.test(title ?? "") && "font-sans")}>
            {heading}
          </span>
          {copy}
        </div>
      ) : (
        copy && <div className="absolute end-2 top-2">{copy}</div>
      )}
      <pre
        tabIndex={0}
        aria-label={ariaLabel ?? heading ?? texts.code}
        style={{ "--_lines": maxLines } as CSSProperties}
        className={cn(
          "m-0 max-h-[calc(var(--_lines)*1.25rem+2rem)] overflow-auto p-4 font-mono text-code outline-none",
          "focus-visible:shadow-[inset_0_0_0_2px_var(--field-border-focus)]",
          wrap ? "break-words whitespace-pre-wrap" : "whitespace-pre",
          !heading && copyable && "pe-12",
        )}
      >
        <code>{nodes}</code>
      </pre>
    </div>
  );
}

/** Inline code chip for identifiers and short values inside prose. Always LTR. */
export function Code({ className, children, ...props }: CodeProps) {
  return (
    <code
      dir="ltr"
      {...props}
      className={cn(
        "rounded-check bg-code-fill px-1.5 py-px font-mono text-[0.92em] text-on-code [unicode-bidi:isolate]",
        className,
      )}
    >
      {children}
    </code>
  );
}
