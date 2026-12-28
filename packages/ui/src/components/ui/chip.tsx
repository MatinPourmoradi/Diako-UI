import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { CloseIcon } from "./status-icons.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    remove: (name: unknown) => `Remove ${name}`,
  },
  fa: {
    remove: (name: unknown) => `حذف ${name}`,
  },
};

type ChipTone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";

export interface ChipProps extends Omit<ComponentProps<"button">, "children"> {
  /** A toggle chip (filters): pressed takes the selection colour. Leave undefined for a plain chip. */
  selected?: boolean;
  /** sm 22 · md 32 (default) · lg 40 px tall. */
  size?: "sm" | "md" | "lg";
  /** Colour of the chip. Default neutral. */
  tone?: ChipTone;
  /** outline (default): hairline border; solid: filled; soft: a tint; dot: outline with a dot in the tone. */
  variant?: "outline" | "solid" | "soft" | "dot";
  /** Corner shape. Default full (a pill). */
  radius?: "full" | "md" | "sm" | "none";
  /** Leading icon (start content). */
  icon?: ReactNode;
  /** An Avatar at inline-start, sized to the chip. */
  avatar?: ReactNode;
  /** Trailing icon (end content); not shown when onRemove is set. */
  endIcon?: ReactNode;
  /** Shows × at inline-end. */
  onRemove?: () => void;
  /** The remove button's name; defaults to "Remove {label}". */
  removeLabel?: string;
  children: string;
}

const SIZE = {
  sm: "[--chip-h:var(--badge-height)] gap-1 [&_svg]:size-3",
  md: "[--chip-h:var(--control-sm)] gap-1.5 [&_svg]:size-(--icon-sm)",
  lg: "[--chip-h:var(--control-md)] gap-2 text-label [&_svg]:size-(--icon-md)",
} as const;

const PAD = { sm: "px-2", md: "px-3", lg: "px-4" } as const;

const RADIUS = { full: "rounded-full", md: "rounded-md", sm: "rounded-sm", none: "rounded-none" } as const;

const SOLID: Record<ChipTone, string> = {
  neutral: "border-transparent bg-inverse text-on-inverse",
  brand: "border-transparent bg-brand text-on-brand",
  success: "border-transparent bg-success text-on-success",
  warning: "border-transparent bg-warning text-on-warning",
  danger: "border-transparent bg-danger text-on-danger",
  info: "border-transparent bg-info text-on-info",
};

const SOFT: Record<ChipTone, string> = {
  neutral: "border-transparent bg-badge-neutral text-on-badge-neutral",
  brand: "border-transparent bg-brand-subtle text-brand-ink",
  success: "border-transparent bg-success-subtle text-success-ink",
  warning: "border-transparent bg-warning-subtle text-warning-ink",
  danger: "border-transparent bg-danger-subtle text-danger-ink",
  info: "border-transparent bg-info-subtle text-info-ink",
};

const OUTLINE: Record<ChipTone, string> = {
  neutral: "border-default bg-raised text-primary",
  brand: "border-brand bg-raised text-brand-ink",
  success: "border-success bg-raised text-success-ink",
  warning: "border-warning bg-raised text-warning-ink",
  danger: "border-danger bg-raised text-danger-ink",
  info: "border-info bg-raised text-info-ink",
};

const DOT: Record<ChipTone, string> = {
  neutral: "bg-muted",
  brand: "bg-brand",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
};

const SHELL =
  "inline-flex h-(--chip-h) max-w-full shrink-0 items-center border text-label-sm whitespace-nowrap " +
  "transition-[background-color,border-color,color,opacity] duration-(--duration-fast)";

const PRESSABLE =
  "inline-flex h-full min-w-0 items-center gap-[inherit] rounded-[inherit] outline-none " +
  "transition-[scale] duration-(--duration-micro) focus-visible:shadow-focus [&_svg]:shrink-0 [&_svg]:stroke-[1.5]";

/**
 * A pill for filters, tags and multi-value input: a toggle (aria-pressed), removable (× at inline-end), or
 * both. Not a status indicator: that is Badge. The remove button is a sibling of the label, never nested.
 */
export function Chip({
  selected,
  size = "md",
  tone = "neutral",
  variant = "outline",
  radius = "full",
  icon,
  avatar,
  endIcon,
  onRemove,
  removeLabel,
  disabled,
  className,
  children,
  ...props
}: ChipProps) {
  const texts = useText(TEXT);
  const toggle = selected !== undefined || props.onClick !== undefined;
  const pressed = selected === true;
  const look = pressed
    ? "border-selected bg-selected text-on-selected"
    : variant === "solid"
      ? SOLID[tone]
      : variant === "soft"
        ? SOFT[tone]
        : variant === "dot"
          ? OUTLINE.neutral
          : OUTLINE[tone];

  const content = (
    <>
      {avatar && (
        <span
          aria-hidden
          className="-ms-[calc(var(--chip-h)/2-0.375rem)] inline-flex *:size-[calc(var(--chip-h)-0.375rem)]! *:text-[calc((var(--chip-h)-0.375rem)*0.4)]!"
        >
          {avatar}
        </span>
      )}
      {variant === "dot" && !pressed && (
        <span aria-hidden className={cn("size-2 shrink-0 rounded-full", DOT[tone])} />
      )}
      {icon && (
        <span aria-hidden className="inline-flex">
          {icon}
        </span>
      )}
      <span className="truncate">{children}</span>
      {endIcon && !onRemove && (
        <span aria-hidden className="inline-flex">
          {endIcon}
        </span>
      )}
    </>
  );

  return (
    <span
      aria-disabled={disabled || undefined}
      className={cn(
        SHELL,
        SIZE[size],
        RADIUS[radius],
        look,
        toggle && !disabled && !pressed && variant !== "solid" && "hover:bg-hover",
        disabled && "opacity-(--opacity-disabled)",
        onRemove && "pe-0.5",
        className,
      )}
    >
      {toggle ? (
        <button
          {...props}
          type="button"
          disabled={disabled}
          aria-pressed={selected}
          className={cn(
            PRESSABLE,
            PAD[size],
            "cursor-pointer active:scale-(--scale-press) disabled:cursor-not-allowed disabled:active:scale-100",
          )}
        >
          {content}
        </button>
      ) : (
        <span className={cn(PRESSABLE, PAD[size], disabled && "cursor-not-allowed")}>{content}</span>
      )}
      {onRemove && (
        <button
          type="button"
          disabled={disabled}
          aria-label={removeLabel ?? texts.remove(children)}
          onClick={onRemove}
          className="-ms-1.5 grid size-[calc(var(--chip-h)-0.5rem)] shrink-0 cursor-pointer place-items-center rounded-[inherit] opacity-72 outline-none transition-[opacity,background-color] duration-(--duration-fast) hover:bg-current/15 hover:opacity-100 focus-visible:shadow-focus disabled:cursor-not-allowed disabled:hover:bg-transparent"
        >
          <CloseIcon className="size-[calc(var(--chip-h)*0.45)]" />
        </button>
      )}
    </span>
  );
}
