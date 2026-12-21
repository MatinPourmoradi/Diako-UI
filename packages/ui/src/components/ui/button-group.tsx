import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Button, type ButtonProps } from "./button.tsx";

/**
 * Joined: neighbours share their hairline (-1px) and only the outer ends are round, using logical radii so
 * the ends swap in RTL. Split: a 1px gap between an action and its chevron.
 */
const JOIN = {
  joined:
    "[&>*]:rounded-none [&>*+*]:-ms-px [&>*:first-child]:rounded-s-control [&>*:last-child]:rounded-e-control",
  split:
    "[&>*]:rounded-none [&>*+*]:ms-px [&>*:first-child]:rounded-s-control [&>*:last-child]:rounded-e-control " +
    "[&>*:last-child]:px-(--space-3)",
} as const;

/** The focused or pressed segment rises so its focus ring and fill are never covered by a neighbour. */
const RAISE = "[&>*]:relative [&>*:focus-visible]:z-1 [&>[data-pressed]]:z-1";

export interface ButtonGroupProps extends ComponentProps<"div"> {
  /** joined: 2–4 related actions · split: an action and its menu (see SplitButton). */
  variant?: keyof typeof JOIN;
  "aria-label": string;
  children: ReactNode;
}

/** Buttons joined into one control. At most four segments, all related. */
export function ButtonGroup({ variant = "joined", className, children, ...props }: ButtonGroupProps) {
  return (
    <div {...props} role="group" className={cn("inline-flex", JOIN[variant], RAISE, className)}>
      {children}
    </div>
  );
}

export interface ToggleButtonGroupProps<Value extends string = string> extends Omit<
  ComponentProps<"div">,
  "defaultValue" | "onChange"
> {
  value?: readonly Value[];
  defaultValue?: readonly Value[];
  onValueChange?: (value: Value[]) => void;
  /** Allow several pressed segments (e.g. bold + italic). Default: one at a time. */
  multiple?: boolean;
  "aria-label": string;
  children: ReactNode;
}

/** A joined group of toggles; the pressed ones take the selection colour (`selected-bg`). */
export function ToggleButtonGroup<Value extends string = string>({
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  className,
  children,
  ...props
}: ToggleButtonGroupProps<Value>) {
  return (
    <ToggleGroup<Value>
      {...props}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next)}
      multiple={multiple}
      className={cn("inline-flex", JOIN.joined, RAISE, className)}
    >
      {children}
    </ToggleGroup>
  );
}

export interface ToggleButtonProps extends Omit<ButtonProps, "variant" | "render" | "value"> {
  value: string;
}

/** One segment of a ToggleButtonGroup: a secondary Button that shows its pressed state. */
export function ToggleButton({ value, className, ...props }: ToggleButtonProps) {
  return (
    <Toggle
      value={value}
      disabled={props.disabled}
      render={
        <Button
          {...props}
          variant="secondary"
          className={cn(
            "data-pressed:border-selected data-pressed:bg-selected data-pressed:text-on-selected",
            "data-pressed:hover:bg-selected-hover",
            className,
          )}
        />
      }
    />
  );
}
