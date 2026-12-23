import { IconButton, TopNav } from "diakokit";
import { Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { BrandMark, GitHubIcon } from "../components/brand.tsx";
import { REPO_URL } from "../site.ts";
import { SiteSearch } from "./site-search.tsx";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/docs/start", label: "Getting started" },
  { href: "/components", label: "Components" },
  { href: "/tokens", label: "Tokens" },
];

/** Site-wide header, floating above the page: links, ⌘K search over every component, preferences and GitHub. */
export function SiteHeader({ controls }: { controls: ReactNode }) {
  const { pathname } = useLocation();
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
            viewTransition
            className="flex items-center gap-2.5 rounded-control outline-none focus-visible:shadow-focus"
          >
            <BrandMark />
            <span className="max-sm:sr-only">Diako UI</span>
          </Link>
        }
        items={LINKS.map(({ href, label }) => ({ href, label, active: isActive(href) }))}
        renderLink={(item) => <NavLink to={item.href} viewTransition />}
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
