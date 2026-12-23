import { PreferenceControls } from "../components/preference-controls.tsx";
import type { SiteContext } from "../hooks/use-preferences.ts";
import { withWave } from "../lib/transition.ts";

/** Theme, language and look, for the header; a change spreads over the page as a wave. */
export function SiteControls({ preferences, update }: SiteContext) {
  return <PreferenceControls preferences={preferences} onChange={(patch) => withWave(() => update(patch))} />;
}
