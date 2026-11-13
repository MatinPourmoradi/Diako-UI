import { HaloProvider, ToastRegion } from "@halo/ui";
import { BrowserRouter, Route, Routes } from "react-router";
import { PreferenceControls } from "./components/preference-controls.tsx";
import { usePreferences } from "./hooks/use-preferences.ts";
import { DocsLayout } from "./layout/docs-layout.tsx";
import { ComponentPage } from "./pages/component-page.tsx";
import { NotFoundPage } from "./pages/not-found-page.tsx";
import { ProjectStructurePage } from "./pages/project-structure-page.tsx";
import { TokensPage } from "./pages/tokens-page.tsx";

export function App() {
  const [preferences, update] = usePreferences();
  const panel = preferences.panel === "default" ? undefined : preferences.panel;

  return (
    <HaloProvider theme={preferences.theme} locale={preferences.locale} panel={panel}>
      <ToastRegion>
        <BrowserRouter>
          <Routes>
            <Route
              element={
                <DocsLayout toolbar={<PreferenceControls preferences={preferences} onChange={update} />} />
              }
            >
              <Route index element={<ProjectStructurePage />} />
              <Route path="tokens" element={<TokensPage />} />
              <Route path="components/:slug" element={<ComponentPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastRegion>
    </HaloProvider>
  );
}
