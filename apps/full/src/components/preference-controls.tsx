import { IconButton, Popover, SegmentedControl, useResolvedTheme } from "diakokit";
import { Moon, SlidersHorizontal, Sun } from "lucide-react";
import type { ReactNode } from "react";
import type { Panel, Preferences } from "../hooks/use-preferences.ts";

const THEMES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

const LOCALES = [
  { value: "en", label: "English" },
  { value: "fa", label: "Persian" },
] as const;

const PANELS: readonly { value: Panel; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "customer", label: "Customer" },
];

interface PreferenceControlsProps {
  preferences: Preferences;
  onChange: (patch: Partial<Preferences>) => void;
}

function Setting({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span aria-hidden className="text-label-sm text-secondary">
        {label}
      </span>
      {children}
    </div>
  );
}

/** Site-wide switches: one-click light/dark, and a popover with theme, language and brand theme. */
export function PreferenceControls({ preferences, onChange }: PreferenceControlsProps) {
  const dark = useResolvedTheme() === "dark";
  return (
    <>
      <IconButton
        variant="ghost"
        icon={dark ? <Sun /> : <Moon />}
        aria-label={dark ? "Use light theme" : "Use dark theme"}
        onClick={() => onChange({ theme: dark ? "light" : "dark" })}
      />
      <Popover
        align="end"
        title="Appearance"
        trigger={
          <IconButton
            variant="ghost"
            icon={<SlidersHorizontal />}
            aria-label="Appearance"
            className="max-sm:hidden"
          />
        }
      >
        <div className="flex flex-col gap-4 pt-2">
          <Setting label="Theme">
            <SegmentedControl
              fullWidth
              aria-label="Theme"
              options={[...THEMES]}
              value={preferences.theme}
              onChange={(theme) => onChange({ theme })}
            />
          </Setting>
          <Setting label="Brand theme">
            <SegmentedControl
              fullWidth
              aria-label="Brand theme"
              options={[...PANELS]}
              value={preferences.panel}
              onChange={(panel) => onChange({ panel })}
            />
          </Setting>
          <Setting label="Example language">
            <SegmentedControl
              fullWidth
              aria-label="Example language"
              options={[...LOCALES]}
              value={preferences.locale}
              onChange={(locale) => onChange({ locale })}
            />
          </Setting>
        </div>
      </Popover>
    </>
  );
}
