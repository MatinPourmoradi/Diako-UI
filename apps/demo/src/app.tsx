import { useEffect } from "react";
import { DiakoProvider, ToastRegion } from "diakokit";
import { BrowserRouter, Route, Routes } from "react-router";
import { PreferenceContext, usePreferenceState } from "./hooks/use-preferences.ts";
import { PanelLayout } from "./layout/panel-layout.tsx";
import { pages } from "./nav.tsx";
import { NotFoundPage } from "./pages/not-found-page.tsx";
import { SignInPage } from "./pages/sign-in-page.tsx";

export function App() {
  const state = usePreferenceState();
  const [preferences] = state;

  useEffect(() => {
    document.title = preferences.locale === "fa" ? "پنل نمایشی | Diako UI" : "Demo panel | Diako UI";
  }, [preferences.locale]);

  return (
    <PreferenceContext value={state}>
      <DiakoProvider theme={preferences.theme} locale={preferences.locale}>
        <ToastRegion>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
              <Route path="sign-in" element={<SignInPage />} />
              <Route element={<PanelLayout />}>
                {pages.map(({ path, page: Page }) =>
                  path === "" ? (
                    <Route key="home" index element={<Page />} />
                  ) : (
                    <Route key={path} path={`${path}/*`} element={<Page />} />
                  ),
                )}
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToastRegion>
      </DiakoProvider>
    </PreferenceContext>
  );
}
