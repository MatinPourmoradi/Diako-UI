/**
 * Diako UI — React 19 component contracts (documentation and the shape of the shipped .d.ts).
 * Conventions:
 * - `ref` is an ordinary prop (React 19): components are plain functions that accept `ref`, `className`,
 *   and spread the remaining native props on their root element.
 * - Polymorphism uses Base UI's `render` prop (`RenderProp` below), never a child-cloning Slot prop.
 * - Variants are string-literal unions (`variant`, `size`, `tone`). No enums, no namespaces, no other
 *   TypeScript-only runtime constructs, so the generated JavaScript build has the same API.
 * - Styling comes from tokens only (see DESIGN.md and tokens.json).
 */
import * as React from "react";

/** Base UI's render prop: replace the rendered element, keeping Diako's props, state and styles.
 *  `<Button render={<a href="/reports" />}>Reports</Button>` or `render={(props) => <RouterLink {...props} to="/" />}`. */
export type RenderProp<State = Record<string, unknown>> =
  | React.ReactElement
  | ((props: React.HTMLAttributes<HTMLElement> & { ref?: React.Ref<HTMLElement> }, state: State) => React.ReactElement);

type Size = "sm" | "md" | "lg";
type Tone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";
type Dir = "ltr" | "rtl";

/* ── Layout ── */
export interface AppShellProps { /** Sidebar element (use <Sidebar>). */ sidebar: React.ReactNode; /** Topbar element. */ topbar?: React.ReactNode;
  /** "start" follows the document direction (left in LTR, right in RTL). "end" forces the opposite side. */ sidebarSide?: "start" | "end";
  /** "inset" floats the content on a rounded panel over bg-canvas. */ variant?: "flush" | "inset"; children: React.ReactNode; }
export interface SidebarProps { /** Brand slot (logo + name). */ brand?: React.ReactNode; /** Icon-only rail when true. */ collapsed?: boolean; onCollapsedChange?: (collapsed: boolean) => void;
  /** Footer slot (user card). */ footer?: React.ReactNode; "aria-label": string; children: React.ReactNode; }
export interface SidebarSectionProps { /** Overline label; hidden when collapsed. */ label?: string; children: React.ReactNode; }
export interface NavItemProps { href?: string; icon?: React.ReactNode; label: string; /** Marks the current page (aria-current). */ active?: boolean; /** Count or status at inline-end. */ badge?: React.ReactNode;
  disabled?: boolean; /** Nested items; renders a collapsible group. */ children?: React.ReactNode; defaultOpen?: boolean; }
export interface TopbarProps { /** inline-start slot: sidebar toggle, search or breadcrumb. */ start?: React.ReactNode; /** inline-end slot: context switcher, icon buttons, avatar. */ end?: React.ReactNode; sticky?: boolean; /** While sticky, content under the bar fades into the page colour. Default true. */ scrim?: boolean; }
export interface ContextSwitcherProps { icon?: React.ReactNode; value: string; options: { value: string; label: string }[]; onChange: (value: string) => void; }
export interface PageHeaderProps { title: string; description?: React.ReactNode; breadcrumb?: React.ReactNode; /** Buttons at inline-end; at most one primary. */ actions?: React.ReactNode; /** Drop the bottom hairline (when Tabs follow). */ plain?: boolean; }

/* ── Actions ── */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: "primary" | "brand" | "secondary" | "soft" | "ghost" | "danger" | "link"; size?: Size;
  leadingIcon?: React.ReactNode; trailingIcon?: React.ReactNode; /** Shows a spinner, keeps width, sets aria-busy. */ loading?: boolean; /** Fill the row. */ block?: boolean;
  /** Render as another element or component, e.g. a router link. */ render?: RenderProp<{ disabled: boolean; loading: boolean }>; /** Opt-in GSAP magnetic hover; off under reduced motion. */ magnetic?: boolean; }
export interface IconButtonProps extends Omit<ButtonProps, "leadingIcon" | "trailingIcon" | "block" | "children"> { icon: React.ReactNode; /** Required accessible name; also the tooltip text. */ "aria-label": string; /** Unread dot. */ dot?: boolean; }
export interface SegmentedControlProps<T extends string = string> { options: { value: T; label: React.ReactNode }[]; value: T; onChange: (value: T) => void; /** Drop the sunken track. */ plain?: boolean; "aria-label": string; }

/* ── Navigation ── */
export interface TabsProps { variant?: "underline" | "pill"; value: string; onValueChange: (value: string) => void; children: React.ReactNode; }
export interface TabProps { value: string; badge?: React.ReactNode; disabled?: boolean; children: React.ReactNode; }
export interface BreadcrumbProps { items: { label: string; href?: string }[]; /** Collapse the middle beyond this many items. */ maxItems?: number; }
export interface PaginationProps { page: number; pageCount: number; onPageChange: (page: number) => void; siblingCount?: number; variant?: "full" | "compact"; }

/* ── Forms ── */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> { variant?: "outline" | "soft"; size?: Size; leadingIcon?: React.ReactNode; trailingIcon?: React.ReactNode;
  /** Unit or helper text inside the field at inline-end. */ affix?: React.ReactNode; /** Keyboard hint chip, e.g. "⌘K". */ kbd?: string; invalid?: boolean; }
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { invalid?: boolean; autoGrow?: boolean; }
export interface SelectProps<T extends string = string> { options: { value: T; label: string; disabled?: boolean }[]; value?: T; onValueChange?: (value: T) => void; placeholder?: string; variant?: "outline" | "soft"; size?: Size; invalid?: boolean; disabled?: boolean; }
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> { label?: React.ReactNode; description?: React.ReactNode; indeterminate?: boolean; invalid?: boolean; }
export interface RadioGroupProps { name: string; value?: string; onValueChange?: (value: string) => void; orientation?: "vertical" | "horizontal"; legend: string; children: React.ReactNode; }
export interface RadioProps { value: string; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean; }
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> { label?: React.ReactNode; }
export interface FormFieldProps { label: string; required?: boolean; hint?: React.ReactNode; /** Replaces the hint and marks the control invalid. */ error?: React.ReactNode; layout?: "stack" | "row"; /** The control; receives id and aria-describedby. */ children: React.ReactElement; }

