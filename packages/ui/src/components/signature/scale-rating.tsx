import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { cn } from "../../lib/cn.ts";
import { Tooltip } from "../ui/tooltip.tsx";

export interface ScaleRatingProps {
  value?: number;
  onValueChange: (value: number) => void;
  /** Five word labels, lowest first ("Poor" … "Excellent"); each disc is read by its word. */
  labels: [string, string, string, string, string];
  minLabel?: string;
  maxLabel?: string;
  /** The question, also shown as text near the scale. */
  "aria-label": string;
  className?: string;
}

/** The dot inside each disc grows with the step: 6, 10, 14, 18, 22px. */
const DOT_SIZE = ["size-1.5", "size-2.5", "size-3.5", "size-4.5", "size-5.5"] as const;

/**
 * A five-step rating without stars or faces: discs holding dots of growing size (Base UI RadioGroup).
 * Hover scales a disc to scale-hover (a documented exception); the selected disc turns ink and its dot pops.
 */
export function ScaleRating({
  value,
  onValueChange,
  labels,
  minLabel,
  maxLabel,
  "aria-label": ariaLabel,
  className,
}: ScaleRatingProps) {
  return (
    <div className={cn("grid w-fit justify-items-start gap-2", className)}>
      <RadioGroup
        aria-label={ariaLabel}
        // null (not undefined) keeps the group controlled before the first choice.
        value={value === undefined ? null : String(value)}
        onValueChange={(next) => onValueChange(Number(next))}
        className="inline-flex gap-2"
      >
        {labels.map((label, index) => (
          <Tooltip key={label} content={label}>
            <Radio.Root
              value={String(index + 1)}
              aria-label={label}
              className={cn(
                "group/scale grid size-(--rate-disc) cursor-pointer place-items-center rounded-full border border-ring-line bg-tile",
                "text-secondary outline-none transition-[scale,border-color,background-color,color] duration-(--duration-fast)",
                "ease-spring hover:scale-(--scale-hover) hover:border-primary hover:text-primary focus-visible:shadow-focus",
                "data-checked:border-selected data-checked:bg-selected data-checked:text-gauge-arc",
              )}
            >
              <i
                className={cn(
                  "rounded-full bg-current transition-[scale] duration-(--duration-base) ease-spring group-data-checked/scale:scale-110",
                  DOT_SIZE[index],
                )}
              />
            </Radio.Root>
          </Tooltip>
        ))}
      </RadioGroup>
      {(minLabel || maxLabel) && (
        <div aria-hidden className="flex w-full justify-between gap-4 text-caption text-muted">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </div>
  );
}
