import { useEffect, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Spinner } from "./spinner.tsx";

export interface LoadingOverlayProps {
  loading: boolean;
  /** Shown under the spinner, e.g. "Refreshing sessions". */
  label?: string;
  /** ms before the veil appears; quick refreshes never flash it. Default 300. */
  delay?: number;
  children: ReactNode;
  className?: string;
}

/**
 * Dims a region that is refreshing data it already shows (filter change, pagination) and centres a spinner
 * over it. Not for the first load (use Skeleton) and never for the whole page. Focus stays where it was.
 */
export function LoadingOverlay({ loading, label, delay = 300, children, className }: LoadingOverlayProps) {
  const [veiled, setVeiled] = useState(false);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setVeiled(true), delay);
    return () => {
      clearTimeout(timer);
      setVeiled(false);
    };
  }, [loading, delay]);

  const shown = loading && veiled;
  return (
    <div aria-busy={loading || undefined} className={cn("relative", className)}>
      <div
        className={cn(
          "transition-opacity duration-(--duration-fast)",
          shown && "pointer-events-none opacity-(--opacity-loading)",
        )}
      >
        {children}
      </div>
      {shown && (
        <div className="absolute inset-0 grid animate-fade-in place-items-center content-center gap-3 text-body text-primary">
          <Spinner size="lg" tone="brand" label={label} className="flex-col" />
        </div>
      )}
    </div>
  );
}
