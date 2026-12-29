import { Menu } from "@base-ui/react/menu";
import type { ReactElement, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { highlightedRow } from "./field-box.ts";
import { popupMotion } from "./select.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";

export type DropdownMenuItem =
  | {
      type?: "item";
      label: string;
      icon?: ReactNode;
      /** Shown at inline-end, e.g. "⌘E". */
      shortcut?: string;
      /** A muted second line under the label. */
      description?: string;
      /** Destructive: danger ink; put it last, after a separator. */
      danger?: boolean;
      disabled?: boolean;
      /** Makes it a checkable item (menuitemcheckbox); it stays open when toggled. */
      checked?: boolean;
      onSelect?: () => void;
    }
  | { type: "separator" }
  | { type: "label"; label: string };

export interface DropdownMenuProps {
  /** The element that opens the menu: a Button or IconButton. */
  trigger: ReactElement;
  /** Edge of the trigger the menu lines up with. Default "end" (row actions). */
  align?: "start" | "end";
  /** At most ~9 items; group them with labels. */
  items: DropdownMenuItem[];
}

const ITEM = cn(
  "group/item flex min-h-(--menu-item-height) cursor-default items-center gap-3 rounded-item px-3 text-body-sm outline-none select-none",
  highlightedRow,
  "data-disabled:pointer-events-none data-disabled:text-disabled",
  "[&_svg]:size-(--icon-sm) [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
);

const ICON =
  "inline-flex text-muted transition-[translate] duration-(--duration-fast) ease-expo " +
  "group-data-highlighted/item:translate-x-[calc(var(--travel-xs)*var(--hl-dir))] group-data-disabled/item:text-disabled";

function ItemBody({
  icon,
  label,
  description,
  shortcut,
  danger,
}: {
  icon?: ReactNode;
  label: string;
  description?: string;
  shortcut?: string;
  danger?: boolean;
}) {
  return (
    <>
      {icon && (
        <span aria-hidden className={cn(ICON, danger && "text-current")}>
          {icon}
        </span>
      )}
      {description ? (
        <span className="flex min-w-0 flex-1 flex-col py-1">
          <span className="truncate">{label}</span>
          <span className="truncate text-caption text-muted group-data-disabled/item:text-disabled">
            {description}
          </span>
        </span>
      ) : (
        <span className="min-w-0 flex-1 truncate">{label}</span>
      )}
      {shortcut && (
        <span aria-hidden className="ps-4 font-mono text-caption text-muted" dir="ltr">
          {shortcut}
        </span>
      )}
    </>
  );
}

function CheckMark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Splits the flat item list at labels so each label names its own group. */
function groups(items: DropdownMenuItem[]) {
  const result: { label?: string; items: DropdownMenuItem[] }[] = [{ items: [] }];
  for (const item of items) {
    if (item.type === "label") result.push({ label: item.label, items: [] });
    else result.at(-1)?.items.push(item);
  }
  return result.filter((group) => group.label || group.items.length);
}

function Entry({ item }: { item: DropdownMenuItem }) {
  if (item.type === "separator") return <Menu.Separator className="-mx-(--pad-menu) my-1.5 h-px bg-subtle" />;
  if (item.type === "label") return null;
  const { label, icon, description, shortcut, danger, disabled, checked, onSelect } = item;
  const tone = danger && "text-danger-ink data-highlighted:bg-danger-subtle";
  if (checked !== undefined) {
    return (
      <Menu.CheckboxItem
        checked={checked}
        onCheckedChange={() => onSelect?.()}
        disabled={disabled}
        className={cn(ITEM, "data-checked:font-semibold", tone)}
      >
        <span className="inline-flex size-(--icon-sm) shrink-0">
          <Menu.CheckboxItemIndicator className="inline-flex">
            <CheckMark />
          </Menu.CheckboxItemIndicator>
        </span>
        <ItemBody label={label} description={description} shortcut={shortcut} danger={danger} />
      </Menu.CheckboxItem>
    );
  }
  return (
    <Menu.Item onClick={() => onSelect?.()} disabled={disabled} className={cn(ITEM, tone)}>
      <ItemBody icon={icon} label={label} description={description} shortcut={shortcut} danger={danger} />
    </Menu.Item>
  );
}

/**
 * Row actions, the user menu, "more" overflow (Base UI Menu): arrow keys, type-ahead, Escape returns focus.
 * Not for choosing a form value: that is Select.
 */
export function DropdownMenu({ trigger, align = "end", items }: DropdownMenuProps) {
  const container = useOverlayContainer();
  return (
    <Menu.Root modal={!container}>
      <Menu.Trigger render={trigger} />
      <Menu.Portal container={container}>
        <Menu.Positioner align={align} sideOffset={4} className="z-(--z-dropdown) outline-none">
          <Menu.Popup
            className={cn(
              "grid max-h-(--available-height) min-w-52 overflow-y-auto rounded-popover border border-menu-line bg-menu p-(--pad-menu)",
              "text-primary shadow-popover outline-none",
              popupMotion,
            )}
          >
            {groups(items).map((group, index) =>
              group.label ? (
                <Menu.Group key={index}>
                  <Menu.GroupLabel className="px-3 pt-2 pb-1 text-overline text-muted">
                    {group.label}
                  </Menu.GroupLabel>
                  {group.items.map((item, i) => (
                    <Entry key={i} item={item} />
                  ))}
                </Menu.Group>
              ) : (
                group.items.map((item, i) => <Entry key={`${index}-${i}`} item={item} />)
              ),
            )}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
