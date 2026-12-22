import { CommandPalette, IconButton, TopNav, type CommandItem } from "diakokit";
import { Blocks, BookOpen, House, Palette, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { BrandMark, GitHubIcon } from "../components/brand.tsx";
import { catalogGroups } from "../docs/catalog.ts";
import { spacedName } from "../lib/names.ts";
import { REPO_URL } from "../site.ts";

const LINKS = [
  { href: "/", label: "Home", icon: <House /> },
  { href: "/components/button", label: "Components", icon: <Blocks /> },
  { href: "/tokens", label: "Tokens", icon: <Palette /> },
  { href: "/docs/structure", label: "Docs", icon: <BookOpen /> },
];

/** Site-wide header, floating above the page: links, ⌘K search over every component, preferences and GitHub. */
export function SiteHeader({ controls }: { controls: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searching, setSearching] = useState(false);

  const isActive = (href: string) =>
    href.startsWith("/components/") ? pathname.startsWith("/components/") : pathname === href;

  const groups = [
    {
      label: "Pages",
      items: LINKS.map(({ href, label, icon }): CommandItem => ({
        id: href,
        label,
        icon,
        onSelect: () => void navigate(href),
      })),
    },
    ...catalogGroups.map(([label, entries]) => ({
      label,
      items: entries.map((entry): CommandItem => ({
        id: entry.slug,
        label: spacedName(entry.name),
        keywords: [entry.name, label],
        onSelect: () => void navigate(`/components/${entry.slug}`),
      })),
    })),
  ];

  return (
    <div className="sticky top-(--gap-bento) z-(--z-sticky)">
      <TopNav
        className="shadow-sm"
        brand={
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-control outline-none focus-visible:shadow-focus"
          >
            <BrandMark />
            <span className="max-sm:sr-only">Diako UI</span>
          </Link>
        }
        items={LINKS.map(({ href, label }) => ({ href, label, active: isActive(href) }))}
        renderLink={(item) => <NavLink to={item.href} />}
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
      <CommandPalette
        open={searching}
        onOpenChange={setSearching}
        groups={groups}
        placeholder="Search components and pages"
      />
    </div>
  );
}
