import { useState, type ReactNode, type TransitionEvent } from "react";
import { cn } from "../../lib/cn.ts";

type Phase = "shown" | "fading" | "collapsing";

/**
 * Removes a block in the order MOTION.md asks for (rule 1, exception 2): the content fades out first, then
 * the empty space collapses with grid-template-rows 1fr → 0fr, then `onDismissed` runs. Fading first means
 * the collapse only ever moves empty space. Under reduced motion both steps are instant.
 */
export function useDismissCollapse(onDismissed?: () => void) {
  const [phase, setPhase] = useState<Phase>("shown");

  const onTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    if (phase === "fading" && event.propertyName === "opacity") setPhase("collapsing");
    else if (phase === "collapsing" && event.propertyName === "grid-template-rows") onDismissed?.();
  };

  return { phase, dismiss: () => setPhase("fading"), onTransitionEnd };
}

/** The wrapper for useDismissCollapse: outer grid collapses, inner content fades. */
export function DismissCollapse({
  phase,
  onTransitionEnd,
  children,
}: ReturnType<typeof useDismissCollapse> & { children: ReactNode }) {
  return (
    <div
      onTransitionEnd={onTransitionEnd}
      className={cn(
        "grid transition-[grid-template-rows] duration-(--duration-base) ease-standard",
        phase === "collapsing" ? "grid-rows-[0fr]" : "grid-rows-[1fr]",
      )}
    >
      <div
        onTransitionEnd={onTransitionEnd}
        data-dismissing={phase !== "shown" || undefined}
        className={cn(
          "min-h-0 overflow-hidden transition-opacity duration-(--duration-fast) ease-exit",
          phase !== "shown" && "opacity-0",
        )}
      >
        {children}
      </div>
    </div>
  );
}
