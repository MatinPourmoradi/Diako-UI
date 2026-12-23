import { CommandPalette, type CommandItem } from "diakokit";
import { BookOpen, Bot, House, Palette } from "lucide-react";
import { useNavigate } from "react-router";
import { catalogGroups } from "../docs/catalog.ts";
import { spacedName } from "../lib/names.ts";

const PAGES = [
  { href: "/", label: "Home", icon: <House /> },
  { href: "/docs/start", label: "Getting started", icon: <BookOpen /> },
  { href: "/docs/ai", label: "Use it with AI (MCP server)", icon: <Bot /> },
  { href: "/tokens", label: "Tokens", icon: <Palette /> },
];

interface SiteSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Handles a component itself; return false to open its docs page as usual. */
  onComponent?: (slug: string) => boolean;
}

/** ⌘K search over every component and page. */
export function SiteSearch({ open, onOpenChange, onComponent }: SiteSearchProps) {
  const navigate = useNavigate();
  const groups = [
    ...catalogGroups.map(([label, entries]) => ({
      label,
      items: entries.map((entry): CommandItem => ({
        id: entry.slug,
        label: spacedName(entry.name),
        keywords: [entry.name, label],
        onSelect: () => {
          if (!onComponent?.(entry.slug)) void navigate(`/components/${entry.slug}`);
        },
      })),
    })),
    {
      label: "Pages",
      items: PAGES.map(({ href, label, icon }): CommandItem => ({
        id: href,
        label,
        icon,
        onSelect: () => void navigate(href),
      })),
    },
  ];
  return (
    <CommandPalette
      open={open}
      onOpenChange={onOpenChange}
      groups={groups}
      placeholder="Search components and pages"
    />
  );
}
