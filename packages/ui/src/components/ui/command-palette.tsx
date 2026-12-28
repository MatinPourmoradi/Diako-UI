import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { matchesShortcut } from "../../lib/shortcut.ts";
import { fieldBox } from "./field-box.ts";
import { Kbd } from "./kbd.tsx";
import { backdropClass, surfaceClass } from "./overlay.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";
import { searchText } from "../../lib/format.ts";

const TEXT = {
  en: {
    recentLabel: "Recent",
    placeholder: "Search pages and actions…",
    paletteLabel: "Command palette",
    emptyText: (query: string) => `No results for “${query}”`,
    hints: { navigate: "Navigate", select: "Open", close: "Close" },
    triggerLabel: "Search…",
  },
  fa: {
    recentLabel: "اخیر",
    placeholder: "جستجوی صفحه‌ها و کارها…",
    paletteLabel: "پنل دستورها",
    emptyText: (query: string) => `نتیجه‌ای برای «${query}» پیدا نشد`,
    hints: { navigate: "حرکت", select: "باز کردن", close: "بستن" },
    triggerLabel: "جستجو…",
  },
};

export interface CommandItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Extra words that should find this item ("invoices" for Billing). */
  keywords?: string[];
  /** Shown at inline-end, e.g. ["Mod", "B"]. Display only: wire the shortcut yourself. */
  shortcut?: string[];
  /** Short text after the label ("Page", "Customer"). */
  hint?: string;
  onSelect: () => void;
}

export interface CommandGroup {
  label: string;
  items: CommandItem[];
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groups: CommandGroup[];
  /** Shown while the search is empty, as a "Recent" group above the rest. */
  recent?: CommandItem[];
  recentLabel?: string;
  /** Toggle the palette with ⌘K / Ctrl+K anywhere on the page. Default true. */
  hotkey?: boolean;
  placeholder?: string;
  /** Accessible name of the dialog. Default "Command palette". */
  label?: string;
  emptyText?: (query: string) => ReactNode;
  /** Footer hints. Pass null to hide the footer. */
  hints?: { navigate: string; select: string; close: string } | null;
}

export interface CommandPaletteTriggerProps {
  onClick: () => void;
  /** Placeholder-style text. Default "Search…". */
  label?: string;
  /** Show the ⌘K / Ctrl+K chip at inline-end. Default true. */
  showShortcut?: boolean;
  className?: string;
}

const SearchIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    className="size-(--icon-md) shrink-0"
  >
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4 4" />
  </svg>
);

/** Every word of the query must appear in the label, hint or keywords. */
function matches(item: CommandItem, query: string) {
  const words = searchText(query).split(/\s+/).filter(Boolean);
  const text = searchText([item.label, item.hint, ...(item.keywords ?? [])].join(" "));
  return words.every((word) => text.includes(word));
}

/**
 * A keyboard-first search dialog (⌘K) over pages, records and actions, built from Base UI Dialog and an
 * inline Autocomplete: the highlight follows arrows and pointer and is announced; Enter runs the item and
 * closes; Escape closes. Not a replacement for visible navigation.
 */