/* ── Data display ── */
export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> { variant?: "outline" | "flat" | "sunken" | "elevated"; padding?: "compact" | "default"; interactive?: boolean; title?: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode; footer?: React.ReactNode; }
export interface StatCardProps { label: string; /** Already formatted for the locale. */ value: string; delta?: { value: string; direction: "up" | "down" | "flat"; "aria-label": string }; meta?: React.ReactNode; size?: "default" | "hero"; loading?: boolean; }
export interface BadgeProps { tone?: Tone | "accent" | "inverse"; variant?: "solid" | "soft"; size?: "sm" | "md"; dot?: boolean; icon?: React.ReactNode; children: React.ReactNode; }
export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { selected?: boolean; icon?: React.ReactNode; onRemove?: () => void; }
export interface AvatarProps { name: string; src?: string; size?: "xs" | "sm" | "md" | "lg"; tone?: "brand" | "neutral" | "inverse"; status?: "online" | "away" | "offline"; }
export interface AvatarGroupProps { max?: number; size?: AvatarProps["size"]; children: React.ReactNode; }
export interface DataTableColumn<Row> { id: string; header: string; cell: (row: Row) => React.ReactNode; align?: "start" | "end"; sortable?: boolean; /** Keep LTR + mono (ids, hostnames). */ code?: boolean; width?: string; }
export interface DataTableProps<Row> { columns: DataTableColumn<Row>[]; rows: Row[]; getRowId: (row: Row) => string; density?: "compact" | "default" | "relaxed"; stickyHeader?: boolean;
  sort?: { id: string; direction: "asc" | "desc" }; onSortChange?: (sort: { id: string; direction: "asc" | "desc" }) => void; selectedIds?: string[]; onSelectedIdsChange?: (ids: string[]) => void;
  loading?: boolean; /** Rendered in place of rows when rows is empty. */ empty?: React.ReactNode; rowActions?: (row: Row) => React.ReactNode; }
export interface TableToolbarProps { /** Big number with a label. */ count?: { value: React.ReactNode; label: React.ReactNode }; search?: React.ReactNode; /** Filters, export, page size at inline-end. */ actions?: React.ReactNode; className?: string; }
export interface TableProps { /** compact 44 · default 56 · relaxed 64. */ density?: "compact" | "default" | "relaxed"; /** Scroll inside with the header pinned. */ maxHeight?: string; /** Rows become cards below 640px. */ stackOnMobile?: boolean; "aria-label"?: string; caption?: React.ReactNode; children: React.ReactNode; className?: string; }
export interface TableRowProps { selected?: boolean; children: React.ReactNode; className?: string; }
export interface TableHeaderCellProps { align?: "start" | "end"; sort?: "asc" | "desc" | "none"; onSort?: () => void; width?: string; children?: React.ReactNode; className?: string; }
export interface TableCellProps { align?: "start" | "end"; muted?: boolean; /** Label in the mobile card view. */ label?: string; /** Card title on mobile. */ primary?: boolean; colSpan?: number; children?: React.ReactNode; className?: string; }
export interface DataTableColumn<T> { id: string; header: React.ReactNode; cell: (row: T) => React.ReactNode; /** Makes the column sortable. */ sortValue?: (row: T) => string | number | Date | null | undefined; align?: "start" | "end"; muted?: boolean; width?: string; mobileLabel?: string; primary?: boolean; }
export interface DataTableProps<T> { columns: DataTableColumn<T>[]; rows: T[]; getRowId: (row: T) => string; "aria-label": string; sort?: { column: string; direction: "asc" | "desc" } | null; defaultSort?: { column: string; direction: "asc" | "desc" } | null; onSortChange?: (sort: { column: string; direction: "asc" | "desc" } | null) => void; /** Rows come sorted from the server. */ manualSort?: boolean; selectable?: boolean; selected?: string[]; onSelectedChange?: (ids: string[]) => void; rowLabel?: (row: T) => string; selectAllLabel?: string; loading?: boolean; loadingRows?: number; empty?: React.ReactNode; density?: "compact" | "default" | "relaxed"; maxHeight?: string; stackOnMobile?: boolean; /** Rows per page; adds Pagination below. */ pageSize?: number; page?: number; onPageChange?: (page: number) => void; /** Server-side paging: total count; rows = current page. */ totalRows?: number; rangeLabel?: (from: string, to: string, total: string) => string; className?: string; }
export interface ProgressProps { /** 0–100 */ value: number; tone?: "brand" | "ink" | "success" | "danger"; size?: "md" | "lg"; label?: string; showValue?: boolean; }
export interface ChartCardProps { stats?: StatCardProps[]; headline?: { value: string; caption: string }; series: { id: string; label: string; icon?: React.ReactNode; data: { x: string | number | Date; y: number }[] }[];
  /** The one series drawn in chart-1; others are muted. */ focusedSeriesId: string; /** Pass to control focus; without it the legend switches focus itself. */ onFocusedSeriesChange?: (id: string) => void; variant?: "line-bars" | "line" | "bars"; range?: string; ranges?: string[]; onRangeChange?: (range: string) => void; rangesLabel?: string;
  markers?: { x: string | number | Date; icon: React.ReactNode; tone?: "ink" | "brand"; label?: string }[]; /** Range scrubber under the plot. Default true. */ scrubber?: boolean; /** [first, last] point indexes, or null for the whole period. */ onSelectionChange?: (selection: [number, number] | null) => void; scrubberLabel?: string; legendLabel?: string; loading?: boolean; emptyTitle?: string; emptyDescription?: React.ReactNode; formatValue?: (v: number) => string; formatX?: (x: string | number | Date) => string; height?: number; "aria-label": string; tableLabel?: string; chartLabel?: string; }
