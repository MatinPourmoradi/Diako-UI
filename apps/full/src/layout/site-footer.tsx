import { Link as TextLink } from "diakokit";
import { Link } from "react-router";
import { BrandMark } from "../components/brand.tsx";
import { NPM_URL, REPO_URL } from "../site.ts";

export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-tile bg-tile-quiet p-(--pad-tile) text-body-sm text-secondary">
      <p className="flex items-center gap-3">
        <BrandMark className="size-6" />
        Diako UI, open source under the MIT licence
      </p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
        <TextLink render={<Link to="/components/button" />}>Components</TextLink>
        <TextLink render={<Link to="/docs/structure" />}>Docs</TextLink>
        <TextLink href={REPO_URL}>GitHub</TextLink>
        <TextLink href={NPM_URL}>npm</TextLink>
      </nav>
    </footer>
  );
}
