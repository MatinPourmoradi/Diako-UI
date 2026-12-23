import { useOutletContext } from "react-router";
import type { SiteContext } from "../hooks/use-preferences.ts";
import { SiteControls } from "../layout/site-controls.tsx";
import { SiteLayout } from "../layout/site-layout.tsx";

export default function Site() {
  return <SiteLayout controls={<SiteControls {...useOutletContext<SiteContext>()} />} />;
}
