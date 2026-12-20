import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn.ts";

interface InputGroupContextValue {
  addonIds: string[];
  register: (id: string) => () => void;
}

const InputGroupContext = createContext<InputGroupContextValue | null>(null);

/**
 * Lets a Diako field inside an InputGroup add the group's addon text to its accessible description.
 * Returns the merged aria-describedby (own ids first), or undefined when there is nothing to describe.
 */
export function useInputGroupDescribedBy(own?: string): string | undefined {
  const group = useContext(InputGroupContext);
  const ids = [...(own ? own.split(" ") : []), ...(group?.addonIds ?? [])];
  return ids.length ? Array.from(new Set(ids)).join(" ") : undefined;
}

/** True inside an InputGroup: a field whose border sits on an inner element inherits the group's corners. */
export const useInInputGroup = (): boolean => useContext(InputGroupContext) !== null;

export interface InputGroupProps {
  /** Up to three parts in order: InputGroupAddon, Input / NumberInput / Select / Combobox, Button. */
  children: ReactNode;
  className?: string;
}

/**
 * An input joined to a fixed prefix, suffix, Select or Button. Parts share borders (overlapping by 1px),
 * only the outer corners are rounded (logical, so they swap in RTL), and the focused part rises above its
 * neighbours. Addon text becomes part of the field's accessible description. Wrap URL groups in dir="ltr".
 */
export function InputGroup({ children, className }: InputGroupProps) {
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const register = useCallback((id: string) => {
    setAddonIds((ids) => [...ids, id]);
    return () => setAddonIds((ids) => ids.filter((other) => other !== id));
  }, []);
  const value = useMemo(() => ({ addonIds, register }), [addonIds, register]);

  return (
    <InputGroupContext value={value}>
      <div
        role="group"
        className={cn(
          "flex w-full min-w-0 items-stretch",
          // Base UI may render hidden inputs beside a control: they take no part in corners or overlap.
          "[&>:not(input[type=hidden],input[aria-hidden=true])]:rounded-none",
          "[&>:not(input[type=hidden],input[aria-hidden=true])~:not(input[type=hidden],input[aria-hidden=true])]:-ms-px",
          "[&>:not(input[type=hidden],input[aria-hidden=true]):first-child]:rounded-s-field",
          "[&>:not(input[type=hidden],input[aria-hidden=true]):nth-last-child(1_of_:not(input[type=hidden],input[aria-hidden=true]))]:rounded-e-field",
          "[&>*]:shrink-0 [&>:has(input:not([type=hidden]))]:flex-1 [&>:has(input:not([type=hidden]))]:shrink",
          "[&>*:focus-within]:z-1 [&>*:focus-visible]:z-1",
          className,
        )}
      >
        {children}
      </div>
    </InputGroupContext>
  );
}

export interface InputGroupAddonProps {
  /** Fixed text or an icon ("https://", "GB", "@diako.app"). */
  children: ReactNode;
  className?: string;
}

/** A sunken segment holding fixed text; its id joins the field's aria-describedby. */
export function InputGroupAddon({ children, className }: InputGroupAddonProps) {
  const id = useId();
  const group = useContext(InputGroupContext);
  const register = group?.register;
  useEffect(() => register?.(id), [register, id]);

  return (
    <span
      id={id}
      className={cn(
        "inline-flex items-center gap-2 border border-field-line bg-sunken px-(--pad-field-x) text-body-sm whitespace-nowrap",
        "text-secondary [&_svg]:size-(--icon-sm)",
        className,
      )}
    >
      {children}
    </span>
  );
}
