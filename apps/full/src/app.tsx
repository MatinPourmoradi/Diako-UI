import { DiakoProvider, ToastRegion } from "diakokit";
import { lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { PreferenceControls } from "./components/preference-controls.tsx";
import { usePreferences } from "./hooks/use-preferences.ts";
import { DocsLayout } from "./layout/docs-layout.tsx";
import { SiteLayout } from "./layout/site-layout.tsx";
import { withPageTransition } from "./lib/transition.ts";
import { NotFoundPage } from "./pages/not-found-page.tsx";

// Each page loads on first visit (DocsLayout's Suspense shows the fallback meanwhile).
const HomePage = lazy(() => import("./pages/home-page.tsx").then((m) => ({ default: m.HomePage })));
const ComponentPage = lazy(() =>
  import("./pages/component-page.tsx").then((m) => ({ default: m.ComponentPage })),
);
const ProjectStructurePage = lazy(() =>
  import("./pages/project-structure-page.tsx").then((m) => ({ default: m.ProjectStructurePage })),
);
const TokensPage = lazy(() => import("./pages/tokens-page.tsx").then((m) => ({ default: m.TokensPage })));

export function App() {
  const [preferences, update] = usePreferences();
  const panel = preferences.panel === "default" ? undefined : preferences.panel;

  return (
    <DiakoProvider theme={preferences.theme} locale={preferences.locale} panel={panel}>
      <ToastRegion>
        <BrowserRouter>
          <Routes>
            <Route
              element={
                <SiteLayout
                  controls={
                    <PreferenceControls
                      preferences={preferences}
                      onChange={(patch) => withPageTransition(() => update(patch))}
                    />
                  }
                />
              }
            >
              <Route index element={<HomePage />} />
              <Route element={<DocsLayout />}>
                <Route path="docs/structure" element={<ProjectStructurePage />} />
                <Route path="tokens" element={<TokensPage />} />
                <Route path="components/:slug" element={<ComponentPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastRegion>
    </DiakoProvider>
  );
}
