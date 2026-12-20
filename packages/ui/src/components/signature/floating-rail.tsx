import { Toolbar } from "@base-ui/react/toolbar";
import { createContext, useContext, useRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useSharedIndicator } from "../../lib/motion.ts";
import { Tooltip, type TooltipProps } from "../ui/tooltip.tsx";

/** True inside a FloatingRail: its buttons join the rail's toolbar (arrow keys move between them). */
const InRail = createContext(false);

type RailItem = { id: string; icon: ReactNode; label: string } | "separator" | "spacer";

export interface FloatingRailProps {
  orientation?: "vertical" | "horizontal";
  /** Up to six buttons, plus "separator" and "spacer" entries. */
  items: RailItem[];
  /** The selected button; its disc glides when this changes. */
  value?: string;
  onValueChange?: (id: string) => void;
  "aria-label": string;
  /** Hover delay before the button tooltips open, in ms (default 400). */
  tooltipDelay?: number;
  className?: string;
}

export interface RailButtonProps extends Omit<ComponentProps<"button">, "children"> {
  icon: ReactNode;
  "aria-label": string;
  selected?: boolean;
  /** Where the label tooltip opens; a vertical rail opens toward inline-end. */
  tooltipSide?: TooltipProps["side"];
  /** Hover delay before the tooltip opens, in ms (default 400). */
  tooltipDelay?: number;
}

/**
 * One 40px round button of a rail. Its label is also shown as a Tooltip. Inside a FloatingRail it is part of
 * the rail's toolbar; on its own it is a plain button.
 */
export function RailButton({
  icon,
  selected = false,
  tooltipSide = "top",
  tooltipDelay,
  className,
  ...props
}: RailButtonProps) {
  const inRail = useContext(InRail);
  const buttonProps = {
    ...props,
    "aria-pressed": selected,
    className: cn(
      "relative grid size-10 shrink-0 cursor-pointer place-items-center rounded-full outline-none",
      "transition-[background-color,color,scale] duration-(--duration-fast) ease-standard",
      "active:scale-(--scale-press) active:duration-(--duration-micro) focus-visible:shadow-focus",
      "[&_svg]:size-(--icon-md) [&_svg]:stroke-[1.5]",
      selected ? "text-on-selected" : "text-secondary hover:bg-hover hover:text-primary",
      className,
    ),
  };
  const content = (
    <span aria-hidden className="inline-flex">
      {icon}
    </span>
  );
  return (
    <Tooltip content={props["aria-label"]} side={tooltipSide} delay={tooltipDelay}>
      {inRail ? (
        <Toolbar.Button {...buttonProps}>{content}</Toolbar.Button>
      ) : (
        <button type="button" {...buttonProps}>
          {content}
        </button>
      )}
    </Tooltip>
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
  tooltipDelay,
  className,
}: FloatingRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLSpanElement>(null);
  useSharedIndicator(railRef, discRef, value);
  const vertical = orientation === "vertical";

  return (
    <InRail value={true}>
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
              tooltipSide={vertical ? "end" : "top"}
              tooltipDelay={tooltipDelay}
              onClick={() => onValueChange?.(item.id)}
            />
          );
        })}
      </Toolbar.Root>
    </InRail>
  );
}
