import { createContext, useContext, useEffect, useState } from "react";
import type { Locale, Theme } from "diakokit";

export interface Preferences {
  theme: Theme;
  locale: Locale;
}

/** Same key the pre-paint script in index.html reads. */
const STORAGE_KEY = "panel-prefs";
const DEFAULTS: Preferences = { theme: "system", locale: "en" };

function load(): Preferences {
  try {
    const saved = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
    // The docs site opens the demo in the look the visitor already has there.
    const asked = new URLSearchParams(location.search).get("theme");
    return asked === "light" || asked === "dark" ? { ...saved, theme: asked } : saved;
  } catch {
    return DEFAULTS;
  }
}

/** Theme and locale, remembered per browser. Call once, in <App>. */
export function usePreferenceState() {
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

export const PreferenceContext = createContext<ReturnType<typeof usePreferenceState> | null>(null);

/** Read and change preferences anywhere below <App>. */
export function usePreferences() {
  const value = useContext(PreferenceContext);
  if (!value) throw new Error("usePreferences must be used inside <App>");
  return value;
}