export interface EmptyStateProps { icon?: React.ReactNode; title: string; description?: React.ReactNode; actions?: React.ReactNode; }
export interface SkeletonProps { shape?: "line" | "title" | "circle" | "block"; width?: string | number; height?: string | number; }

/* ── Feedback ── */
export interface AlertProps { tone?: Tone; title: string; children?: React.ReactNode; actions?: React.ReactNode; onDismiss?: () => void; }
export interface ToastProps { title: string; description?: string; status?: "success" | "danger"; action?: { label: string; onClick: () => void }; /** ms; default 5000 */ duration?: number; }
/** Toasts are created imperatively; <ToastRegion /> (Base UI Toast.Provider + Toast.Viewport) renders them once near the root. */
export interface ToastApi {
  /** Shows a toast and returns its id. Max 3 visible; older ones leave first. */
  show(toast: ToastProps): string;
  /** Updates a visible toast, e.g. "Exporting…" → "Export ready". */
  update(id: string, toast: Partial<ToastProps>): void;
  close(id: string): void;
  /** Shows a loading toast that turns into success or danger when the promise settles. */
  promise<T>(promise: Promise<T>, messages: { loading: string; success: string | ((value: T) => string); error: string | ((error: unknown) => string) }): Promise<T>;
}
export declare function useToast(): ToastApi;
export interface ToastRegionProps { /** Default "end" (bottom inline-end). */ position?: "end" | "start" | "center"; limit?: number; }
export interface TooltipProps { content: React.ReactNode; shortcut?: string; side?: "top" | "bottom" | "start" | "end"; children: React.ReactElement; }

/* ── Overlay ── */
export interface ModalProps { open: boolean; onOpenChange: (open: boolean) => void; title: string; description?: React.ReactNode; size?: Size; footer?: React.ReactNode; children?: React.ReactNode; }
export interface DrawerProps { open: boolean; onOpenChange: (open: boolean) => void; title: string; /** "end" (default) or "start" (mobile sidebar). Logical, so it mirrors in RTL. */ side?: "start" | "end"; footer?: React.ReactNode; children?: React.ReactNode; }
export interface DropdownMenuProps { trigger: React.ReactElement; align?: "start" | "end"; items: ({ type?: "item"; label: string; icon?: React.ReactNode; shortcut?: string; danger?: boolean; disabled?: boolean; checked?: boolean; onSelect?: () => void } | { type: "separator" } | { type: "label"; label: string })[]; }

/* ── Providers ── */
export interface DiakoProviderProps { /** Sets data-theme on <html>; "system" follows prefers-color-scheme and updates live. */ theme?: "light" | "dark" | "system"; /** Sets dir on <html> and Base UI's DirectionProvider. Defaults from locale (fa → rtl). */ dir?: Dir; /** Sets lang on <html>; switches the font stack, digits and calendar. */ locale?: "en" | "fa"; /** Sets data-panel on <html>, selecting a panel theme (themes/<panel>.css). */ panel?: string; children: React.ReactNode; }

/* ═════════ v2 ═════════ */
type Item<T extends string = string> = { value: T; label: string; icon?: React.ReactNode; disabled?: boolean };

