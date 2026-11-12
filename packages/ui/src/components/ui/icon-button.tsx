import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Button, type ButtonProps } from "./button.tsx";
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
}

const SQUARE: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "w-(--control-sm)",
  md: "w-(--control-md)",
  lg: "w-(--control-lg)",
};

/**
 * A round Button holding one icon. `soft` suits toolbars, `ghost` rows and cards.
 * The label is required and doubles as the tooltip (native title until Tooltip is built).
 */
export function IconButton({ icon, dot = false, size = "md", className, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      size={size}
      title={props.title ?? props["aria-label"]}
      className={cn(SQUARE[size], "px-0", className)}
    >
      {icon}
      {dot && <UnreadDot />}
    </Button>
  );
}
