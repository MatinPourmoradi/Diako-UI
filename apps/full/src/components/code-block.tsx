import { useEffect, useState } from "react";

const COPIED_MS = 2000;

/** Source code with a copy button. Always LTR, in every locale. */
export function CodeBlock({ code, label }: { code: string; label?: string }) {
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
    <div dir="ltr" className="relative min-w-0 overflow-hidden rounded-card bg-code-fill text-on-code">
      {label && <p className="px-(--pad-card-compact) pt-3 font-mono text-code text-muted">{label}</p>}
      <pre className="overflow-x-auto p-(--pad-card-compact) pe-24 font-mono text-code">
        <code>{code.trimEnd()}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="absolute inset-e-3 top-3 h-(--control-sm) rounded-control bg-tile px-(--pad-control-x-sm) text-label-sm text-primary transition-colors duration-(--duration-fast) hover:bg-hover focus-visible:shadow-focus"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