/* ── Layout / navigation / actions ── */
export interface TopNavProps { brand?: React.ReactNode; items: { href: string; label: string; active?: boolean }[]; end?: React.ReactNode; align?: "center" | "start"; }
export interface SideTabsProps { items: (Item & { href?: string; /** Router link element. */ render?: React.ReactElement })[]; value: string; /** In-page sections without URLs: items become buttons. */ onValueChange?: (value: string) => void; "aria-label": string; /** Default true, from 768px. */ sticky?: boolean; className?: string; }
export interface GridProps extends React.HTMLAttributes<HTMLDivElement> { /** auto = equal cards that wrap (min 240px). */ columns?: 12 | "auto"; }
export interface GridItemProps extends React.HTMLAttributes<HTMLDivElement> { span?: 3 | 4 | 6 | 8 | 9 | 12; /** Columns below bp-md; 6 = two side by side (KPI rows 2 × 2). Default 12. */ mobileSpan?: 6 | 12; }
export interface DividerProps { orientation?: "horizontal" | "vertical"; label?: React.ReactNode; }
export interface SectionHeaderProps { title: string; description?: React.ReactNode; actions?: React.ReactNode; }
export interface FilterBarProps { filters: { id: string; field: string; value: string }[]; onRemove: (id: string) => void; /** Fields offered by the dashed chip menu. */ fields?: { id: string; label: string }[]; /** fieldId from fields, or none: open your own picker. */ onAdd?: (fieldId?: string) => void; /** Shown at two or more filters. */ onClear?: () => void; /** Sort and view controls. */ end?: React.ReactNode; label?: string; addLabel?: string; clearLabel?: string; className?: string; }
export interface AuthCardProps { brand?: React.ReactNode; title: string; description?: React.ReactNode; footer?: React.ReactNode; /** The form and alternate-provider buttons. */ children: React.ReactNode; }
export interface StepperProps { steps: { id: string; title: string; description?: React.ReactNode; /** Default: from current. */ status?: "upcoming" | "current" | "done" | "error" }[]; /** Current step id; sets statuses not given. */ current?: string; orientation?: "horizontal" | "vertical"; /** Done steps become buttons back. */ onStepClick?: (id: string) => void; "aria-label"?: string; className?: string; }
export interface CommandPaletteProps { open: boolean; onOpenChange: (open: boolean) => void; groups: { label: string; items: { id: string; label: string; icon?: React.ReactNode; /** Extra search words. */ keywords?: string[]; shortcut?: string[]; hint?: string; onSelect: () => void }[] }[]; /** "Recent" group while the search is empty. */ recent?: { id: string; label: string; icon?: React.ReactNode; keywords?: string[]; shortcut?: string[]; hint?: string; onSelect: () => void }[]; recentLabel?: string; /** ⌘K / Ctrl+K toggles it. Default true. */ hotkey?: boolean; placeholder?: string; label?: string; emptyText?: (query: string) => React.ReactNode; /** null hides the footer. */ hints?: { navigate: string; select: string; close: string } | null; }
export interface CommandPaletteTriggerProps { onClick: () => void; /** Default "Search…". */ label?: string; /** ⌘K chip. Default true. */ showShortcut?: boolean; className?: string; }
export interface TreeNode { id: string; label: string; icon?: React.ReactNode; meta?: React.ReactNode; disabled?: boolean; children?: TreeNode[] }
export interface TreeViewProps { nodes: TreeNode[]; "aria-label": string; selectedId?: string; onSelect?: (id: string) => void; expandedIds?: string[]; defaultExpandedIds?: string[]; onExpandedChange?: (ids: string[]) => void; /** Checkboxes; a branch checks everything under it. */ checkable?: boolean; checkedIds?: string[]; onCheckedChange?: (ids: string[]) => void; className?: string; }
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> { variant?: "standalone" | "inline" | "quiet"; external?: boolean; trailingIcon?: React.ReactNode; /** Render through a router link. */ render?: RenderProp; }
export interface BottomNavProps { items: { href: string; label: string; icon: React.ReactNode; active?: boolean; dot?: boolean }[]; }
export interface ButtonGroupProps { variant?: "joined" | "split"; "aria-label": string; children: React.ReactNode; }
export interface CopyButtonProps { value: string; /** Show the value in a field beside the button. */ showValue?: boolean; /** Wrap a long shown value instead of truncating. */ wrap?: boolean; label?: string; copiedLabel?: string; /** Bare button only. */ variant?: "primary" | "secondary" | "soft" | "ghost"; size?: "sm" | "md" | "lg"; onCopy?: (value: string) => void; className?: string; }

