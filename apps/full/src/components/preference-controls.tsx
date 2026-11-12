import { SlideToggle } from "@halo/ui";
import type { Panel, Preferences } from "../hooks/use-preferences.ts";

const THEMES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

const LOCALES = [
  { value: "en", label: "EN · LTR" },
  { value: "fa", label: "FA · RTL" },
] as const;

const PANELS: readonly { value: Panel; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "customer", label: "Customer" },
];

interface PreferenceControlsProps {
  preferences: Preferences;
  onChange: (patch: Partial<Preferences>) => void;
}

/** Site-wide switches: theme, language/direction and panel theme. */
export function PreferenceControls({ preferences, onChange }: PreferenceControlsProps) {
  return (
    <>
      <SlideToggle
        aria-label="Theme"
        options={THEMES}
        value={preferences.theme}
        onValueChange={(theme) => onChange({ theme })}
      />
      <SlideToggle
        aria-label="Language and direction"
        options={LOCALES}
        value={preferences.locale}
        onValueChange={(locale) => onChange({ locale })}
      />
      <SlideToggle
        aria-label="Panel theme"
        options={PANELS}
        value={preferences.panel}
        onValueChange={(panel) => onChange({ panel })}
      />
    </>
  );
}
