import { IconButton, TopNav } from "diakokit";
import { Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { BrandMark, FigmaIcon, GitHubIcon } from "../components/brand.tsx";
import { useDemoPath } from "../lib/use-demo-path.ts";
import { FIGMA_URL, REPO_URL } from "../site.ts";
import { SiteSearch } from "./site-search.tsx";

/** The demo panel is an app of its own, so the browser has to load it. */
const DEMO = "/demo/";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/docs/start", label: "Getting started" },
  { href: "/components", label: "Components" },
  { href: "/tokens", label: "Tokens" },
  { href: "/docs/ai", label: "MCP Server" },
  { href: DEMO, label: "Demo" },
];

/** Site-wide header, floating above the page: links, ⌘K search over every component, preferences, Figma and GitHub. */
export function SiteHeader({ controls }: { controls: ReactNode }) {
  const { pathname } = useLocation();
  const demo = useDemoPath();
  const [searching, setSearching] = useState(false);

  const isActive = (href: string) =>
    href === "/components" ? pathname.startsWith("/components") : pathname === href;

  return (
    <div className="sticky top-(--gap-bento) z-(--z-sticky)">
      <TopNav
        className="shadow-sm"
        brand={
          <Link
            to="/"
            prefetch="intent"
            viewTransition
            className="flex items-center gap-2.5 rounded-control outline-none focus-visible:shadow-focus"
          >
            <BrandMark />
            <span className="max-sm:sr-only">Diako UI</span>
          </Link>
        }
        items={LINKS.map(({ href, label }) => ({ href, label, active: isActive(href) }))}
        renderLink={(item) =>
          item.href === DEMO ? (
            <Link reloadDocument to={demo} />
          ) : (
            <NavLink to={item.href} prefetch="intent" viewTransition />
          )
        }
        end={
          <>
            <IconButton
              variant="soft"
              icon={<Search />}
              aria-label="Search components"
              onClick={() => setSearching(true)}
            />
            {controls}
            <IconButton
              variant="ghost"
              icon={<FigmaIcon />}
              aria-label="Diako UI kit on Figma"
              className="max-sm:hidden"
              render={<a href={FIGMA_URL} target="_blank" rel="noreferrer" />}
            />
            <IconButton
              variant="ghost"
              icon={<GitHubIcon />}
              aria-label="Diako UI on GitHub"
              render={<a href={REPO_URL} target="_blank" rel="noreferrer" />}
            />
          </>
        }
      />
      <SiteSearch open={searching} onOpenChange={setSearching} />
    </div>
  );
}
