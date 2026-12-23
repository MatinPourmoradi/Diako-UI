import { useLayoutEffect, useState } from "react";
import type { Locale, Theme } from "diakokit";

export type Panel = "default" | "customer";

export interface Preferences {
  theme: Theme;
  locale: Locale;
  panel: Panel;
}

/** Same key the pre-paint script in root.tsx reads. */
const STORAGE_KEY = "diako-prefs";
const DEFAULTS: Preferences = { theme: "system", locale: "en", panel: "default" };
const KEYS = ["theme", "locale", "panel"] as const;

function load(): Preferences {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
  } catch {
    return DEFAULTS;
  }
}

/** Docs-site preferences (theme, locale, panel), remembered per browser. */
export function usePreferences() {
  // The server knows no visitor: its HTML has the defaults, and the saved ones follow before the first paint.
  const [preferences, setPreferences] = useState(DEFAULTS);
  useLayoutEffect(() => {
    const saved = load();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a store would only update after that paint
    setPreferences((now) => (KEYS.every((key) => now[key] === saved[key]) ? now : saved));
  }, []);

  const update = (patch: Partial<Preferences>) => {
    const next = { ...preferences, ...patch };
    setPreferences(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be unavailable (private mode); preferences then last for the session only.
    }
  };
  return [preferences, update] as const;
}

/** What the root hands down to every page. */
export interface SiteContext {
  preferences: Preferences;
  update: (patch: Partial<Preferences>) => void;
}
