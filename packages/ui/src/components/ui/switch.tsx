import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { ChoiceLabel } from "./checkbox.tsx";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** States the setting ("Email notifications"), never "On / Off". */
  label?: ReactNode;
  description?: ReactNode;
  /** row: label at inline-start and the switch pushed to inline-end, for settings lists. */
  layout?: "inline" | "row";
  disabled?: boolean;
  name?: string;
  /** Required when there is no visible label. */
  "aria-label"?: string;
  className?: string;
}

const trackClass = cn(
  "group/switch inline-flex h-(--switch-height) w-(--switch-width) shrink-0 cursor-pointer items-center rounded-full p-0.75",
  "bg-switch-track-off outline-none transition-[background-color] duration-(--duration-base) ease-standard",
  "focus-visible:shadow-focus data-checked:bg-selected",
  "data-disabled:cursor-not-allowed data-disabled:opacity-(--opacity-disabled)",
);

/**
 * The thumb travels (switch-width − switch-height) toward inline-end with a small overshoot, mirrored by
 * --hl-dir; it widens while pressed. Transform only (the spec's margin animation breaks MOTION.md rule 1).
 */
const thumbClass = cn(
  "size-4.5 rounded-full bg-switch-thumb shadow-xs",
  "transition-[translate,scale,background-color] duration-(--duration-base) ease-spring",
  "group-active/switch:scale-x-118 group-active/switch:duration-(--duration-micro)",
  "data-checked:translate-x-[calc((var(--switch-width)-var(--switch-height))*var(--hl-dir))] data-checked:bg-on-selected",
);

/** An on/off setting that applies immediately. If the change needs a Save button, use Checkbox. */
export function Switch({ label, description, layout = "inline", className, ...props }: SwitchProps) {
  const control = (
    <BaseSwitch.Root {...props} className={cn(trackClass, !label && className)}>
      <BaseSwitch.Thumb className={thumbClass} />
    </BaseSwitch.Root>
  );
  if (layout === "row" && label) {
    return (
      <label
        className={cn(
          "flex w-full cursor-pointer items-center justify-between gap-6 text-body text-primary",
          "has-data-disabled:cursor-not-allowed has-data-disabled:text-disabled",
          className,
        )}
      >
        <span className="flex flex-col">
          {label}
          {description && <span className="text-caption text-muted">{description}</span>}
        </span>
        {control}
      </label>
    );
  }
  return <ChoiceLabel control={control} label={label} description={description} className={className} />;
}
