import type { ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    loading: "Loading",
  },
  fa: {
    loading: "در حال بارگذاری",
  },
};

export interface SpinnerProps extends Omit<ComponentProps<"span">, "children"> {
  /** sm 16px (inside controls) · lg 32px (overlays). */
  size?: "sm" | "lg";
  /** `current` inherits the text colour; `brand` is violet. */
  tone?: "current" | "brand";
  /** `ring` while loading; `dots` while generating or streaming. */
  variant?: "ring" | "dots";
  /** Visible text beside the spinner; otherwise it becomes the accessible name. */
  label?: string;
}

const RING_SIZE = { sm: "size-4 border-2", lg: "size-8 border-3" } as const;
const DOT_DELAYS = ["", "[animation-delay:120ms]", "[animation-delay:240ms]"] as const;

function Ring({ size }: { size: NonNullable<SpinnerProps["size"]> }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block shrink-0 animate-spin-ring rounded-full border-current border-e-transparent",
        RING_SIZE[size],
      )}
    />
  );
}

function Dots() {
  return (
    <span aria-hidden className="inline-flex shrink-0 gap-1">
      {DOT_DELAYS.map((delay, index) => (
        <span key={index} className={cn("size-1.5 animate-typing-dot rounded-full bg-current", delay)} />
      ))}
    </span>
  );
}

/**
 * Says that work is in progress: a ring while loading, three dots while generating.
 * Announces itself as a status, unless it is decorative (`aria-hidden`), e.g. inside a loading Button.
 */
export function Spinner({
  size = "sm",
  tone = "current",
  variant = "ring",
  label,
  className,
  "aria-hidden": ariaHidden,
  "aria-label": ariaLabel,
  ...props
}: SpinnerProps) {
  const texts = useText(TEXT);
  const decorative = ariaHidden === true || ariaHidden === "true";
  return (
    <span
      {...props}
      aria-hidden={ariaHidden}
      role={decorative ? undefined : "status"}
      aria-label={decorative || label ? undefined : (ariaLabel ?? texts.loading)}
      className={cn("inline-flex items-center gap-3", label && "text-body text-secondary", className)}
    >
      {/* The tone colours the mark only, so a label keeps its own text colour. */}
      <span className={cn("inline-flex", tone === "brand" && "text-brand")}>
        {variant === "dots" ? <Dots /> : <Ring size={size} />}
      </span>
      {label}
    </span>
  );
}