/* ── Forms ── */
export interface NumberInputProps { /** Controlled value; null while the field is empty. */ value?: number | null; defaultValue?: number; onValueChange?: (value: number | null) => void; min?: number; max?: number; step?: number; /** Shown inside the field at inline-end ("GB", "days"). */ unit?: React.ReactNode; /** Number formatting (e.g. { style: "percent" }); digits follow the locale. */ format?: Intl.NumberFormatOptions; size?: "sm" | "md" | "lg"; invalid?: boolean; disabled?: boolean; readOnly?: boolean; required?: boolean; name?: string; id?: string; /** Needed when there is no FormField label. */ "aria-label"?: string; decrementLabel?: string; incrementLabel?: string; className?: string; }
export interface PasswordInputProps extends Omit<InputProps, "type"> { /** 0 hides the meter; 1 weak … 4 strong. */ strength?: 0 | 1 | 2 | 3 | 4; strengthLabel?: string; }
export interface OTPInputProps { length?: 4 | 6; value: string; onValueChange: (value: string) => void; onComplete?: (value: string) => void; invalid?: boolean; separator?: boolean; /** "numeric" (default) or "alphanumeric". */ validation?: "numeric" | "alphanumeric"; disabled?: boolean; name?: string; /** Group name. Default "Verification code". */ "aria-label"?: string; /** Name of each cell. Default "Digit n". */ cellLabel?: (position: number) => string; className?: string; }
export interface SliderProps { value: number | [number, number]; onValueChange: (value: number | [number, number]) => void; min?: number; max?: number; step?: number; tone?: "brand" | "ink"; formatValue?: (v: number) => string; disabled?: boolean; "aria-label": string; /** Fires once on release or after a key step: save here. */ onValueCommitted?: (value: number | [number, number]) => void; /** Visible label; the value shows at inline-end of the same row. */ label?: React.ReactNode; /** Shows min and max under the track. */ showScale?: boolean; /** Names of the two range thumbs. */ thumbLabels?: [string, string]; name?: string; className?: string; }
export interface DatePickerProps { /** ISO date; "" or undefined while empty. */ value?: string; /** ISO date, or "" when cleared. */ onValueChange: (value: string) => void; /** "persian" renders Jalali, Saturday-first. Defaults from locale. */ calendar?: "gregory" | "persian"; min?: string; max?: string; disabledDates?: (iso: string) => boolean; /** Today / Cancel / Apply; a day click then only marks the draft. */ showFooter?: boolean; /** Default: the typed format, "yyyy/mm/dd". */ placeholder?: string; size?: "sm" | "md" | "lg"; invalid?: boolean; disabled?: boolean; required?: boolean; name?: string; id?: string; "aria-label"?: string; openLabel?: string; todayLabel?: string; applyLabel?: string; cancelLabel?: string; className?: string; }
export interface DateRangePickerProps extends Omit<DatePickerProps, "value" | "onValueChange" | "openLabel" | "todayLabel"> { value?: { from: string; to: string }; /** Only complete ranges; an earlier end is swapped. */ onValueChange: (value: { from: string; to: string }) => void; presets?: { id: string; label: string; range: () => { from: string; to: string } }[]; /** Two months on screens ≥ 640px (default), one on phones. */ months?: 1 | 2; startLabel?: string; endLabel?: string; presetsLabel?: string; }
export interface ComboboxProps<T extends string = string> { options: (Item<T> & { description?: string })[]; /** null while nothing is chosen. */ value?: T | null; onValueChange: (value: T | null) => void; /** Async: called as the user types; options are shown as given. */ onSearch?: (query: string) => void; loading?: boolean; emptyText?: string; /** Offers "Create ‘x’" when nothing matches exactly. */ creatable?: boolean; onCreate?: (query: string) => void; createLabel?: (query: string) => string; placeholder?: string; size?: "sm" | "md" | "lg"; invalid?: boolean; disabled?: boolean; required?: boolean; name?: string; "aria-label"?: string; clearLabel?: string; className?: string; }
export interface TagInputProps { value: string[]; onValueChange: (value: string[]) => void; /** Restricts tags to these options (opens a Combobox list). */ options?: Item[]; placeholder?: string; /** A failing tag stays, shown as invalid (danger). */ validate?: (tag: string) => boolean; max?: number; invalid?: boolean; disabled?: boolean; name?: string; "aria-label"?: string; /** Announced count. Default "n selected". */ countLabel?: (count: number) => string; removeLabel?: (tag: string) => string; emptyText?: string; className?: string; }
export interface FileUploadProps { accept?: string; maxSizeMb?: number; multiple?: boolean; /** Accepted files (type and size checked). */ onFiles: (files: File[]) => void; /** Files that failed accept or maxSizeMb, with the reason. */ onReject?: (rejections: { file: File; reason: "type" | "size" }[]) => void; /** Main line. Default "Drop files here or browse". */ label?: React.ReactNode; /** Accepted types and size limit; always state them. */ hint?: string; variant?: "dropzone" | "button"; disabled?: boolean; name?: string; className?: string; }
export interface FileItemProps { name: string; meta?: string; /** Bytes, shown locale-formatted when meta is not given. */ size?: number; state?: "uploading" | "done" | "error"; /** 0–100; null for unknown. */ progress?: number | null; error?: string; onRemove?: () => void; onRetry?: () => void; /** The File: a thumbnail by kind (image, video frame, tinted icon) and a Preview button that opens FilePreview. */ file?: File; /** Remote image or video URL for the thumbnail. */ src?: string; /** Replaces the automatic thumbnail. */ icon?: React.ReactNode; previewLabel?: string; removeLabel?: string; retryLabel?: string; className?: string; }
export interface FilePreviewProps { file: File; zipCountLabel?: (files: number, folders: number) => string; unsupportedLabel?: string; className?: string; }
export interface FileThumbProps { name: string; type?: string; src?: string; size?: "md" | "lg"; className?: string; }
export interface RatingProps { value: number; onValueChange?: (value: number) => void; readOnly?: boolean; tone?: "amber" | "ink"; label?: React.ReactNode; /** Group (input) or image (read-only) name. */ "aria-label"?: string; /** Name of each star. Default "n stars". */ starLabel?: (count: number) => string; disabled?: boolean; className?: string; }
export interface ChoiceCardProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "title" | "type"> { type?: "radio" | "checkbox"; title: string; description?: React.ReactNode; end?: React.ReactNode; }
export interface ChoiceCardGroupProps { /** The fieldset legend. */ legend: React.ReactNode; hideLegend?: boolean; layout?: "stack" | "grid"; columns?: 2 | 3; children: React.ReactNode; className?: string; }
export interface InputGroupProps { /** Up to three parts in order: InputGroupAddon, Input / NumberInput / Select / Combobox, Button. */ children: React.ReactNode; className?: string; }
export interface InputGroupAddonProps { /** Fixed text or an icon; joins the field's aria-describedby. */ children: React.ReactNode; className?: string; }
export interface FormSectionProps { title: string; description?: React.ReactNode; children: React.ReactNode; className?: string; }
export interface InlineEditProps { value: string; /** Trimmed new value; return a promise for the saving state, reject to show its message. */ onSave: (value: string) => void | Promise<void>; /** Name of the value ("Name"). */ "aria-label": string; validate?: (value: string) => string | undefined; type?: "text" | "number"; /** Read state when value is empty. */ placeholder?: React.ReactNode; editLabel?: string; saveLabel?: string; cancelLabel?: string; disabled?: boolean; className?: string; }
export interface SwatchPickerProps { /** Colour token names, e.g. "chart-1". */ options: { token: string; label: string; light?: boolean }[]; value: string; onValueChange: (token: string) => void; "aria-label": string; name?: string; disabled?: boolean; className?: string; }

