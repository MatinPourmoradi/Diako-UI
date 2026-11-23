import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Button, type ButtonProps } from "./button.tsx";
import { Tooltip, type TooltipProps } from "./tooltip.tsx";
import { UnreadDot } from "./unread-dot.tsx";

export interface IconButtonProps extends Omit<
  ButtonProps,
  "leadingIcon" | "trailingIcon" | "block" | "children"
> {
  icon: ReactNode;
  /** Required accessible name; also the tooltip text. */
  "aria-label": string;
  /** Unread dot at inline-end. Its halo matches the surface behind the button: set `--icon-button-dot-halo`. */
  dot?: boolean;
  /** Show the label as a Tooltip on hover and focus. Default true. */
  tooltip?: boolean;
  tooltipSide?: TooltipProps["side"];
  /** Hover delay before the tooltip opens, in ms (default 400). */
  tooltipDelay?: number;
}

const SQUARE: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "w-(--control-sm)",
  md: "w-(--control-md)",
  lg: "w-(--control-lg)",
};

/**
 * A round Button holding one icon. `soft` suits toolbars, `ghost` rows and cards.
 * The label is required and is also shown as a Tooltip.
 */
export function IconButton({
  icon,
  dot = false,
  size = "md",
  tooltip = true,
  tooltipSide = "top",
  tooltipDelay,
  className,
  ...props
}: IconButtonProps) {
  const button = (
    <Button {...props} size={size} className={cn(SQUARE[size], "px-0", className)}>
      {icon}
      {dot && <UnreadDot />}
    </Button>
  );
  return tooltip ? (
    <Tooltip content={props["aria-label"]} side={tooltipSide} delay={tooltipDelay}>
      {button}
    </Tooltip>
  ) : (
    button
  );
}
