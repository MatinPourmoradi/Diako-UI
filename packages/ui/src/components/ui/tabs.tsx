import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { createContext, useContext, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Badge } from "./badge.tsx";
import { CHOICE_TONE, type ChoiceTone } from "./choice-style.ts";

type Variant = "underline" | "pill" | "solid" | "bordered";
type Size = "sm" | "md" | "lg";

interface TabsStyle {
  variant: Variant;
  size: Size;
  fullWidth: boolean;
}

const StyleContext = createContext<TabsStyle>({ variant: "underline", size: "md", fullWidth: false });

export interface TabsProps {
  /**
   * underline: sections of one page · pill: switching sibling views · solid: pills on a sunken track ·
   * bordered: pills in an outlined track.
   */
  variant?: Variant;
  /** Tab height: sm 32 · md (default) · lg 48 px. */
  size?: Size;
  /** Tabs share the row equally. */
  fullWidth?: boolean;
  /** Colour of the active pill (pill, solid, bordered). Default follows the selection colour. */
  tone?: ChoiceTone;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** A TabList and its TabPanels. */
  children: ReactNode;
  className?: string;
}

export interface TabListProps {
  /** Names the tab list for assistive tech. */
  "aria-label"?: string;
  children: ReactNode;
  className?: string;
}

export interface TabProps {
  value: string;
  /** Icon before the label. */
  icon?: ReactNode;
  /** A count beside the label. */
  badge?: ReactNode;
  disabled?: boolean;
  children: ReactNode;
}

export interface TabPanelProps {
  value: string;
  children: ReactNode;
  className?: string;
}

/**
 * Switches between sibling views (Base UI Tabs: roving focus, arrow keys follow the reading direction).
 * One indicator glides to the active tab: an ink underline, or the selection pill.
 */
export function Tabs({
  variant = "underline",
  size = "md",
  fullWidth = false,
  tone = "default",
  onValueChange,
  className,
  children,
  ...props
}: TabsProps) {
  return (
    <StyleContext value={{ variant, size, fullWidth }}>
      <BaseTabs.Root
        {...props}
        onValueChange={(value) => onValueChange?.(String(value))}
        className={cn("flex min-w-0 flex-col gap-(--gap-stack)", CHOICE_TONE[tone], className)}
      >
        {children}
      </BaseTabs.Root>
    </StyleContext>
  );
}

const PILL_INDICATOR =
  "top-(--active-tab-top) h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) rounded-control bg-selected";

/**
 * The indicator reads Base UI's --active-tab-* variables. Only `translate` transitions (duration-slow,
 * ease-expo); its size snaps. Anchored at the physical left because the variables are measured from it.
 */
const INDICATOR: Record<Variant, string> = {
  underline:
    "bottom-0 h-(--border-thick) w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full bg-tab-indicator",
  pill: PILL_INDICATOR,
  solid: PILL_INDICATOR,
  bordered: PILL_INDICATOR,
};

const TRACK = "w-fit gap-1 rounded-[calc(var(--radius-control)+0.25rem)] p-1";

const LIST: Record<Variant, string> = {
  underline: "flex gap-5 border-b border-subtle px-1 pt-1",
  pill: "inline-flex w-fit gap-1 p-1",
  solid: cn("inline-flex bg-sunken", TRACK),
  bordered: cn("inline-flex border border-default", TRACK),
};

/** The row of tabs. It scrolls sideways rather than wrapping onto two lines. */
export function TabList({ "aria-label": ariaLabel, children, className }: TabListProps) {
  const { variant, fullWidth } = useContext(StyleContext);
  return (
    <BaseTabs.List
      aria-label={ariaLabel}
      className={cn(
        "relative isolate max-w-full overflow-x-auto overflow-y-hidden",
        LIST[variant],
        fullWidth && "flex w-full",
        className,
      )}
    >
      {children}
      <BaseTabs.Indicator
        style={{ left: 0 }}
        className={cn(
          "absolute -z-1 transition-[translate] duration-(--duration-slow) ease-expo",
          INDICATOR[variant],
        )}
      />
    </BaseTabs.List>
  );
}

const PILL_TAB =
  "rounded-control text-secondary hover:text-primary data-active:text-on-selected data-active:hover:text-on-selected";

const PILL_SIZE: Record<Size, string> = {
  sm: "h-(--control-sm) px-3 text-label-sm",
  md: "h-(--control-md) px-4",
  lg: "h-(--control-lg) px-5 text-label-lg",
};

const UNDERLINE_SIZE: Record<Size, string> = {
  sm: "h-(--control-md) text-label-sm",
  md: "h-(--tab-height)",
  lg: "h-(--control-lg) text-label-lg",
};

export function Tab({ value, icon, badge, disabled, children }: TabProps) {
  const { variant, size, fullWidth } = useContext(StyleContext);
  return (
    <BaseTabs.Tab
      value={value}
      disabled={disabled}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center gap-2 text-label whitespace-nowrap outline-none",
        "transition-colors duration-(--duration-fast) focus-visible:shadow-focus",
        "data-disabled:cursor-not-allowed data-disabled:text-disabled [&_svg]:size-(--icon-sm) [&_svg]:stroke-[1.5]",
        variant === "underline"
          ? cn(
              "rounded-check text-tab-ink hover:text-tab-ink-active data-active:text-tab-ink-active",
              UNDERLINE_SIZE[size],
            )
          : cn(PILL_TAB, PILL_SIZE[size]),
        fullWidth && "flex-1 justify-center",
      )}
    >
      {icon && (
        <span aria-hidden className="inline-flex">
          {icon}
        </span>
      )}
      {children}
      {badge !== undefined && <Badge size="sm">{badge}</Badge>}
    </BaseTabs.Tab>
  );
}

export function TabPanel({ value, children, className }: TabPanelProps) {
  return (
    <BaseTabs.Panel value={value} className={cn("outline-none focus-visible:shadow-focus", className)}>
      {children}
    </BaseTabs.Panel>
  );
}