export function CommandPalette({
  open,
  onOpenChange,
  groups,
  recent,
  recentLabel,
  hotkey = true,
  placeholder,
  label,
  emptyText,
  hints,
}: CommandPaletteProps) {
  const texts = useText(TEXT);
  recentLabel ??= texts.recentLabel;
  placeholder ??= texts.placeholder;
  label ??= texts.paletteLabel;
  emptyText ??= texts.emptyText;
  if (hints === undefined) hints = texts.hints;
  const container = useOverlayContainer();
  const [query, setQuery] = useState("");
  // Every opening starts with an empty search, however the last one ended (Escape, the hotkey or a choice).
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setQuery("");
  }
  const highlighted = useRef<CommandItem | undefined>(undefined);
  // Enter can reach both our key handler and Base UI's item press: run each opening's choice once.
  const ran = useRef(false);
  const toggle = useRef(onOpenChange);
  const isOpen = useRef(open);
  useEffect(() => {
    toggle.current = onOpenChange;
    isOpen.current = open;
    if (open) ran.current = false;
  });

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (event: KeyboardEvent) => {
      if (!matchesShortcut(event, ["Mod", "K"])) return;
      event.preventDefault();
      toggle.current(!isOpen.current);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotkey]);

  const shown = useMemo(() => {
    const q = query.trim();
    if (!q) return [...(recent?.length ? [{ label: recentLabel, items: recent }] : []), ...groups];
    return groups
      .map((group) => ({ ...group, items: group.items.filter((item) => matches(item, q)) }))
      .filter((group) => group.items.length > 0);
  }, [query, groups, recent, recentLabel]);

  const run = (item: CommandItem | undefined) => {
    if (!item || ran.current) return;
    ran.current = true;
    onOpenChange(false);
    item.onSelect();
  };

  return (
    <Dialog.Root modal={!container} open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Dialog.Portal container={container}>
        <Dialog.Backdrop className={backdropClass} />
        <Dialog.Viewport className="fixed inset-0 z-(--z-modal) flex justify-center px-4 pt-[12vh] pb-4">
          <Dialog.Popup
            aria-label={label}
            className={cn(
              surfaceClass,
              "h-fit max-h-full w-full max-w-(--palette-width) overflow-hidden border border-menu-line bg-menu",
              "origin-top transition-[opacity,scale] duration-(--duration-slow) ease-enter",
              "data-starting-style:scale-96 data-starting-style:opacity-0",
              "data-ending-style:scale-96 data-ending-style:opacity-0 data-ending-style:duration-(--duration-base) data-ending-style:ease-exit",
            )}
          >
            <Autocomplete.Root
              inline
              open
              items={shown}
              filter={null}
              autoHighlight="always"
              keepHighlight
              value={query}
              onValueChange={(next, details) => {
                // Choosing an item fills the input in Base UI; the palette runs the item instead.
                if (details.reason !== "item-press") setQuery(next);
              }}
              onItemHighlighted={(item) => {
                highlighted.current = item as CommandItem | undefined;
              }}
              itemToStringValue={(item) => (item as CommandItem).label}
            >
              <div className="flex h-14 shrink-0 items-center gap-3 border-b border-subtle px-5 text-muted">
                <SearchIcon />
                <Autocomplete.Input
                  placeholder={placeholder}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && highlighted.current) {
                      event.preventDefault();
                      run(highlighted.current);
                    }
                  }}
                  className="h-full min-w-0 flex-1 border-0 bg-transparent text-[16px] text-primary outline-none placeholder:text-field-placeholder"
                />
                <Kbd keys="Esc" aria-hidden />
              </div>
              <Autocomplete.Empty className="px-5 py-8 text-center text-body-sm text-muted empty:hidden">
                {query.trim() && emptyText(query.trim())}
              </Autocomplete.Empty>
              <Autocomplete.List className="grid max-h-90 overflow-y-auto p-(--pad-menu) empty:hidden">
                {(group: CommandGroup) => (
                  <Autocomplete.Group key={group.label} items={group.items} className="grid not-first:mt-2">
                    <Autocomplete.GroupLabel className="px-3 pt-2 pb-1 text-caption font-medium text-muted">
                      {group.label}
                    </Autocomplete.GroupLabel>
                    <Autocomplete.Collection>
                      {(item: CommandItem) => (
                        <Autocomplete.Item
                          key={`${group.label}:${item.id}`}
                          value={item}
                          onClick={() => run(item)}
                          className={cn(
                            "flex min-h-(--menu-item-height) cursor-pointer items-center gap-3 rounded-item px-3 text-body-sm text-primary outline-none select-none",
                            "data-highlighted:bg-menu-item-hover",
                          )}
                        >
                          {item.icon && (
                            <span
                              aria-hidden
                              className="inline-flex shrink-0 text-muted [&_svg]:size-(--icon-md)"
                            >
                              {item.icon}
                            </span>
                          )}
                          <span className="min-w-0 flex-1 truncate">
                            {item.label}
                            {item.hint && <span className="ms-2 text-caption text-muted">{item.hint}</span>}
                          </span>
                          {item.shortcut && <Kbd keys={item.shortcut} aria-hidden />}
                        </Autocomplete.Item>
                      )}
                    </Autocomplete.Collection>
                  </Autocomplete.Group>
                )}
              </Autocomplete.List>
            </Autocomplete.Root>
            {hints && (
              <div
                aria-hidden
                className="flex shrink-0 flex-wrap items-center gap-4 border-t border-subtle px-5 py-3 text-caption text-muted max-sm:hidden"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Kbd keys="↑" />
                  <Kbd keys="↓" />
                  {hints.navigate}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Kbd keys="Enter" />
                  {hints.select}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Kbd keys="Esc" />
                  {hints.close}
                </span>
              </div>
            )}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/**
 * The button that opens a CommandPalette, drawn as a soft search field: icon, muted text, and the ⌘K chip at
 * inline-end. Put it in the Topbar. Below 640px pass className="w-auto" and a short label, or use an
 * IconButton.
 */
export function CommandPaletteTrigger({
  onClick,
  label,
  showShortcut = true,
  className,
}: CommandPaletteTriggerProps) {
  const texts = useText(TEXT);
  label ??= texts.triggerLabel;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      className={cn(
        fieldBox({ variant: "soft", size: "md" }),
        "w-60 max-w-full cursor-pointer text-start text-field-placeholder outline-none hover:text-secondary focus-visible:shadow-focus",
        className,
      )}
    >
      <SearchIcon />
      <span className="min-w-0 flex-1 truncate text-body-sm">{label}</span>
      {showShortcut && <Kbd keys={["Mod", "K"]} />}
    </button>
  );
}
