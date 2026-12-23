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
import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from "react-router";
import { usePreferences, type SiteContext } from "./hooks/use-preferences.ts";
import { NotFoundPage } from "./pages/not-found-page.tsx";
import { SITE_NAME } from "./site.ts";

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

export default function Root() {
  const [preferences, update] = usePreferences();
  const panel = preferences.panel === "default" ? undefined : preferences.panel;
  return (
    <DiakoProvider theme={preferences.theme} locale={preferences.locale} panel={panel}>
      <ToastRegion>
        <Outlet context={{ preferences, update } satisfies SiteContext} />
      </ToastRegion>
    </DiakoProvider>
  );
}

/** Only an address the site was not built for ends up here, unless something is broken. */
export function ErrorBoundary() {
  const error = useRouteError();
  if (!isRouteErrorResponse(error) || error.status !== 404) throw error;
  return (
    <main className="mx-auto max-w-(--content-max) p-(--gap-bento)">
      <title>{`Page not found | ${SITE_NAME}`}</title>
      <NotFoundPage />
    </main>
  );
}

/** Shown while an unknown address is looked at (the host's 404 page). */
export function HydrateFallback() {
  return null;
}
