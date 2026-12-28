import { IconButton } from "diakokit";
import { Languages, Moon, Sun } from "lucide-react";
import { usePreferences } from "../hooks/use-preferences.ts";
import { useWords } from "../lib/words.ts";

/** Theme and language toggles for the topbar. */
export function PreferenceMenu() {
  const { t } = useWords();
  const [preferences, update] = usePreferences();
  const dark =
    preferences.theme === "dark" ||
    (preferences.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <>
      <IconButton
        variant="soft"
        icon={dark ? <Sun /> : <Moon />}
        aria-label={
          dark ? t("Switch to light theme", "رفتن به تم روشن") : t("Switch to dark theme", "رفتن به تم تیره")
        }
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
