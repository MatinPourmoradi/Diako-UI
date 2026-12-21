/** Shared size and tone for Checkbox, Radio and Switch. Tones re-point the selection tokens (--selected-bg, --selected-text) locally. */

export type ChoiceTone = "default" | "brand" | "success" | "warning" | "danger" | "info";
export type ChoiceSize = "sm" | "md" | "lg";

export const CHOICE_TONE: Record<ChoiceTone, string> = {
  default: "",
  brand: "[--selected-bg:var(--brand)] [--selected-bg-hover:var(--brand)] [--selected-text:var(--on-brand)]",
  success:
    "[--selected-bg:var(--success)] [--selected-bg-hover:var(--success)] [--selected-text:var(--on-success)]",
  warning:
    "[--selected-bg:var(--warning)] [--selected-bg-hover:var(--warning)] [--selected-text:var(--on-warning)]",
  danger:
    "[--selected-bg:var(--danger)] [--selected-bg-hover:var(--danger)] [--selected-text:var(--on-danger)]",
  info: "[--selected-bg:var(--info)] [--selected-bg-hover:var(--info)] [--selected-text:var(--on-info)]",
};

/** Box and disc size (check-size 20 by default): sm 16, lg 24. */
export const CHECK_SIZE: Record<ChoiceSize, string> = {
  sm: "[--check-size:1rem]",
  md: "",
  lg: "[--check-size:1.5rem]",
};

/** Switch track (40 × 24 by default): sm 32 × 20, lg 48 × 28. */
export const SWITCH_SIZE: Record<ChoiceSize, string> = {
  sm: "[--switch-width:2rem] [--switch-height:1.25rem]",
  md: "",
  lg: "[--switch-width:3rem] [--switch-height:1.75rem]",
};

/** Label text next to the control. */
export const CHOICE_TEXT: Record<ChoiceSize, string> = {
  sm: "text-body-sm",
  md: "",
  lg: "text-body-lg",
};
