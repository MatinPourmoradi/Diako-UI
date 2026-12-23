import { Input, Kbd } from "diakokit";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router";
import { catalogGroups } from "../docs/catalog.ts";
import { spacedName } from "../lib/names.ts";

const GUIDES = [
  { to: "/docs/start", label: "Installation" },
  { to: "/docs/structure", label: "Project structure" },
  { to: "/tokens", label: "Tokens" },
] as const;

/** Every component once, A–Z, with a readable label and a key that ignores spaces and case. */
const ENTRIES = catalogGroups
  .flatMap(([, entries]) => entries)
  .map((entry) => ({ ...entry, label: spacedName(entry.name), key: entry.name.toLowerCase() }))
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
 * "/" focuses it from anywhere and Escape clears it.
 */
export function DocsNav({ onNavigate }: { onNavigate: () => void }) {
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const needle = query.trim().toLowerCase();

  const letters = useMemo(() => {
    const matches = ENTRIES.filter(
      (entry) =>
        !needle ||
        entry.key.includes(needle.replace(/\s+/g, "")) ||
        entry.group.toLowerCase().includes(needle),
    );
    const byLetter = new Map<string, typeof matches>();
    for (const entry of matches) {
      const letter = entry.name[0]?.toUpperCase() ?? "#";
      byLetter.set(letter, [...(byLetter.get(letter) ?? []), entry]);
    }
    return [...byLetter];
  }, [needle]);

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
    <nav ref={navRef} aria-label="Documentation" className="flex min-h-0 w-full flex-col">
      <div className="flex flex-col pb-2 [--field-bg-soft:var(--bg-raised)]">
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
      </div>

      <div className="soft-y -mx-1 min-h-0 px-1 pb-1 lg:overflow-y-auto">
        {!needle && (
          <NavGroup title="Getting started">
            {GUIDES.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end viewTransition className={linkClass} onClick={onNavigate}>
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
                <NavLink
                  to={`/components/${entry.slug}`}
                  viewTransition
                  className={linkClass}
                  onClick={onNavigate}
                >
                  <span className="truncate">
                    <Highlight text={entry.label} query={needle} />
                  </span>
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
      </div>
    </nav>
  );
}
