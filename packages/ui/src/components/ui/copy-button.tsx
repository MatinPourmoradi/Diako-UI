import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn.ts";
import type { ButtonProps } from "./button.tsx";
import { IconButton } from "./icon-button.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    label: "Copy",
    copiedLabel: "Copied",
  },
  fa: {
    label: "کپی",
    copiedLabel: "کپی شد",
  },
};

export interface CopyButtonProps {
  value: string;
  /** Show the value in a read-only field beside the button (API keys, invite links). */
  showValue?: boolean;
  /** Let a long shown value wrap instead of truncating. Use it when the user must check the value by eye. */
  wrap?: boolean;
  /** Button name and tooltip. Default "Copy". */
  label?: string;
  /** Announced and shown for 2 s after copying. Default "Copied". */
  copiedLabel?: string;
  /** Bare button only; the field form always uses the small soft button. */
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  onCopy?: (value: string) => void;
  className?: string;
}

const COPIED_MS = 2000;

/** Copies text; falls back to a hidden textarea where the async Clipboard API is missing (plain http). */
export async function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;inset-block-start:-100vh;opacity:0";
  document.body.append(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("Copy failed");
}

const svg = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/**
 * A copy action with a confirmed state: the button turns success with a check for 2 s and announces
 * "Copied". Bare, it sits next to text; with showValue it is a read-only mono field (always LTR).
 */
export function CopyButton({
  value,
  showValue = false,
  wrap = false,
  label,
  copiedLabel,
  variant = "ghost",
  size = "sm",
  onCopy,
  className,
}: CopyButtonProps) {
  const texts = useText(TEXT);
  label ??= texts.label;
  copiedLabel ??= texts.copiedLabel;
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await copyText(value);
    } catch {
      return;
    }
    onCopy?.(value);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_MS);
  };

  const button = (
    <IconButton
      size={showValue ? "sm" : size}
      variant={showValue ? "soft" : variant}
      aria-label={copied ? copiedLabel : label}
      onClick={copy}
      data-copied={copied || undefined}
      className={cn(
        "shrink-0",
        copied && "bg-success text-on-success hover:bg-success",
        showValue && !copied && "bg-surface",
        showValue && "rounded-[max(0px,calc(var(--radius-field)-0.25rem))]",
        !showValue && className,
      )}
      icon={
        copied ? (
          <svg {...svg}>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        ) : (
          <svg {...svg}>
            <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
            <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
          </svg>
        )
      }
    />
  );
  const status = (
    <span aria-live="polite" className="sr-only">
      {copied ? copiedLabel : ""}
    </span>
  );

  if (!showValue) {
    return (
      <>
        {button}
        {status}
      </>
    );
  }
  return (
    <span
      data-copied={copied || undefined}
      className={cn(
        "inline-flex max-w-full items-center gap-2 rounded-field bg-field-soft ps-(--pad-field-x) pe-1",
        wrap ? "min-h-(--control-md) py-1" : "h-(--control-md)",
        className,
      )}
    >
      <span
        dir="ltr"
        title={wrap ? undefined : value}
        className={cn(
          "min-w-0 font-mono text-code text-primary",
          wrap ? "break-all" : "truncate whitespace-nowrap",
        )}
      >
        {value}
      </span>
      {button}
      {status}
    </span>
  );
}
