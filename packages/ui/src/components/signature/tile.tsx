import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { Children, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export type TileTone = "default" | "quiet" | "ink" | "brand" | "accent" | "ghost";

/**
 * Each tone also sets the colours its contents read: --tile-label (labels), --figure-unit (the tinted unit
 * of a Figure) and --icon-disc-bg / --icon-disc-fg. Children never need to know which tile they sit in.
 */
const TONE: Record<TileTone, string> = {
  default: "bg-tile text-primary",
  quiet: "bg-tile-quiet text-primary",
  ink:
    "bg-tile-ink text-on-tile-ink [--figure-unit:var(--gauge-arc)] [--icon-disc-bg:var(--gauge-track)] " +
    "[--icon-disc-fg:currentColor] [--tile-label:color-mix(in_oklab,currentColor_72%,transparent)] " +
    "[--mark-off:var(--gauge-track)] [--mark-on:var(--gauge-arc)]",
  brand:
    "bg-brand text-on-brand [--figure-unit:color-mix(in_oklab,currentColor_70%,transparent)] " +
    "[--icon-disc-bg:color-mix(in_oklab,currentColor_16%,transparent)] " +
    // 92%: white on the dark theme's brand has little contrast to give away.
    "[--icon-disc-fg:currentColor] [--tile-label:color-mix(in_oklab,currentColor_92%,transparent)]",
  accent:
    "bg-accent text-on-accent [--figure-unit:color-mix(in_oklab,currentColor_70%,transparent)] " +
    "[--icon-disc-fg:currentColor] [--tile-label:color-mix(in_oklab,currentColor_72%,transparent)]",
  ghost:
    "items-center justify-center border-(length:--border-dashed) border-dashed border-strong bg-transparent text-secondary",
};

export interface TileProps extends useRender.ComponentProps<"div"> {
  /** One ink tile and at most one brand or accent tile per view. */
  tone?: TileTone;
  align?: "start" | "center";
  /** Lifts on hover and settles on press; render it as a link or button with `render`. */
  interactive?: boolean;
}

/** The bento container: a borderless block with the large soft corner. Static tiles never move. */
export function Tile({
  ref,
  render,
  tone = "default",
  align = "start",
  interactive = false,
  className,
  ...props
}: TileProps) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: mergeProps(
      {
        className: cn(
          "relative flex min-w-0 flex-col gap-3 rounded-tile nests nests-tile p-(--pad-tile)",
          TONE[tone],
          align === "center" && "items-center justify-center text-center",
          interactive &&
            "cursor-pointer outline-none transition-[translate,scale] duration-(--duration-base) ease-expo " +
              "hover:-translate-y-(--travel-sm) focus-visible:shadow-focus active:scale-99",
          className,
        ),
      },
      props,
    ),
  });
}

export interface TileHeadProps extends Omit<ComponentProps<"div">, "title"> {
  /** Shown in a 36px disc at inline-start. */
  icon?: ReactNode;
  title?: ReactNode;
  /** A control at inline-end (period select, menu). */
  end?: ReactNode;
}

export function TileHead({ icon, title, end, className, ...props }: TileHeadProps) {
  return (
    <div {...props} className={cn("flex items-center justify-between gap-3", className)}>
      <div className="flex min-w-0 items-center gap-3">
        {icon && (
          <span
            aria-hidden
            className="inline-grid size-(--disc-md) shrink-0 place-items-center rounded-full bg-(--icon-disc-bg,var(--disc-bg)) text-(--icon-disc-fg,var(--text-secondary)) [&_svg]:size-(--icon-md) [&_svg]:stroke-[1.5]"
          >
            {icon}
          </span>
        )}
        {title && <h3 className="truncate text-label-lg">{title}</h3>}
      </div>
      {end}
    </div>
  );
}

/** Small muted text in a tile; follows the tile tone. */
export function TileLabel({ className, ...props }: ComponentProps<"p">) {
  return <p {...props} className={cn("text-body-sm text-(--tile-label,var(--text-muted))", className)} />;
}

export interface SplitTileProps extends ComponentProps<"div"> {
  /** Exactly two Tiles, stacked, sharing one outer shape. */
  children: [ReactElement, ReactElement];
}

/** Two tiles stacked 2px apart: the outer corners are the tile radius, the inner ones radius-tile-inner. */
export function SplitTile({ className, children, ...props }: SplitTileProps) {
  if (Children.count(children) !== 2) throw new Error("SplitTile takes exactly two Tiles.");
  return (
    <div
      {...props}
      className={cn(
        "flex min-w-0 flex-col gap-0.5",
        "[&>*]:flex-1 [&>*]:rounded-tile-inner [&>*:first-child]:rounded-t-tile [&>*:last-child]:rounded-b-tile",
        className,
      )}
    >
      {children}
    </div>
  );
}
