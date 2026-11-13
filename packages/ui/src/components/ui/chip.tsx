import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { CloseIcon } from "./status-icons.tsx";

export interface ChipProps extends Omit<ComponentProps<"button">, "children"> {
  /** A toggle chip (filters): pressed takes the selection colour. Leave undefined for a plain chip. */
  selected?: boolean;
  icon?: ReactNode;
  /** Shows × at inline-end. */
  onRemove?: () => void;
  /** The remove button's name; defaults to "Remove {label}". */
  removeLabel?: string;
  children: string;
}

const SHELL =
  "inline-flex h-(--control-sm) max-w-full shrink-0 items-center rounded-full border text-label-sm whitespace-nowrap " +
  "transition-[background-color,border-color,color] duration-(--duration-fast)";

const PRESSABLE =
  "inline-flex h-full min-w-0 cursor-pointer items-center gap-1.5 rounded-full px-3 outline-none " +
  "transition-[scale] duration-(--duration-micro) active:scale-(--scale-press) focus-visible:shadow-focus " +
  "disabled:cursor-not-allowed disabled:opacity-(--opacity-disabled) [&_svg]:size-(--icon-sm) [&_svg]:stroke-[1.5]";

/**
 * A 32px pill for filters and multi-value input: a toggle (aria-pressed), removable (× at inline-end), or
 * both. Not a status indicator: that is Badge. The remove button is a sibling of the label, never nested.
 */
export function Chip({ selected, icon, onRemove, removeLabel, className, children, ...props }: ChipProps) {
  const toggle = selected !== undefined || props.onClick !== undefined;
  const pressed = selected === true;
  return (
    <span
      className={cn(
        SHELL,
        pressed
          ? "border-selected bg-selected text-on-selected"
          : "border-default bg-raised text-primary hover:bg-hover",
        onRemove && "pe-0.5",
        className,
      )}
    >
      {toggle ? (
        <button {...props} type="button" aria-pressed={selected} className={PRESSABLE}>
          {icon && (
            <span aria-hidden className="inline-flex">
              {icon}
            </span>
          )}
          <span className="truncate">{children}</span>
        </button>
      ) : (
        <span className={cn(PRESSABLE, "cursor-default active:scale-100")}>
          {icon && (
            <span aria-hidden className="inline-flex">
              {icon}
            </span>
          )}
          <span className="truncate">{children}</span>
        </span>
      )}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel ?? `Remove ${children}`}
          onClick={onRemove}
          className="-ms-1.5 grid size-6 shrink-0 cursor-pointer place-items-center rounded-full opacity-72 outline-none transition-[opacity,background-color] duration-(--duration-fast) hover:bg-current/15 hover:opacity-100 focus-visible:shadow-focus"
        >
          <CloseIcon className="size-3.5" />
        </button>
      )}
    </span>
  );
}