/* ── Data display ── */
export interface ListProps { variant?: "plain" | "card"; interactive?: boolean; "aria-label"?: string; children: React.ReactNode; className?: string; }
export interface ListItemProps { leading?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; end?: React.ReactNode; /** Whole row is one link (chevron at the end). */ href?: string; /** Whole row is one button. */ onClick?: () => void; selected?: boolean; className?: string; }
export interface DescriptionListProps { items: { label: string; value: React.ReactNode; /** Machine value kept LTR. */ ltr?: boolean }[]; layout?: "columns" | "stack"; className?: string; }
export interface TimelineProps { variant?: "icons" | "compact"; /** Shorthand for TimelineItem children. */ items?: { id: string; icon?: React.ReactNode; tone?: "neutral" | "brand" | "success" | "danger" | "ink"; content: React.ReactNode; time: string; dateTime?: string; quote?: React.ReactNode }[]; "aria-label"?: string; children?: React.ReactNode; className?: string; }
export interface TimelineGroupProps { /** Day label. */ label: React.ReactNode; children: React.ReactNode; }
export interface AccordionProps { type?: "single" | "multiple"; variant?: "line" | "card"; /** Shorthand for AccordionItem children. */ items?: { id: string; title: React.ReactNode; content: React.ReactNode; disabled?: boolean }[]; defaultOpen?: string[]; value?: string[]; onValueChange?: (value: string[]) => void; /** Heading level around each trigger. Default 3. */ headingLevel?: 2 | 3 | 4 | 5 | 6; children?: React.ReactNode; className?: string; }
export interface KbdProps { /** One key, or several for a chord. */ keys: string | string[]; "aria-label"?: string; }
export interface CodeBlockProps { code: string; /** "text" turns highlighting off. */ language?: string; title?: string; copyable?: boolean; wrap?: boolean; /** Visible lines before scrolling. Default 20. */ maxLines?: number; "aria-label"?: string; copyLabel?: string; copiedLabel?: string; className?: string; }
export interface UserCellProps { name: string; meta?: React.ReactNode; /** Keep meta LTR (emails). */ metaLtr?: boolean; src?: string; size?: "sm" | "md"; status?: AvatarProps["status"]; className?: string; }
export interface CommentProps { author: { name: string; src?: string }; time: string; dateTime?: string; children: React.ReactNode; actions?: React.ReactNode; /** Reply Comments, one level only. */ replies?: React.ReactNode; className?: string; }
export interface CommentComposerProps { /** Trimmed text; a promise shows sending, a rejection shows its message. */ onSubmit: (text: string) => void | Promise<void>; placeholder?: string; label?: string; /** Shows an attach button. */ onAttach?: () => void; sendLabel?: string; attachLabel?: string; disabled?: boolean; className?: string; }
export interface KanbanBoardProps<Card extends { id: string }> { columns: { id: string; title: string; cards: Card[] }[]; renderCard: (card: Card) => React.ReactNode; /** index counted without the moved card. */ onMove: (cardId: string, toColumnId: string, index: number) => void; onAdd?: (columnId: string) => void; /** Card name for announcements and the Move menu. */ getCardLabel: (card: Card) => string; "aria-label": string; /** Columns scroll independently. */ columnMaxHeight?: string; moveLabel?: string; addLabel?: (columnTitle: string) => string; instructions?: string; className?: string; }
export interface KanbanCardProps { title: React.ReactNode; tag?: { label: string; tone?: BadgeProps["tone"] }; assignee?: React.ReactNode; meta?: React.ReactNode; }
export interface PricingCardProps { name: string; /** Formatted price in locale digits. */ price: React.ReactNode; period?: React.ReactNode; description?: React.ReactNode; features: React.ReactNode[]; cta: { label: string; onClick?: () => void; href?: string; disabled?: boolean; loading?: boolean }; featured?: boolean; badge?: React.ReactNode; /** Action becomes disabled currentLabel. */ current?: boolean; currentLabel?: string; headingLevel?: 2 | 3 | 4; className?: string; }
export interface StatusDotProps { tone?: Tone; pulse?: boolean; children: React.ReactNode; }
export interface ProgressRingProps { /** 0–100; omit for indeterminate. */ value?: number; size?: "sm" | "md" | "lg" | "fill"; tone?: "brand" | "ink" | "success" | "danger"; /** Centre text; default the locale percent, null for none. */ label?: React.ReactNode; "aria-label": string; className?: string; }
export interface RankListProps { items: { label: React.ReactNode; value: React.ReactNode; /** 0–100 */ share: number }[]; tone?: "brand" | "neutral"; "aria-label"?: string; className?: string; }
export interface ProfileHeaderProps { /** The page <h1>. */ name: string; src?: string; avatarTone?: AvatarProps["tone"]; status?: React.ReactNode; meta?: { icon?: React.ReactNode; label: React.ReactNode; /** Keep LTR (emails). */ ltr?: boolean }[]; actions?: React.ReactNode; /** Content under the header, usually Tabs. */ children?: React.ReactNode; className?: string; }

/* ── Charts (all take already-aggregated data and an aria-label summary) ── */
type Point = { x: string | number | Date; y: number };
export interface SparklineProps { data: number[]; tone?: "series" | "positive" | "negative" | "muted"; size?: "md" | "lg"; /** Omit when the number is beside it (decorative). */ "aria-label"?: string; className?: string; }
export interface BarChartProps { categories: string[]; /** Up to five. */ series: { id: string; label: string; data: number[] }[]; layout?: "grouped" | "stacked"; orientation?: "vertical" | "horizontal"; /** Highlighted category when nothing is hovered. */ focusedIndex?: number; formatValue?: (v: number) => string; height?: number; "aria-label": string; tableLabel?: string; chartLabel?: string; className?: string; }
export interface LineChartProps { /** Time points along x, oldest first. */ labels: string[]; /** Up to five; null leaves a gap. */ series: { id: string; label: string; data: (number | null)[]; dashed?: boolean }[]; smooth?: boolean; formatValue?: (v: number) => string; height?: number; "aria-label": string; tableLabel?: string; chartLabel?: string; className?: string; }
export interface DonutChartProps { parts: { id: string; label: string; value: number }[]; /** Already formatted. */ total: string; totalLabel: string; /** At most 5; the rest folds into otherLabel. */ maxParts?: number; otherLabel?: string; formatValue?: (v: number) => string; size?: "default" | "small"; "aria-label": string; }
export interface GaugeProps { value: number; min?: number; max?: number; label: string; /** danger < warning means lower is worse. */ thresholds?: { warning?: number; danger?: number }; formatValue?: (v: number) => string; stateLabels?: Record<"normal" | "warning" | "danger", string>; className?: string; }
export interface HeatmapProps { rows: string[]; columns: string[]; /** values[row][column]; 0 = none. */ values: number[][]; /** Value of the darkest of the 5 steps. Default: the largest value. */ max?: number; formatValue?: (v: number) => string; lessLabel?: string; moreLabel?: string; "aria-label": string; tableLabel?: string; chartLabel?: string; }

