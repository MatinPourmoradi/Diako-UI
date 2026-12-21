import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { ChoiceLabel } from "./checkbox.tsx";
import { CHOICE_TEXT, CHOICE_TONE, SWITCH_SIZE, type ChoiceSize, type ChoiceTone } from "./choice-style.ts";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** States the setting ("Email notifications"), never "On / Off". */
  label?: ReactNode;
  description?: ReactNode;
  /** row: label at inline-start and the switch pushed to inline-end, for settings lists. */
  layout?: "inline" | "row";
  /** Track 32 × 20, 40 × 24 (default) or 48 × 28 px; the label text follows. */
  size?: ChoiceSize;
  /** Track colour when on. Default follows the selection colour (ink). */
  tone?: ChoiceTone;
  /** Icon inside the thumb, e.g. a sun and a moon; receives the checked state. */
  thumbIcon?: ReactNode | ((checked: boolean) => ReactNode);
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
  "grid size-[calc(var(--switch-height)-0.375rem)] place-items-center rounded-full bg-switch-thumb text-selected shadow-xs [&_svg]:size-[70%] [&_svg]:stroke-2",
  "transition-[translate,scale,background-color] duration-(--duration-base) ease-spring",
  "group-active/switch:scale-x-118 group-active/switch:duration-(--duration-micro)",
  "data-checked:translate-x-[calc((var(--switch-width)-var(--switch-height))*var(--hl-dir))] data-checked:bg-on-selected",
);

/** An on/off setting that applies immediately. If the change needs a Save button, use Checkbox. */
export function Switch({
  label,
  description,
  layout = "inline",
  size = "md",
  tone = "default",
  thumbIcon,
  className,
  ...props
}: SwitchProps) {
  // Mirror the checked state for a thumb icon that changes (Base UI owns it when uncontrolled).
  const [on, setOn] = useState(props.defaultChecked ?? false);
  const checked = props.checked ?? on;
  const control = (
    <BaseSwitch.Root
      {...props}
      onCheckedChange={(value) => {
        setOn(value);
        props.onCheckedChange?.(value);
      }}
      className={cn(trackClass, SWITCH_SIZE[size], CHOICE_TONE[tone], !label && className)}
    >
      <BaseSwitch.Thumb className={thumbClass}>
        {typeof thumbIcon === "function" ? thumbIcon(checked) : thumbIcon}
      </BaseSwitch.Thumb>
    </BaseSwitch.Root>
  );
  if (layout === "row" && label) {
    return (
      <label
        className={cn(
          "flex w-full cursor-pointer items-center justify-between gap-6 text-body text-primary",
          CHOICE_TEXT[size],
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
  return (
    <ChoiceLabel
      control={control}
      label={label}
      description={description}
      className={cn(CHOICE_TEXT[size], className)}
    />
  );
}
