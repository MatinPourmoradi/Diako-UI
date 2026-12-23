import { useLocation, useRouteError } from "react-router";
import { problemOf } from "../lib/problem.ts";
import { ProblemPage } from "../pages/problem-page.tsx";

export { DocsLayout as default } from "../layout/docs-layout.tsx";

/** A docs page that fails leaves the site's header in place. */
export function ErrorBoundary() {
  const error = useRouteError();
  const { pathname } = useLocation();
  return <ProblemPage problem={problemOf(error, pathname)} error={error} />;
}
