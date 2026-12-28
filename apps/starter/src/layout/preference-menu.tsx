import { IconButton } from "diakokit";
import { Languages, Moon, Sun } from "lucide-react";
import { usePreferences } from "../hooks/use-preferences.ts";
import { useText } from "../text.ts";

/** Theme and language toggles for the topbar. */
export function PreferenceMenu() {
  const [preferences, update] = usePreferences();
  const text = useText();
  const dark =
    preferences.theme === "dark" ||
    (preferences.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <>
      <IconButton
        variant="soft"
        icon={dark ? <Sun /> : <Moon />}
        aria-label={dark ? text.lightTheme : text.darkTheme}
        onClick={() => update({ theme: dark ? "light" : "dark" })}
      />
      <IconButton
        variant="soft"
        icon={<Languages />}
        aria-label={preferences.locale === "fa" ? "English" : "فارسی"}
        onClick={() => update({ locale: preferences.locale === "fa" ? "en" : "fa" })}
      />
    </>
  );
}
