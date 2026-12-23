import { useOutletContext } from "react-router";
import { PreferenceControls } from "../components/preference-controls.tsx";
import type { SiteContext } from "../hooks/use-preferences.ts";
import { SiteLayout } from "../layout/site-layout.tsx";
import { withWave } from "../lib/transition.ts";

export default function Site() {
  const { preferences, update } = useOutletContext<SiteContext>();
  return (
    <SiteLayout
      controls={
        <PreferenceControls preferences={preferences} onChange={(patch) => withWave(() => update(patch))} />
      }
    />
  );
}
