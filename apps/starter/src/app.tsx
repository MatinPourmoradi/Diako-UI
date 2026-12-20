import { DiakoProvider, ToastRegion } from "diakokit";
import { BrowserRouter, Route, Routes } from "react-router";
import { PreferenceContext, usePreferenceState } from "./hooks/use-preferences.ts";
import { PanelLayout } from "./layout/panel-layout.tsx";
import { DashboardPage } from "./pages/dashboard-page.tsx";
import { NotFoundPage } from "./pages/not-found-page.tsx";
import { SignInPage } from "./pages/sign-in-page.tsx";

export function App() {
  const state = usePreferenceState();
  const [preferences] = state;

  return (
    <PreferenceContext value={state}>
      <DiakoProvider theme={preferences.theme} locale={preferences.locale}>
        <ToastRegion>
          <BrowserRouter>
            <Routes>
              <Route path="sign-in" element={<SignInPage />} />
              <Route element={<PanelLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToastRegion>
      </DiakoProvider>
    </PreferenceContext>
  );
}
