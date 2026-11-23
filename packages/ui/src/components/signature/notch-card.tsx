import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Tile, type TileTone } from "./tile.tsx";

export interface NotchCardProps extends Omit<useRender.ComponentProps<"a">, "children"> {
  tone?: TileTone;
  buttonVariant?: "solid" | "ink";
  /** The colour behind the card, for the notch halo. Default bg-canvas. */
  ground?: string;
  children: ReactNode;
}

const BUTTON = {
  solid: "bg-tile text-primary",
  ink: "bg-inverse text-on-inverse",
} as const;

/**
 * A tile whose bottom inline-end corner is bitten out by a round button: the whole card is one link
 * (`href`, or a router link through `render`), and the button is its decorative affordance.
 */
export function NotchCard({
  ref,
  render,
  tone = "default",
  buttonVariant = "ink",
  ground = "var(--bg-canvas)",
  className,
  children,
  ...props
}: NotchCardProps) {
  return useRender({
    defaultTagName: "a",
    render,
    ref,
    props: mergeProps(
      {
        style: { "--notch-ground": ground } as CSSProperties,
        className: cn(
          "group/notch relative flex rounded-tile no-underline outline-none focus-visible:shadow-focus [&>*:first-child]:flex-1",
          className,
        ),
        children: (
          <>
            <Tile tone={tone} className="pb-10">
              {children}
            </Tile>
            <span
              aria-hidden
              className={cn(
                "absolute -inset-e-1.5 -bottom-1.5 grid size-(--disc-lg) place-items-center rounded-full ring-6 ring-(--notch-ground)",
                "transition-[scale] duration-(--duration-micro) group-active/notch:scale-(--scale-press)",
                BUTTON[buttonVariant],
              )}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={cn(
                  "size-(--icon-md) rtl:-scale-x-100 transition-[translate] duration-(--duration-base) ease-expo",
                  "group-hover/notch:translate-x-[calc(var(--travel-xs)*var(--hl-dir))] group-hover/notch:-translate-y-(--travel-xs)",
                )}
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </>
        ),
      },
      props,
    ),
  });
}
