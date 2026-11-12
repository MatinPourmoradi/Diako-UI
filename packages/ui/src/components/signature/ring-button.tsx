import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { UnreadDot } from "../ui/unread-dot.tsx";

const ringButton = cva(
  [
    "group/ring relative inline-grid shrink-0 cursor-pointer place-items-center rounded-full border outline-none",
    "transition-[border-color,background-color,scale] duration-(--duration-fast) ease-standard",
    "active:scale-(--scale-press) active:duration-(--duration-micro) focus-visible:shadow-focus",
    "disabled:pointer-events-none disabled:opacity-(--opacity-disabled) [&_svg]:stroke-[1.5]",
  ],
  {
    variants: {
      variant: {
        ring: "border-ring-line bg-transparent text-primary hover:border-primary",
        solid: "border-transparent bg-tile text-primary",
        ink: "border-transparent bg-inverse text-on-inverse",
      },
      size: {
        sm: "size-(--disc-md) [&_svg]:size-(--icon-sm)",
        md: "size-(--disc-lg) [&_svg]:size-(--icon-md)",
        lg: "size-16 [&_svg]:size-(--icon-lg)",
      },
    },
    defaultVariants: { variant: "ring", size: "md" },
  },
);

type Interaction = "turn" | "tilt" | "ring" | "none";

/** Chosen by the icon's meaning: turn for plus, tilt for an arrow, ring for a bell. */
const INTERACTION: Record<Interaction, string> = {
  turn: "transition-[rotate] duration-(--duration-base) ease-expo group-hover/ring:rotate-90",
  tilt:
    "transition-[translate] duration-(--duration-base) ease-expo " +
    "group-hover/ring:translate-x-[calc(var(--travel-xs)*var(--hl-dir))] group-hover/ring:-translate-y-(--travel-xs)",
  ring: "origin-[50%_10%] group-hover/ring:animate-bell-swing",
  none: "",
};

export interface RingButtonProps
  extends Omit<ComponentProps<"button">, "children">, VariantProps<typeof ringButton> {
  icon: ReactNode;
  interaction?: Interaction;
  /** Unread dot; set --icon-button-dot-halo to the colour behind the button. */
  dot?: boolean;
  "aria-label": string;
}

/**
 * The round counterpart of IconButton, drawn as a hairline ring: standalone actions on tiles and in the
 * HeroBand. Inside toolbars and rows keep IconButton.
 */
export function RingButton({
  icon,
  variant,
  size,
  interaction = "none",
  dot = false,
  type = "button",
  className,
  ...props
}: RingButtonProps) {
  return (
    <button {...props} type={type} className={cn(ringButton({ variant, size }), className)}>
      <span aria-hidden className={cn("inline-flex", INTERACTION[interaction])}>
        {icon}
      </span>
      {dot && <UnreadDot />}
    </button>
  );
}
