import { Toolbar } from "@base-ui/react/toolbar";
import { useRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useSharedIndicator } from "../../lib/motion.ts";

type RailItem = { id: string; icon: ReactNode; label: string } | "separator" | "spacer";

export interface FloatingRailProps {
  orientation?: "vertical" | "horizontal";
  /** Up to six buttons, plus "separator" and "spacer" entries. */
  items: RailItem[];
  /** The selected button; its disc glides when this changes. */
  value?: string;
  onValueChange?: (id: string) => void;
  "aria-label": string;
  className?: string;
}

export interface RailButtonProps extends Omit<ComponentProps<"button">, "children"> {
  icon: ReactNode;
  "aria-label": string;
  selected?: boolean;
}

/** One 40px round button of a rail. The label doubles as the tooltip (native title until Tooltip exists). */
export function RailButton({ icon, selected = false, className, ...props }: RailButtonProps) {
  return (
    <Toolbar.Button
      {...props}
      aria-pressed={selected}
      title={props.title ?? props["aria-label"]}
      className={cn(
        "relative grid size-10 shrink-0 cursor-pointer place-items-center rounded-full outline-none",
        "transition-[background-color,color,scale] duration-(--duration-fast) ease-standard",
        "active:scale-(--scale-press) active:duration-(--duration-micro) focus-visible:shadow-focus",
        "[&_svg]:size-(--icon-md) [&_svg]:stroke-[1.5]",
        selected ? "text-on-selected" : "text-secondary hover:bg-hover hover:text-primary",
        className,
      )}
    >
      <span aria-hidden className="inline-flex">
        {icon}
      </span>
    </Toolbar.Button>
  );
}

/**
 * A pill-shaped dock of round buttons beside or under content (Base UI Toolbar: arrow keys move focus,
 * following the reading direction). The selected disc is one shared element that glides between buttons.
 */
export function FloatingRail({
  orientation = "vertical",
  items,
  value,
  onValueChange,
  "aria-label": ariaLabel,
  className,
}: FloatingRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLSpanElement>(null);
  useSharedIndicator(railRef, discRef, value);
  const vertical = orientation === "vertical";

  return (
    <Toolbar.Root
      ref={railRef}
      orientation={orientation}
      aria-label={ariaLabel}
      className={cn(
        "relative isolate inline-flex items-center gap-1.5 rounded-full bg-tile p-1.5",
        vertical ? "flex-col" : "flex-row",
        className,
      )}
    >
      <span
        ref={discRef}
        aria-hidden
        className="absolute -z-1 rounded-full bg-selected opacity-0 transition-[translate] duration-(--duration-slow) ease-expo"
      />
      {items.map((item, index) => {
        if (item === "separator") {
          return (
            <Toolbar.Separator
              key={`separator-${index}`}
              className={cn("shrink-0 bg-default", vertical ? "h-px w-5" : "h-5 w-px")}
            />
          );
        }
        if (item === "spacer")
          return <span key={`spacer-${index}`} aria-hidden className="min-h-6 min-w-6 flex-1" />;
        return (
          <RailButton
            key={item.id}
            data-indicator-key={item.id}
            icon={item.icon}
            aria-label={item.label}
            selected={item.id === value}
            onClick={() => onValueChange?.(item.id)}
          />
        );
      })}
    </Toolbar.Root>
  );
}
