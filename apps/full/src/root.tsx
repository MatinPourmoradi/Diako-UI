import "@fontsource/urbanist/400.css";
import "@fontsource/urbanist/500.css";
import "@fontsource/urbanist/600.css";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "./styles.css";
import regular from "@fontsource/urbanist/files/urbanist-latin-400-normal.woff2?url";
import medium from "@fontsource/urbanist/files/urbanist-latin-500-normal.woff2?url";

import { DiakoProvider, ToastRegion } from "diakokit";
import { useState, type ReactNode } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useRouteError,
  type Blocker,
} from "react-router";
import { usePreferences, type SiteContext } from "./hooks/use-preferences.ts";
import { OfflineGuard } from "./layout/offline-guard.tsx";
import { SiteControls } from "./layout/site-controls.tsx";
import { SiteLayout } from "./layout/site-layout.tsx";
import { problemOf } from "./lib/problem.ts";
import { ProblemPage } from "./pages/problem-page.tsx";

/** Applies saved preferences before first paint, so the page never flashes the wrong theme or direction. */
const PRE_PAINT = `try {
  const prefs = JSON.parse(localStorage.getItem("diako-prefs") || "{}");
  const html = document.documentElement;
  const dark = matchMedia("(prefers-color-scheme: dark)").matches;
  html.dataset.theme = prefs.theme === "system" || !prefs.theme ? (dark ? "dark" : "light") : prefs.theme;
  if (prefs.locale === "fa") Object.assign(html, { lang: "fa", dir: "rtl" });
  if (prefs.panel && prefs.panel !== "default") html.dataset.panel = prefs.panel;
} catch {}`;

/** The document around every page. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    // The script below may have changed these attributes before React takes over.
    <html lang="en" dir="ltr" data-theme="light" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={`${import.meta.env.BASE_URL}favicon.svg`} type="image/svg+xml" />
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT }} />
        {[regular, medium].map((font) => (
          <link key={font} rel="preload" href={font} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

/** What the whole site stands in: the visitor's theme, language and look. */
function Site({ children }: { children: (context: SiteContext) => ReactNode }) {
  const [preferences, update] = usePreferences();
  const panel = preferences.panel === "default" ? undefined : preferences.panel;
  return (
    <DiakoProvider theme={preferences.theme} locale={preferences.locale} panel={panel}>
      <ToastRegion>{children({ preferences, update })}</ToastRegion>
    </DiakoProvider>
  );
}

export default function Root() {
  const [visit, setVisit] = useState<Blocker>();
  return (
    <Site>
      {(context) => (
        <>
          <OfflineGuard onChange={setVisit} />
          {visit?.state === "blocked" ? (
            <SiteLayout controls={<SiteControls {...context} />}>
              <ProblemPage problem="offline" open={visit.proceed} back={visit.reset} />
            </SiteLayout>
          ) : (
            <Outlet context={context} />
          )}
        </>
      )}
    </Site>
  );
}

/** A page outside the docs failed, or the frame around them did. */
export function ErrorBoundary() {
  const error = useRouteError();
  const { pathname } = useLocation();
  return (
    <Site>
      {(context) => (
        <SiteLayout controls={<SiteControls {...context} />}>
          <ProblemPage problem={problemOf(error, pathname)} error={error} />
        </SiteLayout>
      )}
    </Site>
  );
}

/** The host's 404 page: only an address without a page of its own is answered with it. */
export function HydrateFallback() {
  return (
    <Site>
      {(context) => (
        <SiteLayout controls={<SiteControls {...context} />}>
          <ProblemPage problem="missing" />
        </SiteLayout>
      )}
    </Site>
  );
}
