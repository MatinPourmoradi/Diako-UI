import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    externalLabel: "opens in a new tab",
  },
  fa: {
    externalLabel: "در برگهٔ جدید باز می‌شود",
  },
};

const linkVariants = cva(
  [
    "group/link rounded-check underline underline-offset-3 outline-none",
    "transition-[color,text-decoration-color] duration-(--duration-fast) ease-standard",
    "focus-visible:shadow-focus",
    "aria-disabled:pointer-events-none aria-disabled:text-disabled",
    "[&_svg]:size-[1em] [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
  ],
  {
    variants: {
      variant: {
        standalone:
          "inline-flex items-center gap-1 font-medium text-link decoration-transparent hover:text-link-hover hover:decoration-current",
        inline: "text-link decoration-current hover:text-link-hover",
        quiet:
          "inline-flex items-center gap-1 text-secondary decoration-transparent hover:text-primary hover:decoration-current",
      },
    },
    defaultVariants: { variant: "standalone" },
  },
);

export interface LinkProps extends useRender.ComponentProps<"a"> {
  /** standalone: on its own ("View all") · inline: inside a sentence, always underlined · quiet: secondary text. */
  variant?: NonNullable<VariantProps<typeof linkVariants>["variant"]>;
  /** Opens in a new tab, shows the external icon and tells screen readers. */
  external?: boolean;
  /** Spoken after the text of an external link. */
  externalLabel?: string;
  /** Nudges toward inline-end on hover. Add `rtl:-scale-x-100` to arrows. */
  trailingIcon?: ReactNode;
}

const TRAILING_NUDGE =
  "inline-flex transition-[translate] duration-(--duration-fast) ease-expo " +
  "group-hover/link:translate-x-[calc(var(--travel-xs)*var(--hl-dir))]";

/** Arrow up and toward inline-end. It does not mirror: "outside" reads the same in both directions. */
function ExternalIcon() {
  return (
    <svg
      aria-hidden
      className="ms-0.5 inline-block align-[-0.125em]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/** Text navigation in violet. Commands are Buttons, not Links. `render` puts it on a router link. */
export function Link({
  ref,
  render,
  variant,
  external = false,
  externalLabel,
  trailingIcon,
  className,
  children,
  ...props
}: LinkProps) {
  const texts = useText(TEXT);
  externalLabel ??= texts.externalLabel;
  return useRender({
    defaultTagName: "a",
    render,
    ref,
    props: mergeProps(
      {
        className: cn(linkVariants({ variant }), className),
        ...(external && { target: "_blank", rel: "noopener noreferrer" }),
        children: (
          <>
            {children}
            {trailingIcon && (
              <span aria-hidden className={TRAILING_NUDGE}>
                {trailingIcon}
              </span>
            )}
            {external && (
              <>
                <ExternalIcon />
                <span className="sr-only">({externalLabel})</span>
              </>
            )}
          </>
        ),
      },
      props,
    ),
  });
}
