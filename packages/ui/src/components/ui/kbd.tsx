import { useSyncExternalStore, type ComponentProps } from "react";
import { cn } from "../../lib/cn.ts";
import { useText } from "../../lib/diako-provider.tsx";

export interface KbdProps extends Omit<ComponentProps<"kbd">, "children"> {
  /** One key, or several for a chord. "Mod" shows the platform's modifier: ⌘ on Apple devices, Ctrl elsewhere. */
  keys: string | string[];
  /** Spoken name; defaults to the keys with symbols spelled out ("Command K"). */
  "aria-label"?: string;
}

const SPOKEN: Record<"en" | "fa", Record<string, string>> = {
  en: {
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
  },
  fa: {
    "⌘": "کامند",
    "⌥": "آپشن",
    "⇧": "شیفت",
    Shift: "شیفت",
    "⌃": "کنترل",
    Ctrl: "کنترل",
    Alt: "آلت",
    "↵": "اینتر",
    Enter: "اینتر",
    "⌫": "بک‌اسپیس",
    "⎋": "اسکیپ",
    Esc: "اسکیپ",
    "↑": "پیکان بالا",
    "↓": "پیکان پایین",
    "←": "پیکان چپ",
    "→": "پیکان راست",
  },
};

/** The server renders Ctrl; on an Apple device the ⌘ replaces it right after hydration, without a mismatch. */
const useApplePlatform = () =>
  useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad|iPod/.test(navigator.userAgent),
    () => false,
  );

const keyClass =
  "inline-grid h-5 min-w-5 place-items-center rounded-check bg-kbd-fill px-1.5 font-mono text-kbd text-on-kbd " +
  "shadow-kbd";

/** A key cap for shortcut hints. Always LTR, even inside Persian text. */
export function Kbd({ keys, className, "aria-label": ariaLabel, ...props }: KbdProps) {
  const apple = useApplePlatform();
  const resolved = (Array.isArray(keys) ? keys : [keys]).map((key) =>
    key === "Mod" ? (apple ? "⌘" : "Ctrl") : key,
  );
  const names = useText(SPOKEN);
  const spoken = ariaLabel ?? resolved.map((key) => names[key] ?? key).join(" ");
  // Text for screen readers: aria-label is not allowed on <kbd>, so some of them skip it.
  const isolate = "[unicode-bidi:isolate]";

  if (resolved.length === 1) {
    return (
      <kbd {...props} dir="ltr" className={cn("relative", keyClass, isolate, className)}>
        <span aria-hidden>{resolved[0]}</span>
        <span className="sr-only">{spoken}</span>
      </kbd>
    );
  }
  // A chord is a <kbd> of <kbd>s, per HTML.
  return (
    <kbd {...props} dir="ltr" className={cn("relative inline-flex gap-1", isolate, className)}>
      {resolved.map((key, index) => (
        <kbd key={index} aria-hidden className={keyClass}>
          {key}
        </kbd>
      ))}
      <span className="sr-only">{spoken}</span>
    </kbd>
  );
}
