import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { createContext, useContext, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Badge } from "./badge.tsx";

type Variant = "underline" | "pill";

const VariantContext = createContext<Variant>("underline");

export interface TabsProps {
  /** underline: sections of one page · pill: switching sibling views. */
  variant?: Variant;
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
export function Tabs({ variant = "underline", onValueChange, className, children, ...props }: TabsProps) {
  return (
    <VariantContext value={variant}>
      <BaseTabs.Root
        {...props}
        onValueChange={(value) => onValueChange?.(String(value))}
        className={cn("flex min-w-0 flex-col gap-(--gap-stack)", className)}
      >
        {children}
      </BaseTabs.Root>
    </VariantContext>
  );
}

/**
 * The indicator reads Base UI's --active-tab-* variables. Only `translate` transitions (duration-slow,
 * ease-expo); its size snaps. Anchored at the physical left because the variables are measured from it.
 */
const INDICATOR = {
  underline:
    "bottom-0 h-(--border-thick) w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full bg-tab-indicator",
  pill: "top-(--active-tab-top) h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) rounded-control bg-selected",
} as const;

const LIST = {
  underline: "flex gap-5 border-b border-subtle px-1 pt-1",
  pill: "inline-flex w-fit gap-1 p-1",
} as const;

/** The row of tabs. It scrolls sideways rather than wrapping onto two lines. */
export function TabList({ "aria-label": ariaLabel, children, className }: TabListProps) {
  const variant = useContext(VariantContext);
  return (
    <BaseTabs.List
      aria-label={ariaLabel}
      className={cn(
        "relative isolate max-w-full overflow-x-auto overflow-y-hidden",
        LIST[variant],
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

const TAB = {
  underline: "h-(--tab-height) text-tab-ink hover:text-tab-ink-active data-active:text-tab-ink-active",
  pill: "h-(--control-md) rounded-control px-4 text-secondary hover:text-primary data-active:text-on-selected data-active:hover:text-on-selected",
} as const;

export function Tab({ value, badge, disabled, children }: TabProps) {
  const variant = useContext(VariantContext);
  return (
    <BaseTabs.Tab
      value={value}
      disabled={disabled}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center gap-2 text-label whitespace-nowrap outline-none",
        "transition-colors duration-(--duration-fast) focus-visible:shadow-focus",
        "data-disabled:cursor-not-allowed data-disabled:text-disabled",
        variant === "underline" && "rounded-check",
        TAB[variant],
      )}
    >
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
