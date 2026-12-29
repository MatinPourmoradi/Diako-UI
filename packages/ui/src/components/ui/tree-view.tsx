import { useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface TreeNode {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Count or short text at inline-end. */
  meta?: ReactNode;
  disabled?: boolean;
  children?: TreeNode[];
}

export interface TreeViewProps {
  /** At most four levels deep. */
  nodes: TreeNode[];
  "aria-label": string;
  selectedId?: string;
  onSelect?: (id: string) => void;
  /** Controlled open branches. Pair with onExpandedChange. */
  expandedIds?: string[];
  defaultExpandedIds?: string[];
  onExpandedChange?: (ids: string[]) => void;
  /** Checkboxes for multi-select. Checking a branch checks everything under it. */
  checkable?: boolean;
  /** Checked leaf ids, and the branches in which everything is checked. Pair with onCheckedChange. */
  checkedIds?: string[];
  onCheckedChange?: (ids: string[]) => void;
  className?: string;
}

interface Flat {
  node: TreeNode;
  level: number;
  parent?: string;
  setSize: number;
  position: number;
}

const isBranch = (node: TreeNode) => Boolean(node.children?.length);

/** The leaves a check on this node changes: a disabled row, and all that is under it, stays as it is. */
function openLeaves(node: TreeNode): string[] {
  return isBranch(node)
    ? (node.children ?? []).filter((child) => !child.disabled).flatMap(openLeaves)
    : [node.id];
}

/** Every node with its level and parent, depth first. */
function flatten(nodes: TreeNode[], level = 1, parent?: string): Flat[] {
  return nodes.flatMap((node, index) => [
    { node, level, parent, setSize: nodes.length, position: index + 1 },
    ...flatten(node.children ?? [], level + 1, node.id),
  ]);
}

const ChevronIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-(--icon-sm) rtl:-scale-x-100"
  >
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/**
 * A collapsible hierarchy (role="tree"): folders, org units, nested permissions. Arrow keys move, open and
 * close (Left/Right swap in RTL), Home/End jump, Enter selects, Space checks. Click the chevron to open a
 * branch, the row to select it.
 */
export function TreeView({
  nodes,
  "aria-label": ariaLabel,
  selectedId,
  onSelect,
  expandedIds,
  defaultExpandedIds = [],
  onExpandedChange,
  checkable = false,
  checkedIds = [],
  onCheckedChange,
  className,
}: TreeViewProps) {
  const [innerExpanded, setInnerExpanded] = useState(defaultExpandedIds);
  const expanded = new Set(expandedIds ?? innerExpanded);
  const all = useMemo(() => flatten(nodes), [nodes]);
  const byId = useMemo(() => new Map(all.map((item) => [item.node.id, item])), [all]);
  const visible = all.filter((item) => {
    for (let parent = item.parent; parent; parent = byId.get(parent)?.parent) {
      if (!expanded.has(parent)) return false;
    }
    return true;
  });
  const [focusId, setFocusId] = useState<string>();
  // The one tab stop must be a row that is on screen: a selected node can sit in a closed branch.
  const activeId =
    [focusId, selectedId].find((id) => visible.some((v) => v.node.id === id)) ?? visible[0]?.node.id;
  const rootRef = useRef<HTMLUListElement>(null);

  const setExpanded = (id: string, open: boolean) => {
    const next = open ? [...expanded, id] : [...expanded].filter((e) => e !== id);
    if (expandedIds === undefined) setInnerExpanded(next);
    onExpandedChange?.(next);
  };

  const checkedSet = new Set(checkedIds);
  /** Branches are checked when every leaf under them is; mixed when some are. */
  const checkState = (node: TreeNode, checked = checkedSet): boolean | "mixed" => {
    if (!node.children?.length) return checked.has(node.id);
    const states = node.children.map((child) => checkState(child, checked));
    if (states.every((s) => s === true)) return true;
    if (states.every((s) => s === false)) return false;
    return "mixed";
  };
  const toggleCheck = (node: TreeNode) => {
    const leaves = openLeaves(node);
    const on = leaves.some((id) => !checkedSet.has(id));
    const next = new Set(checkedSet);
    for (const id of leaves) {
      if (on) next.add(id);
      else next.delete(id);
    }
    // Branches follow their leaves: one that is no longer whole must not be reported as checked.
    for (const { node: branch } of all.filter((item) => isBranch(item.node))) {
      if (checkState(branch, next) === true) next.add(branch.id);
      else next.delete(branch.id);
    }
    onCheckedChange?.([...next]);
  };

  const focus = (id: string) => {
    setFocusId(id);
    rootRef.current?.querySelector<HTMLElement>(`[data-tree-id="${CSS.escape(id)}"]`)?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLLIElement>, item: Flat) => {
    if (event.target !== event.currentTarget) return;
    const { node } = item;
    const index = visible.findIndex((v) => v.node.id === node.id);
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const branch = Boolean(node.children?.length);
    const open = expanded.has(node.id);
    let key = event.key;
    if (rtl && key === "ArrowLeft") key = "ArrowRight";
    else if (rtl && key === "ArrowRight") key = "ArrowLeft";

    const go = (target?: Flat) => target && focus(target.node.id);
    switch (key) {
      case "ArrowDown":
        go(visible[index + 1]);
        break;
      case "ArrowUp":
        go(visible[index - 1]);
        break;
      case "Home":
        go(visible[0]);
        break;
      case "End":
        go(visible.at(-1));
        break;
      case "ArrowRight":
        if (branch && !open) setExpanded(node.id, true);
        else if (branch) go(visible[index + 1]);
        break;
      case "ArrowLeft":
        if (branch && open) setExpanded(node.id, false);
        else if (item.parent) focus(item.parent);
        break;
      case "Enter":
        if (!node.disabled) onSelect?.(node.id);
        if (!onSelect && branch) setExpanded(node.id, !open);
        break;
      case " ":
        if (node.disabled) break;
        if (checkable) toggleCheck(node);
        else onSelect?.(node.id);
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  const renderNodes = (list: TreeNode[]): ReactNode =>
    list.map((node) => {
      const item = byId.get(node.id);
      if (!item) return null;
      const branch = Boolean(node.children?.length);
      const open = expanded.has(node.id);
      const selected = selectedId === node.id;
      const state = checkable ? checkState(node) : undefined;
      return (
        <li
          key={node.id}
          role="treeitem"
          data-tree-id={node.id}
          tabIndex={activeId === node.id ? 0 : -1}
          aria-level={item.level}
          aria-setsize={item.setSize}
          aria-posinset={item.position}
          aria-expanded={branch ? open : undefined}
          aria-selected={onSelect ? selected : undefined}
          aria-checked={state}
          aria-disabled={node.disabled || undefined}
          onKeyDown={(event) => onKeyDown(event, item)}
          onFocus={(event) => event.target === event.currentTarget && setFocusId(node.id)}
          className="group/item outline-none"
        >
          <div
            onClick={() => {
              focus(node.id);
              if (node.disabled) return;
              if (onSelect) onSelect(node.id);
              else if (checkable) toggleCheck(node);
              else if (branch) setExpanded(node.id, !open);
            }}
            className={cn(
              "flex h-8 cursor-pointer items-center gap-2 rounded-item px-2 text-body-sm transition-colors duration-(--duration-fast)",
              "group-focus-visible/item:shadow-focus",
              selected
                ? "bg-sunken font-semibold text-primary"
                : "text-secondary hover:bg-hover hover:text-primary hover:[--text-muted:var(--text-secondary)]",
              node.disabled && "cursor-not-allowed opacity-(--opacity-disabled) hover:bg-transparent",
            )}
          >
            {branch ? (
              <span
                aria-hidden
                onClick={(event) => {
                  event.stopPropagation();
                  focus(node.id);
                  setExpanded(node.id, !open);
                }}
                className={cn(
                  "-m-1 grid size-6 shrink-0 place-items-center rounded-check text-muted transition-transform duration-(--duration-base) ease-standard hover:bg-hover",
                  open && "rotate-90 rtl:-rotate-90",
                )}
              >
                <ChevronIcon />
              </span>
            ) : (
              <span aria-hidden className="w-4 shrink-0" />
            )}
            {checkable && (
              <span
                aria-hidden
                className={cn(
                  "grid size-4 shrink-0 place-items-center rounded-check border transition-colors duration-(--duration-fast)",
                  state === false
                    ? "border-field-line bg-field text-transparent"
                    : "border-selected bg-selected text-on-selected",
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  strokeLinecap="round"
                  className="size-3"
                >
                  <path d={state === "mixed" ? "M6 12h12" : "M5 12.5l4.5 4.5L19 7.5"} />
                </svg>
              </span>
            )}
            {node.icon && (
              <span aria-hidden className="inline-flex shrink-0 text-muted [&_svg]:size-(--icon-sm)">
                {node.icon}
              </span>
            )}
            <span className="min-w-0 flex-1 truncate">{node.label}</span>
            {node.meta !== undefined && (
              <span className="shrink-0 text-caption font-normal text-muted">{node.meta}</span>
            )}
          </div>
          {branch && open && (
            <ul role="group" className="ms-[15px] grid list-none gap-0.5 border-s border-subtle ps-2 pt-0.5">
              {renderNodes(node.children ?? [])}
            </ul>
          )}
        </li>
      );
    });

  return (
    <ul
      ref={rootRef}
      role="tree"
      aria-label={ariaLabel}
      aria-multiselectable={checkable || undefined}
      className={cn("m-0 grid list-none gap-0.5 p-0", className)}
    >
      {renderNodes(nodes)}
    </ul>
  );
}
