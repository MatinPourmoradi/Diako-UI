import { DirectionProvider } from "@base-ui/react/direction-provider";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = Exclude<Theme, "system">;
export type Dir = "ltr" | "rtl";
export type Locale = "en" | "fa";

export interface DiakoProviderProps {
  /** Sets data-theme on <html>; "system" follows prefers-color-scheme and updates live. */
  theme?: Theme;
  /** Sets dir on <html> and Base UI's DirectionProvider. Defaults from locale (fa → rtl). */
  dir?: Dir;
  /** Sets lang on <html>; switches the font stack, digits, calendar and the components' built-in texts. */
  locale?: Locale;
  /** Sets data-panel on <html>, selecting a panel theme (e.g. "customer"). */
  panel?: string;
  children: ReactNode;
}

interface DiakoContextValue {
  theme: ResolvedTheme;
  dir: Dir;
  locale: Locale;
}

const DiakoContext = createContext<DiakoContextValue>({ theme: "light", dir: "ltr", locale: "en" });

const DARK_QUERY = "(prefers-color-scheme: dark)";

function subscribeToColorScheme(onChange: () => void): () => void {
  const query = window.matchMedia(DARK_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const preferredTheme = (): ResolvedTheme => (window.matchMedia(DARK_QUERY).matches ? "dark" : "light");

function useSystemTheme(): ResolvedTheme {
  return useSyncExternalStore(subscribeToColorScheme, preferredTheme, () => "light");
}

/** Owns the document attributes Diako styles from: lang, dir, data-theme, data-panel. Router- and framework-agnostic. */
export function DiakoProvider({ theme = "light", dir, locale = "en", panel, children }: DiakoProviderProps) {
  const systemTheme = useSystemTheme();
  const resolvedTheme = theme === "system" ? systemTheme : theme;
  const resolvedDir = dir ?? (locale === "fa" ? "rtl" : "ltr");

  useLayoutEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = resolvedDir;
    // Asked again here: while server HTML is taken over, resolvedTheme is still the server's guess.
    html.dataset.theme = theme === "system" ? preferredTheme() : theme;
    if (panel) html.dataset.panel = panel;
    else delete html.dataset.panel;
  }, [locale, resolvedDir, theme, systemTheme, panel]);

  const value = useMemo(
    () => ({ theme: resolvedTheme, dir: resolvedDir, locale }),
    [resolvedTheme, resolvedDir, locale],
  );

  return (
    <DiakoContext value={value}>
      <DirectionProvider direction={resolvedDir}>{children}</DirectionProvider>
    </DiakoContext>
  );
}

export const useDirection = (): Dir => useContext(DiakoContext).dir;
export const useLocale = (): Locale => useContext(DiakoContext).locale;
export const useResolvedTheme = (): ResolvedTheme => useContext(DiakoContext).theme;

/** A component's built-in texts in the panel's language. Every one of them can be replaced through a prop. */
export const useText = <T,>(text: Record<Locale, T>): T => text[useLocale()];
