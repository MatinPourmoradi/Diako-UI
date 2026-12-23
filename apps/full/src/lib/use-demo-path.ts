import { useResolvedTheme } from "diakokit";
import { useHydrated } from "./use-hydrated.ts";

/** Address of the demo panel (its own app, see react-router.config.ts), opened in the look this page has. */
export function useDemoPath() {
  const theme = useResolvedTheme();
  return useHydrated() ? `/demo/?theme=${theme}` : "/demo/";
}
