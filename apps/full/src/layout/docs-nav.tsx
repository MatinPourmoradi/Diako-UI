import type { ReactNode } from "react";
import { NavLink } from "react-router";
import { catalogGroups, isImplemented } from "../docs/catalog.ts";

const GUIDES = [
  { to: "/", label: "Project structure" },
  { to: "/tokens", label: "Tokens" },
] as const;

const linkClass = ({ isActive }: { isActive: boolean }) =>
  "flex min-h-(--menu-item-height) items-center justify-between gap-2 rounded-control px-3 text-label " +
  "transition-colors duration-(--duration-fast) focus-visible:shadow-focus " +
  (isActive
    ? "bg-sidebar-item-active text-on-sidebar-item-active"
    : "text-on-sidebar hover:bg-sidebar-item-hover");

function NavGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="px-3 pt-4 text-overline text-muted uppercase rtl:normal-case">{title}</p>
      <ul className="flex flex-col gap-0.5">{children}</ul>
    </div>
  );
}

/** Docs navigation: guides, then every component of the spec in spec order. Built ones are marked. */
export function DocsNav({ onNavigate }: { onNavigate: () => void }) {
  return (
    <nav aria-label="Documentation" className="flex flex-col">
      <NavGroup title="Getting started">
        {GUIDES.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} end className={linkClass} onClick={onNavigate}>
              {label}
            </NavLink>
          </li>
        ))}
      </NavGroup>
      {catalogGroups.map(([group, entries]) => (
        <NavGroup key={group} title={group}>
          {entries.map((entry) => (
            <li key={entry.slug}>
              <NavLink to={`/components/${entry.slug}`} className={linkClass} onClick={onNavigate}>
                {entry.name}
                {isImplemented(entry.slug) && (
                  <span className="size-2 shrink-0 rounded-full bg-accent" aria-label="implemented" />
                )}
              </NavLink>
            </li>
          ))}
        </NavGroup>
      ))}
    </nav>
  );
}