/* ── Feedback / overlay ── */
export interface BannerProps { tone?: "ink" | "brand" | "accent" | "warning" | "danger"; icon?: React.ReactNode; inset?: boolean; onDismiss?: () => void; children: React.ReactNode; }
export interface SpinnerProps { size?: "sm" | "lg"; tone?: "current" | "brand"; variant?: "ring" | "dots"; label?: string; }
export interface LoadingOverlayProps { loading: boolean; label?: string; /** ms before it appears; default 300. */ delay?: number; children: React.ReactNode; }
export interface ErrorStateProps { /** "offline" shows a no-signal glyph; other strings show as is, middle digit in brand. */ code?: "404" | "403" | "500" | "offline" | (string & {}); /** The page heading. */ title: string; description?: React.ReactNode; actions?: React.ReactNode; headingLevel?: 1 | 2 | 3; }
export interface OnboardingChecklistProps { title: string; /** 3–6; the first not done is current. */ steps: { id: string; title: string; description?: string; done: boolean; action?: { label: string; onClick: () => void } }[]; onDismiss?: () => void; dismissLabel?: string; /** After the card fades out at 100%: confirm with a Toast. */ onComplete?: () => void; completedLabel?: string; countLabel?: (done: number, total: number) => string; }
export interface PopoverProps { trigger: React.ReactElement; title?: string; side?: "top" | "bottom" | "start" | "end"; align?: "start" | "center" | "end"; open?: boolean; onOpenChange?: (open: boolean) => void; children: React.ReactNode; }
export interface HoverCardProps { trigger: React.ReactElement; openDelay?: number; closeDelay?: number; children: React.ReactNode; }
export interface CoachmarkProps { target: React.RefObject<HTMLElement | null>; title: string; description: React.ReactNode; step?: { index: number; count: number }; onNext?: () => void; onSkip?: () => void; nextLabel?: string; }
export interface BottomSheetProps { open: boolean; onOpenChange: (open: boolean) => void; title: string; detents?: ("half" | "full")[]; children: React.ReactNode; }
export interface ConfirmDialogProps { open: boolean; onOpenChange: (open: boolean) => void; tone?: "danger" | "warning" | "brand"; icon?: React.ReactNode; title: string; description?: React.ReactNode; confirmLabel: string; cancelLabel?: string; onConfirm: () => void | Promise<void>; /** Require typing this text to enable confirm. */ confirmText?: string; }
export interface NotificationPanelProps { items: { id: string; icon?: React.ReactNode; tone?: "neutral" | "brand" | "danger"; content: React.ReactNode; time: string; read: boolean; href?: string }[]; tabs?: Item[]; onMarkAllRead?: () => void; footerHref?: string; }

