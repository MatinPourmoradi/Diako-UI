import { Input, Kbd, SegmentedControl } from "diakokit";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router";
import { catalogGroups, isImplemented } from "../docs/catalog.ts";

const GUIDES = [
  { to: "/", label: "Project structure" },
  { to: "/tokens", label: "Tokens" },
] as const;

type Filter = "all" | "built";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "built", label: "Built" },
] as const;

/** "PageHeader" → "Page Header"; runs of capitals stay together ("KPICard" → "KPI Card"). */
const spaced = (name: string) =>
  name.replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/([a-z\d])([A-Z])/g, "$1 $2");

/** Every component once, A–Z, with a readable label and a key that ignores spaces and case. */
const ENTRIES = catalogGroups
  .flatMap(([, entries]) => entries)
  .map((entry) => ({ ...entry, label: spaced(entry.name), key: entry.name.toLowerCase() }))
  .sort((a, b) => a.label.localeCompare(b.label, "en"));

const linkClass = ({ isActive }: { isActive: boolean }) =>
  "flex h-8 items-center justify-between gap-2 rounded-control px-3 text-body-sm " +
  "transition-colors duration-(--duration-fast) focus-visible:shadow-focus " +
  (isActive
    ? "bg-sidebar-item-active text-on-sidebar-item-active font-medium"
    : "text-on-sidebar hover:bg-sidebar-item-hover");

function NavGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-0.5">
      <p aria-hidden className="px-3 pt-4 pb-1 text-label-sm font-semibold text-primary">
        {title}
      </p>
      <ul className="flex flex-col gap-px">{children}</ul>
    </section>
  );
}

/** The name with the matching part in bold, so the eye lands on why it matched. */
function Highlight({ text, query }: { text: string; query: string }) {
  // Spaces are optional on both sides: "pageh" and "page h" both mark "Page H".
  const letters = [...query.replace(/\s+/g, "")].map((char) => char.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const match = letters.length ? new RegExp(letters.join("\\s?"), "i").exec(text) : null;
  if (!match) return <>{text}</>;
  const end = match.index + match[0].length;
  return (
    <>
      {text.slice(0, match.index)}
      <mark className="bg-transparent font-semibold text-current">{text.slice(match.index, end)}</mark>
      {text.slice(end)}
    </>
  );
}

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/**
 * Docs navigation: guides, then every component A–Z under letter headings. Search filters by name or group;
 * "/" focuses it from anywhere and Escape clears it. Built components carry a dot.
 */
export function DocsNav({ onNavigate }: { onNavigate: () => void }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const searchRef = useRef<HTMLInputElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const needle = query.trim().toLowerCase();

  const letters = useMemo(() => {
    const matches = ENTRIES.filter(
      (entry) =>
        (filter === "all" || isImplemented(entry.slug)) &&
        (!needle ||
          entry.key.includes(needle.replace(/\s+/g, "")) ||
          entry.group.toLowerCase().includes(needle)),
    );
    const byLetter = new Map<string, typeof matches>();
    for (const entry of matches) {
      const letter = entry.name[0]?.toUpperCase() ?? "#";
      byLetter.set(letter, [...(byLetter.get(letter) ?? []), entry]);
    }
    return [...byLetter];
  }, [needle, filter]);

  const builtCount = useMemo(() => ENTRIES.filter((entry) => isImplemented(entry.slug)).length, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "/" && !isTyping(event.target)) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Keep the current page's link in view, e.g. after following a link from the content.
  useEffect(() => {
    navRef.current?.querySelector("[aria-current=page]")?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  return (
    <nav ref={navRef} aria-label="Documentation" className="flex flex-col">
      <div className="sticky -top-2 z-1 -mx-2 -mt-2 flex flex-col gap-2 rounded-t-tile border-b border-subtle bg-sidebar p-2 [--field-bg-soft:var(--bg-raised)]">
        <Input
          ref={searchRef}
          variant="soft"
          size="sm"
          type="search"
          placeholder="Search components"
          aria-label="Search components"
          leadingIcon={<Search />}
          action={query ? undefined : <Kbd keys="/" />}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && query) {
              event.stopPropagation();
              setQuery("");
            }
          }}
        />
        <div className="flex items-center justify-between gap-2 px-1">
          <SegmentedControl aria-label="Show" options={FILTERS} value={filter} onChange={setFilter} />
          <span className="text-caption text-muted">
            {builtCount} / {ENTRIES.length} built
          </span>
        </div>
      </div>

      {!needle && (
        <NavGroup title="Getting started">
          {GUIDES.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end className={linkClass} onClick={onNavigate}>
                {label}
              </NavLink>
            </li>
          ))}
        </NavGroup>
      )}

      {letters.map(([letter, entries]) => (
        <NavGroup key={letter} title={letter}>
          {entries.map((entry) => (
            <li key={entry.slug}>
              <NavLink to={`/components/${entry.slug}`} className={linkClass} onClick={onNavigate}>
                <span className="truncate">
                  <Highlight text={entry.label} query={needle} />
                </span>
                {isImplemented(entry.slug) && (
                  <span className="size-1.5 shrink-0 rounded-full bg-accent" role="img" aria-label="built" />
                )}
              </NavLink>
            </li>
          ))}
        </NavGroup>
      ))}

      {letters.length === 0 && (
        <p role="status" className="px-3 py-6 text-center text-body-sm text-muted">
          No components match “{query.trim()}”.
        </p>
      )}
    </nav>
  );
}
