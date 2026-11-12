import { Separator } from "@base-ui/react/separator";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface DividerProps extends Omit<ComponentProps<"div">, "children"> {
  orientation?: "horizontal" | "vertical";
  /** Short text in the middle of the line, e.g. "or" on an auth card. */
  label?: ReactNode;
}

const line = "shrink-0 border-0 bg-subtle";

/**
 * A hairline between groups. A plain horizontal divider is a semantic separator; the labelled and vertical
 * forms are decorative. Prefer whitespace first, and never stack a divider on a card border.
 */
export function Divider({ orientation = "horizontal", label, className, ...props }: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        {...props}
        role="presentation"
        className={cn("inline-block h-5 w-px self-center", line, "bg-default", className)}
      />
    );
  }
  if (label) {
    return (
      <div
        {...props}
        role="presentation"
        className={cn(
          "flex items-center gap-3 text-caption text-muted",
          "before:h-px before:flex-1 before:bg-subtle after:h-px after:flex-1 after:bg-subtle",
          className,
        )}
      >
        {label}
      </div>
    );
  }
  return <Separator {...props} orientation="horizontal" className={cn("h-px w-full", line, className)} />;
}
