import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { Children, createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    overflowLabel: (hidden: number) => `${hidden} more`,
  },
  fa: {
    overflowLabel: (hidden: number) => `${formatNumber(hidden, "fa")} نفر دیگر`,
  },
};

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface AvatarProps extends Omit<ComponentProps<"span">, "children"> {
  /** The person's name: the image's alt text, the initials and the accessible name. */
  name: string;
  src?: string;
  /** xs 24 · sm 32 · md 40 · lg 56 · xl 80 (ProfileHeader). */
  size?: AvatarSize;
  /** `inverse` is for the "+3" overflow avatar. */
  tone?: "brand" | "neutral" | "inverse" | "success" | "warning" | "danger" | "info";
  /** Corner shape. Default follows radius-avatar (a circle). */
  radius?: "default" | "full" | "lg" | "md" | "sm";
  /** A ring in the tone around the avatar, e.g. for the current user. */
  bordered?: boolean;
  /** Shown instead of the initials when there is no photo, e.g. a user icon. */
  fallback?: ReactNode;
  /** Presence dot at inline-end. Announce presence in text nearby too. */
  status?: "online" | "away" | "offline";
}

export interface AvatarGroupProps extends ComponentProps<"div"> {
  /** Avatars shown before the rest collapse into "+N". */
  max?: number;
  size?: AvatarSize;
  /** Spoken for the "+N" avatar, e.g. (n) => `${n} more people`. */
  overflowLabel?: (hidden: number) => string;
  children: ReactNode;
}

const SIZE: Record<AvatarSize, string> = {
  xs: "size-(--avatar-xs) text-[calc(var(--avatar-xs)*0.36)]",
  sm: "size-(--avatar-sm) text-[calc(var(--avatar-sm)*0.36)]",
  md: "size-(--avatar-md) text-[calc(var(--avatar-md)*0.36)]",
  lg: "size-(--avatar-lg) text-[calc(var(--avatar-lg)*0.36)]",
  xl: "size-(--avatar-xl) text-[calc(var(--avatar-xl)*0.36)]",
};

const TONE = {
  brand: "bg-avatar text-on-avatar",
  neutral: "bg-sunken text-secondary",
  inverse: "bg-selected text-on-selected",
  success: "bg-success-subtle text-success-ink",
  warning: "bg-warning-subtle text-warning-ink",
  danger: "bg-danger-subtle text-danger-ink",
  info: "bg-info-subtle text-info-ink",
} as const;

const RING = {
  brand: "ring-brand",
  neutral: "ring-strong",
  inverse: "ring-selected",
  success: "ring-success",
  warning: "ring-warning",
  danger: "ring-danger",
  info: "ring-info",
} as const;

const RADIUS = {
  default: "",
  full: "rounded-full",
  lg: "rounded-lg",
  md: "rounded-md",
  sm: "rounded-sm",
} as const;

const STATUS = { online: "bg-success", away: "bg-warning", offline: "bg-strong" } as const;

/** The halo separates a dot or a stacked avatar from what is behind it; set `--avatar-halo` on other grounds. */
const HALO = "ring-2 ring-[var(--avatar-halo,var(--bg-surface))]";

const PERSIAN = /[؀-ۿ]/;
const ZWNJ = "‌";

/** "Sara Ahmadi" → "SA"; Persian names keep their letters apart with a zero-width non-joiner: "س‌ا". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters = [words[0], words.length > 1 ? words.at(-1) : undefined]
    .flatMap((word) => (word ? [...word].slice(0, 1) : []))
    .map((letter) => letter.toLocaleUpperCase());
  return letters.join(PERSIAN.test(name) ? ZWNJ : "");
}

const GroupContext = createContext<{ size?: AvatarSize; inGroup: boolean }>({ inGroup: false });

function useAvatarClass(size: AvatarSize | undefined, tone: keyof typeof TONE) {
  const group = useContext(GroupContext);
  return cn(
    "relative inline-grid shrink-0 place-items-center rounded-avatar leading-none font-semibold select-none",
    SIZE[size ?? group.size ?? "md"],
    TONE[tone],
    group.inGroup &&
      `${HALO} transition-[translate] duration-(--duration-fast) ease-expo hover:z-1 hover:-translate-y-(--travel-xs)`,
  );
}

/** A person's photo, or their initials while it loads or when there is none. */
export function Avatar({
  name,
  src,
  size,
  tone = "brand",
  radius = "default",
  bordered = false,
  fallback,
  status,
  className,
  ...props
}: AvatarProps) {
  const avatarClass = useAvatarClass(size, tone);
  return (
    <BaseAvatar.Root
      role="img"
      aria-label={name}
      {...props}
      className={cn(
        avatarClass,
        RADIUS[radius],
        bordered && ["ring-2 ring-offset-2 ring-offset-(--avatar-halo,var(--bg-surface))", RING[tone]],
        className,
      )}
    >
      {src && <BaseAvatar.Image src={src} alt="" className="size-full rounded-[inherit] object-cover" />}
      <BaseAvatar.Fallback
        aria-hidden
        className="grid size-full place-items-center [&_svg]:size-[55%] [&_svg]:stroke-[1.5]"
      >
        {fallback ?? initials(name)}
      </BaseAvatar.Fallback>
      {status && (
        <span
          aria-hidden
          data-status={status}
          className={cn(
            "absolute inset-e-0 bottom-0 size-[28%] min-h-2 min-w-2 rounded-full",
            STATUS[status],
            HALO,
          )}
        />
      )}
    </BaseAvatar.Root>
  );
}

function OverflowAvatar({ hidden, label }: { hidden: number; label: string }) {
  const locale = useLocale();
  return (
    <span role="img" aria-label={label} className={useAvatarClass(undefined, "inverse")}>
      <span aria-hidden>+{formatNumber(hidden, locale)}</span>
    </span>
  );
}

/** Overlapping avatars; past `max` the rest become one "+N" avatar. */
export function AvatarGroup({ max, size, overflowLabel, className, children, ...props }: AvatarGroupProps) {
  const texts = useText(TEXT);
  overflowLabel ??= texts.overflowLabel;
  const avatars = Children.toArray(children);
  const visible = max === undefined ? avatars : avatars.slice(0, max);
  const hidden = avatars.length - visible.length;
  return (
    <GroupContext value={{ size, inGroup: true }}>
      <div {...props} role="group" className={cn("inline-flex [&>*+*]:-ms-2", className)}>
        {visible}
        {hidden > 0 && <OverflowAvatar hidden={hidden} label={overflowLabel(hidden)} />}
      </div>
    </GroupContext>
  );
}
