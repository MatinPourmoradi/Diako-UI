import { useEffect, useState } from "react";
import type { Locale, Theme } from "diakokit";

export type Panel = "default" | "customer";

export interface Preferences {
  theme: Theme;
  locale: Locale;
  panel: Panel;
}

/** Same key the pre-paint script in index.html reads. */
const STORAGE_KEY = "diako-prefs";
const DEFAULTS: Preferences = { theme: "system", locale: "en", panel: "default" };

function load(): Preferences {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
  } catch {
    return DEFAULTS;
  }
}

/** Docs-site preferences (theme, locale, panel), remembered per browser. */
export function usePreferences() {
  const [preferences, setPreferences] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Storage can be unavailable (private mode); preferences then last for the session only.
    }
  }, [preferences]);

  const update = (patch: Partial<Preferences>) => setPreferences((current) => ({ ...current, ...patch }));
  return [preferences, update] as const;
}
