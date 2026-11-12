import type { ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";

export interface KbdProps extends Omit<ComponentProps<"kbd">, "children"> {
  /** One key, or several for a chord. "Mod" shows the platform's modifier: ⌘ on Apple devices, Ctrl elsewhere. */
  keys: string | string[];
  /** Spoken name; defaults to the keys with symbols spelled out ("Command K"). */
  "aria-label"?: string;
}

const SPOKEN: Record<string, string> = {
  "⌘": "Command",
  "⌥": "Option",
  "⇧": "Shift",
  "⌃": "Control",
  Ctrl: "Control",
  "↵": "Enter",
  "⌫": "Backspace",
  "⎋": "Escape",
  "↑": "Up arrow",
  "↓": "Down arrow",
  "←": "Left arrow",
  "→": "Right arrow",
};

const isApplePlatform = () =>
  typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);

const resolveKey = (key: string) => (key === "Mod" ? (isApplePlatform() ? "⌘" : "Ctrl") : key);

const keyClass =
  "inline-grid h-5 min-w-5 place-items-center rounded-check bg-kbd-fill px-1.5 font-mono text-kbd text-on-kbd " +
  "shadow-kbd";

/** A key cap for shortcut hints. Always LTR, even inside Persian text. */
export function Kbd({ keys, className, "aria-label": ariaLabel, ...props }: KbdProps) {
  const resolved = (Array.isArray(keys) ? keys : [keys]).map(resolveKey);
  const spoken = ariaLabel ?? resolved.map((key) => SPOKEN[key] ?? key).join(" ");
  const isolate = "[unicode-bidi:isolate]";

  if (resolved.length === 1) {
    return (
      <kbd {...props} dir="ltr" aria-label={spoken} className={cn(keyClass, isolate, className)}>
        {resolved[0]}
      </kbd>
    );
  }
  // A chord is a <kbd> of <kbd>s, per HTML.
  return (
    <kbd {...props} dir="ltr" aria-label={spoken} className={cn("inline-flex gap-1", isolate, className)}>
      {resolved.map((key, index) => (
        <kbd key={index} aria-hidden className={keyClass}>
          {key}
        </kbd>
      ))}
    </kbd>
  );
}