/* ═════════ v3 — signature layer ═════════ */
type TileTone = "default" | "quiet" | "ink" | "brand" | "accent" | "ghost";
export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> { /** Staggered entrance on first view. Default true. */ reveal?: boolean; }
export interface BentoItemProps { colSpan?: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 12; rowSpan?: 1 | 2 | 3; children: React.ReactNode; }
export interface TileProps extends React.HTMLAttributes<HTMLDivElement> { tone?: TileTone; align?: "start" | "center"; interactive?: boolean; /** Render as a link or button when interactive. */ render?: RenderProp; }
export interface TileHeadProps { icon?: React.ReactNode; title?: React.ReactNode; end?: React.ReactNode; }
export interface SplitTileProps { /** Exactly two Tiles, stacked, sharing one outer shape. */ children: [React.ReactElement, React.ReactElement]; }
export interface FigureProps { /** Already formatted for the locale. */ value: string; unit?: string; unitPosition?: "before" | "after"; secondary?: string; size?: "md" | "lg" | "xl"; /** Count up on first view. */ animate?: boolean; "aria-label"?: string; }
export interface StatTileProps extends Omit<TileProps, "children"> { icon?: React.ReactNode; label: string; figure: FigureProps; period?: { value: string; options: { value: string; label: string }[]; onChange: (v: string) => void }; footer?: React.ReactNode; }
export interface HeroBandProps { date: Date; calendar?: "gregory" | "persian"; greeting: string; cta?: React.ReactNode; actions?: React.ReactNode; prompt?: { placeholder: string; onFocus?: () => void; shortcut?: string[] }; /** Type the greeting once per session. */ typeOnce?: boolean; }
export interface DateDiscProps { date: Date; calendar?: "gregory" | "persian"; size?: "sm" | "md"; }
export interface RingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon: React.ReactNode; variant?: "ring" | "solid" | "ink"; size?: Size; /** Hover micro-interaction, chosen by the icon's meaning. */ interaction?: "turn" | "tilt" | "ring" | "none"; dot?: boolean; "aria-label": string; }
export interface CtaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { tone?: "ink" | "brand" | "accent"; size?: "md" | "lg"; magnetic?: boolean; render?: RenderProp; }
export interface FloatingRailProps { orientation?: "vertical" | "horizontal"; items: ({ id: string; icon: React.ReactNode; label: string } | "separator" | "spacer")[]; value?: string; onValueChange?: (id: string) => void; "aria-label": string; }
export interface SlideToggleProps<T extends string = string> { options: { value: T; label: string }[]; value: T; onValueChange: (value: T) => void; "aria-label": string; }
export interface DashPagerProps { count: number; index: number; onIndexChange: (index: number) => void; }
export interface OrbitGaugeProps { /** 0–100 */ value: number; display: string; label: string; size?: "sm" | "md"; }
export interface DotMatrixProps { total: number; filled: number; current?: number; columns?: number; tone?: "brand" | "ink"; "aria-label": string; }
export interface RingStackProps { rings: [RingDatum, RingDatum] | [RingDatum, RingDatum, RingDatum]; center?: React.ReactNode; "aria-label": string; }
export interface RingDatum { label: string; /** 0–100 */ value: number; display: string; }
export interface WaveBarsProps { /** Shares (0–1) as given; other numbers are scaled to the largest. */ data: number[]; highlight?: number[] | { from: number; to: number }; formatValue?: (v: number, i: number) => string; "aria-label": string; }
export interface MilestoneTrackProps { items: { id: string; label: string; date: string; /** 0–1 along the track. */ position: number; state?: "past" | "current" | "next" }[]; }
export interface ScaleRatingProps { value?: number; onValueChange: (value: number) => void; /** Five word labels, lowest first. */ labels: [string, string, string, string, string]; minLabel?: string; maxLabel?: string; "aria-label": string; }
export interface NotchCardProps { href: string; tone?: TileTone; buttonVariant?: "solid" | "ink"; /** Colour behind the card, for the notch halo. Default bg-canvas. */ ground?: string; children: React.ReactNode; }
export interface PromoTileProps { tone?: "brand" | "ink"; title: string; description?: string; cta: React.ReactNode; onDismiss?: () => void; }

/* ── Motion hooks (lib/motion.ts) ── */
export declare function useReveal(ref: React.RefObject<HTMLElement | null>, options?: { once?: boolean }): void;
export declare function useCountUp(ref: React.RefObject<HTMLElement | null>, value: number, options?: { duration?: number; format?: (n: number) => string }): void;
export declare function useMagnetic(target: React.RefObject<HTMLElement | null> | HTMLElement | null, options?: { strength?: number; max?: number; enabled?: boolean }): void;
export declare function useSharedIndicator(containerRef: React.RefObject<HTMLElement | null>, indicatorRef: React.RefObject<HTMLElement | null>, activeKey: string | null | undefined): void; /* glides one indicator onto the item with data-indicator-key = activeKey (FloatingRail disc, Sidebar pill); writes its style directly */
export declare function useTypeOnce(ref: React.RefObject<HTMLElement | null>, text: string, options?: { key: string; cps?: number }): void;

/* ═════════ v3.2 — parts and contracts named in the READMEs ═════════ */
export interface RailButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> { icon: React.ReactNode; "aria-label": string; selected?: boolean; render?: RenderProp<{ selected: boolean }>; }
export interface SplitButtonProps { label: React.ReactNode; leadingIcon?: React.ReactNode; onClick: () => void; variant?: ButtonProps["variant"]; size?: Size; /** Items of the attached menu (DropdownMenu items). */ menu: DropdownMenuProps["items"]; menuLabel: string; disabled?: boolean; }
export interface CalendarProps { /** ISO date (single) or range. */ value?: string | { from: string; to?: string }; onValueChange: (value: string | { from: string; to?: string }) => void; mode?: "single" | "range"; calendar?: "gregory" | "persian"; min?: string; max?: string; disabledDates?: (iso: string) => boolean; month?: string; onMonthChange?: (iso: string) => void; /** Months side by side. */ months?: 1 | 2; /** Content under the grid (Today / Apply buttons). */ footer?: React.ReactNode; /** Focuses the selected day (or today) on mount. */ autoFocus?: boolean; previousLabel?: string; nextLabel?: string; startLabel?: string; endLabel?: string; className?: string; }
$1dirtyLabel?: string; className?: string; }
export interface TimelineItemProps { icon?: React.ReactNode; tone?: "neutral" | "brand" | "success" | "danger" | "ink"; time: string; /** ISO timestamp for <time datetime>. */ dateTime?: string; quote?: React.ReactNode; children: React.ReactNode; className?: string; }
export interface AccordionItemProps { value: string; title: React.ReactNode; disabled?: boolean; children: React.ReactNode; className?: string; }
export interface CodeProps extends React.HTMLAttributes<HTMLElement> { children: React.ReactNode; }
/** A KanbanBoard column (data, not a component). */
export interface KanbanColumn<Card> { id: string; title: string; cards: Card[]; }
export interface NotificationItemProps { icon?: React.ReactNode; tone?: "neutral" | "brand" | "danger"; time: string; read: boolean; href?: string; onClick?: () => void; children: React.ReactNode; }
export interface TourProps { steps: { id: string; target: React.RefObject<HTMLElement | null>; title: string; description: React.ReactNode }[]; open: boolean; onOpenChange: (open: boolean) => void; index?: number; onIndexChange?: (index: number) => void; nextLabel?: string; doneLabel?: string; skipLabel?: string; }
