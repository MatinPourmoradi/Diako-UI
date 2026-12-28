# Implementation guide

Build Diako UI as a React 19 component library styled with Tailwind CSS v4, on Base UI primitives. Treat `tokens.json` as the only source of values, `components.css` as the visual and motion reference to port, each `components/<Name>/README.md` as the behaviour spec, `index.d.ts` as the public API, and `MOTION.md` as the motion contract.

## Stack

- **React 19 + TypeScript (strict) + Vite.** No framework and no router assumptions: the library ships components, hooks and CSS; the app chooses its router.
- **Two builds from one source.** Author in `.tsx`; publish an ESM JavaScript build and `.d.ts` types generated from it. Use only constructs that erase to plain JavaScript: string-literal unions instead of `enum`, ES modules instead of `namespace`, no parameter properties, no `declare`d runtime values. `tsconfig`: `"verbatimModuleSyntax": true`, `"isolatedModules": true`, `"erasableSyntaxOnly": true` (TS 5.8+) so the compiler rejects anything that would not strip cleanly.
- **Refs are props.** React 19 passes `ref` like any other prop: write `function Button({ ref, className, ...props }: ButtonProps & { ref?: React.Ref<HTMLButtonElement> })`. No `forwardRef`. Ref objects are typed `React.RefObject<HTMLElement | null>`.
- **Tailwind CSS v4**, CSS-first: `tokens.css` (generated) holds the theme. `class-variance-authority` + `tailwind-merge` (`cn`) for variants.
- **Base UI (`@base-ui/react`)** for every component with behaviour: focus management, keyboard support, ARIA and open/close lifecycles come from the primitive; appearance comes from Diako tokens. Never re-implement what Base UI provides.
- **Icons:** `lucide-react` at `strokeWidth={1.5}`.
- **Fonts:** Urbanist and Vazirmatn, either self-hosted with `@fontsource-variable/urbanist` and `@fontsource-variable/vazirmatn` (imported once in the app entry; preferred, no third-party request) or the Google Fonts CSS link used by the previews. `--font-sans` and `--font-fa` already name both families.
- **Motion:** CSS transitions for everything; GSAP (`gsap`, `@gsap/react`) imported lazily inside four hooks only (see Motion).

## Base UI mapping

| Diako component | Base UI part(s) |
|---|---|
| Modal | `Dialog` |
| ConfirmDialog | `AlertDialog` |
| Drawer, BottomSheet, Sidebar below `bp-lg` | `Drawer` (`swipeDirection` from side and direction; `snapPoints` for the BottomSheet's half and full heights) |
| Popover, NotificationPanel (desktop), DatePicker / DateRangePicker popup | `Popover` |
| HoverCard | `PreviewCard` |
| DropdownMenu, SplitButton menu, row actions | `Menu` (`ContextMenu` for right-click) |
| Select | `Select` |
| Combobox, TagInput | `Combobox` |
| CommandPalette | `Dialog` + `Autocomplete` (inline list) |
| Tabs (both variants) | `Tabs` with `Tabs.Indicator` |
| Tooltip | `Tooltip` |
| Switch | `Switch` |
| Checkbox | `Checkbox` (`CheckboxGroup` for groups) |
| Radio, ChoiceCard, ScaleRating | `RadioGroup` + `Radio` |
| Slider | `Slider` |
| NumberInput | `NumberField` |
| OTPInput | `OTPField` (`OTPField.Root`, `OTPField.Input`, `OTPField.Separator`) |
| Accordion | `Accordion` (`Collapsible` for a single section) |
| Toast, `useToast`, `ToastRegion` | `Toast` (`Toast.Provider`, `Toast.Viewport`, `Toast.Root`; `useToast` wraps `Toast.useToastManager()`, whose `add` / `update` / `close` / `promise` map to Diako's `show` / `update` / `close` / `promise`). Auto-dismiss is 5000ms; make sure the timer pauses while the region is hovered or focused. |
| SegmentedControl, SlideToggle, ButtonGroup toggles, FloatingRail selection | `ToggleGroup` + `Toggle` |
| FloatingRail, Topbar action groups | `Toolbar` |
| Progress, ProgressRing | `Progress`; Gauge and OrbitGauge use `Meter` |
| FormField, FormSection | `Field`, `Fieldset`, `Form` |
| Avatar | `Avatar` |
| Divider | `Separator` |
| TopNav (with dropdowns) | `NavigationMenu` |
| Direction | `DirectionProvider` (from Base UI's utilities) |

Wrap the app once: `<DirectionProvider direction={dir}>`. Base UI parts expose state as data attributes; style those, not Radix-style `data-state`, which Base UI does not set:

| State | Attribute(s) |
|---|---|
| Popup enter / exit | `data-starting-style` (first frame), `data-ending-style` (closing), `data-open`, `data-closed` |
| Trigger whose popup is open | `data-popup-open` |
| Checked / unchecked (Checkbox, Switch, Radio) | `data-checked`, `data-unchecked` |
| Pressed toggle | `data-pressed` |
| Highlighted item (Menu, Select, Combobox) | `data-highlighted` |
| Disabled, invalid, orientation, side | `data-disabled`, `data-invalid`, `data-orientation`, `data-side`, `data-align` |
| Popup origin | `--transform-origin` (CSS variable) |

The reference `components.css` uses ARIA attributes (`aria-pressed`, `aria-checked`, `aria-selected`, `aria-current`) and Diako's own `data-*` hooks so the previews work without JavaScript. When porting, keep ARIA selectors where Base UI sets the same ARIA, and switch to the Base UI attribute where it does not. Check each part's data-attribute table in `node_modules/@base-ui/react/docs/react/components/<name>.md`; it is authoritative.

Diako's own attributes (not Base UI's): `data-status` (Stepper step, file row), `data-live` (StatusDot pulse), `data-loading` (Button), `data-collapsed` (Sidebar), `data-dismissing` (Alert/Banner collapse), `data-reveal` (entrance), `data-mi` (RingButton micro-interaction), `data-side` on Drawer.

## Other dependencies

| Need | Package | Why |
|---|---|---|
| Calendar (DatePicker, DateRangePicker), Gregorian and Persian | `react-day-picker` v9: `react-day-picker` and `react-day-picker/persian` | v9 ships the Persian (Jalali) calendar itself, with the Saturday week start and Persian numerals, so no separate Jalali date library is installed. Style it with Diako's `.hl-calendar` / `.hl-day` classes through its `classNames` prop. v10 moves the Persian calendar to `@daypicker/persian`: pin v9 until you migrate. |
| Data tables | `@tanstack/react-table` | Sorting, selection, pagination, column sizing. Base UI has no table. |
| Kanban drag and drop | `@dnd-kit/core` + `@dnd-kit/sortable` | Base UI has no drag and drop. Keyboard dragging is required (see KanbanBoard). |
| Number and date formatting | `Intl` (built in) | `fa-IR` numerals, Persian calendar via `Intl.DateTimeFormat("fa-IR-u-ca-persian")`. |
| Charts | Hand-written SVG for Sparkline, WaveBars, DotMatrix, DonutChart, Gauge, OrbitGauge, RingStack, Heatmap, MilestoneTrack; `d3-scale` + `d3-shape` for the scales and paths of LineChart, BarChart and ChartCard | Keeps charts on Diako's tokens and motion rules, and small. |

Not used: Radix UI, `vaul` (its repository now carries an unmaintained notice; Base UI `Drawer` replaces it), `cmdk` (Base UI `Dialog` + `Autocomplete` covers the palette), `input-otp` (Base UI `OTPField`), a separate Jalali date library.

## Folder structure

```
src/
  styles/
    tokens.css            # generated from tokens.json (Tailwind theme + variables)
    globals.css           # @import "./tokens.css"; base rules (font, dir, focus, reduced motion, --hl-dir)
  lib/
    cn.ts                 # clsx + tailwind-merge
    diako-provider.tsx     # DiakoProvider: theme, dir, locale, panel → attributes on <html>; useDirection(), useLocale()
    format.ts             # Intl number/date helpers (fa-IR, Persian calendar)
    motion.ts             # motionTokens(), useReveal, useCountUp, useMagnetic, useSharedIndicator, useTypeOnce
  components/
    ui/          button, icon-button, button-group, split-button, segmented-control, link, badge, status-dot, avatar, kbd, spinner,
                 divider, input, textarea, number-input, password-input, otp-input, select, combobox, tag-input, checkbox, radio-group,
                 switch, slider, form-field, form-section, file-upload, rating, choice-card, input-group, inline-edit, swatch-picker,
                 date-picker, date-range-picker, card, stat-card, progress, skeleton, empty-state, alert, tooltip, toast, tabs,
                 breadcrumb, pagination, dropdown-menu, modal, confirm-dialog, drawer, bottom-sheet, popover, hover-card, coachmark,
                 notification-panel, command-palette, chip, list, description-list, timeline, accordion, code-block, user-cell,
                 comment, kanban-board, pricing-card, progress-ring, rank-list, profile-header, banner, loading-overlay,
                 error-state, onboarding-checklist, stepper, tree-view, side-tabs, filter-bar, bottom-nav, copy-button,
                 data-table, table-toolbar
    charts/      sparkline, bar-chart, line-chart, chart-card, donut-chart, gauge, heatmap
    signature/   bento-grid, tile, stat-tile, figure, hero-band, date-disc, ring-button, cta-button, floating-rail,
                 slide-toggle, dash-pager, orbit-gauge, dot-matrix, ring-stack, wave-bars, milestone-track, scale-rating,
                 notch-card, promo-tile
    layout/      app-shell, sidebar, topbar, top-nav, page-header, section-header, grid, auth-card
  themes/
    default.css  <panel>.css   # a panel theme = overrides of role and component tokens only
  index.ts                     # public exports
scripts/
  build-tokens.ts              # tokens.json → src/styles/tokens.css (+ tokens.vars.css for previews)
```

## DiakoProvider

Diako never depends on a router or a server framework. One provider owns the document attributes:

```tsx
export function DiakoProvider({ theme = "light", dir, locale = "en", panel, children }: DiakoProviderProps) {
  const resolvedDir = dir ?? (locale === "fa" ? "rtl" : "ltr");
  React.useLayoutEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = resolvedDir;
    html.dataset.theme = theme === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : theme;
    if (panel) html.dataset.panel = panel; else delete html.dataset.panel;
  }, [theme, resolvedDir, locale, panel]);
  return <DirectionProvider direction={resolvedDir}>{children}</DirectionProvider>;
}
```

With `theme="system"`, also subscribe to the media query and update `data-theme` when it changes. For a flash-free first paint, set the same four attributes in `index.html` before the bundle loads.

## Tokens to Tailwind v4

`scripts/build-tokens.ts` reads `tokens.json` and writes two files; never edit either by hand. Aliases (`"{neutral-50}"`) compile to `var(--neutral-50)`.

- **`tokens.vars.css`**: every token as a plain CSS variable per theme (`:root` / `[data-theme="dark"]`), the composed `--shadow-focus`, the type classes and the Persian font rule. No Tailwind. The previews link it, and any non-Tailwind consumer can use it.
- **`tokens.css`**: the same variables plus the Tailwind theme, in three parts:

```css
@import "tailwindcss";
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root, [data-theme="light"] { --bg-surface: var(--neutral-50); --text-primary: var(--neutral-950); /* … */ }
[data-theme="dark"]        { --bg-surface: var(--neutral-925); /* … */ --shadow-md: /* dark value */; }
:root { --space-4: 16px; --control-md: 40px; /* … tokens with no Tailwind namespace */ }
:root, [data-theme], [data-panel] {
  --shadow-focus: 0 0 0 var(--focus-offset) var(--focus-gap),
    0 0 0 calc(var(--focus-offset) + var(--focus-width)) var(--focus-ring);
}

/* 1. Literal theme values: radius, easing, font families, breakpoints, type styles, spacing.
      Tailwind emits each as a :root variable with the SAME name components use (--radius-card, --ease-expo,
      --font-sans), so names stay stable and panel themes can override them. */
@theme {
  --radius-card: 24px;            /* → rounded-card */
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1); /* → ease-expo */
  --shadow-*: initial;            /* shadows are not theme values, see 3. */
  --font-sans: Urbanist, Vazirmatn, system-ui, sans-serif;
  --breakpoint-lg: 1024px;
  --spacing: 4px;                 /* → p-6 = 24px = space-6 */
  --text-h1: 32px; --text-h1--line-height: 40px; --text-h1--font-weight: 500;
}

/* 2. Colours: Tailwind's colour utilities read only --color-*, so each token gets a utility name that is
      unique and reads cleanly. The CSS variable names do not change. */
@theme inline {
  --color-*: initial;
  --color-surface: var(--bg-surface);       /* bg-surface */
  --color-primary: var(--text-primary);     /* text-primary */
  --color-subtle: var(--border-subtle);     /* border-subtle */
  --color-field: var(--field-bg);           /* bg-field */
  --color-field-line: var(--field-border);  /* border-field-line */
  --color-on-selected: var(--selected-text);/* text-on-selected */
  /* … every colour token: see naming-map.md */
}

/* 3. Shadows: Tailwind parses --shadow-* theme values and inlines them into the utility, which would freeze the
      light value in dark mode and corrupt the composed focus ring. Each shadow is a utility that reads its variable. */
@utility shadow-popover { box-shadow: var(--shadow-popover); }
@utility shadow-focus   { box-shadow: var(--shadow-focus); }
/* … one per shadow token */
```

No theme variable may reference its own name (`--radius-lg: var(--radius-lg)` is a cycle); the build script asserts this. The generated file has been compiled with Tailwind v4.1 to confirm every utility named in this guide exists and that shadows resolve per theme.

### Utility naming map

The rule, applied by `build-tokens.ts` (full table in `naming-map.md`):

| Token pattern | Utility name | Example |
|---|---|---|
| `bg-X` | `X` | `bg-surface` → `bg-surface`, `bg-hover` → `bg-hover` |
| `text-X` | `X` | `text-primary` → `text-primary`, `text-muted` → `text-muted` |
| `border-X` | `X` | `border-subtle` → `border-subtle`, `border-strong` → `border-strong` |
| `X-bg`, `X-bg-Y` | `X`, `X-Y` | `field-bg` → `bg-field`, `button-primary-bg-hover` → `bg-button-primary-hover` |
| `X-border`, `X-border-Y` | `X-line`, `X-line-Y` | `field-border` → `border-field-line`, `card-border-hover` → `border-card-line-hover` |
| `X-text` where `X` is a fill | `on-X` | `selected-text` → `text-on-selected`, `button-primary-text` → `text-on-button-primary` |
| `X-text` where `X` is a hue or a role with no fill | `X-ink` | `brand-text` → `text-brand-ink`, `danger-text` → `text-danger-ink`, `tab-text` → `text-tab-ink` |
| collisions | renamed | `text-inverse` → `on-inverse`, `bg-disabled` → `disabled-fill` |
| everything else | unchanged | `brand`, `on-brand`, `accent-subtle`, `chart-1`, `neutral-500` |

Rules:

- Spacing utilities use the 4px scale, so `gap-2` = `space-2`, `p-6` = `space-6`. Tokens without a Tailwind namespace are used as variables: `h-(--control-md)`, `w-(--sidebar-width)`, `duration-(--duration-fast)`, `px-(--pad-control-x)`.
- No arbitrary colour, radius or shadow values (`bg-[#…]`, `rounded-[10px]`) anywhere. If a value is missing, add a token.
- Dark mode needs no `dark:` utilities for colour: tokens switch by `data-theme`. Use `dark:` only for non-token differences.

## Theming a second panel

A panel theme is a CSS file that overrides role and component tokens under a scope, loaded after `tokens.css`:

```css
/* themes/customer.css — squarer, violet selection, shadowed cards */
[data-panel="customer"] {
  --radius-control: 8px;  --radius-field: 8px;  --radius-card: 12px;  --radius-tile: 16px;
  --selected-bg: var(--brand);  --selected-bg-hover: var(--brand-hover);  --selected-text: var(--on-brand);
  --sidebar-item-active: var(--brand-subtle);  --sidebar-item-active-text: var(--brand-text);
  --button-primary-bg: var(--brand);  --button-primary-bg-hover: var(--brand-hover);  --button-primary-text: var(--on-brand);
  --card-border: transparent;  --shadow-card: var(--shadow-sm);
}
```

Components must read role and component tokens (`rounded-control`, `bg-button-primary`, `border-field-line`), never the semantic or primitive token behind them, or a theme cannot reach them. `DiakoProvider panel="customer"` sets `data-panel` on `<html>`; the focus ring follows automatically because `--shadow-focus` is re-declared under `[data-panel]`.

## Component pattern

```tsx
// components/ui/button.tsx
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";

const button = cva(
  "inline-flex items-center justify-center gap-(--gap-inline) rounded-control font-medium whitespace-nowrap select-none " +
  "transition-[background-color,border-color,transform] duration-(--duration-fast) ease-standard " +
  "active:scale-(--scale-press) active:duration-(--duration-micro) " +
  "focus-visible:outline-none focus-visible:shadow-focus " +
  "disabled:opacity-(--opacity-disabled) disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:   "bg-button-primary text-on-button-primary hover:bg-button-primary-hover",
        brand:     "bg-button-brand text-on-button-brand hover:bg-button-brand-hover active:bg-button-brand-pressed",
        secondary: "bg-button-secondary text-on-button-secondary border border-button-secondary-line hover:bg-button-ghost-hover",
        soft:      "bg-button-soft text-on-button-secondary hover:bg-button-ghost-hover",
        ghost:     "text-on-button-secondary hover:bg-button-ghost-hover",
        danger:    "bg-button-danger text-on-button-danger hover:bg-button-danger-hover",
        link:      "text-link underline underline-offset-[3px] px-0",
      },
      size: {
        sm: "h-(--control-sm) px-(--pad-control-x-sm) text-label-sm",
        md: "h-(--control-md) px-(--pad-control-x) text-label",
        lg: "h-(--control-lg) px-(--pad-control-x-lg) text-label-lg",
      },
      block: { true: "flex w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export function Button({ ref, render, variant, size, block, loading = false, disabled = false, type, onClick, className, ...props }: ButtonProps) {
  const isNativeButton = render === undefined;
  const inactive = loading || disabled;
  // A disabled native button leaves the tab order; a loading one keeps focus and is only aria-disabled.
  const nativeDisabled = isNativeButton && disabled;
  return useRender({
    defaultTagName: "button",
    render,
    ref,
    state: { disabled, loading },
    props: mergeProps<"button">(
      {
        className: cn(button({ variant, size, block }), className),
        type: isNativeButton ? (type ?? "button") : type, // never submits a form by accident
        disabled: nativeDisabled || undefined,
        "aria-disabled": (inactive && !nativeDisabled) || undefined,
        "aria-busy": loading || undefined,
        "data-loading": loading || undefined,
        onClick: (event) => (inactive ? event.preventDefault() : onClick?.(event)),
      },
      props,
    ),
  });
}
```

`<Button render={<a href="/reports" />}>Reports</Button>` renders a link with Button's classes and behaviour; a router link works the same way (`render={<RouterLink to="/reports" />}`).

Every component follows the same contract:

- A plain function component; `ref` arrives as a prop and is passed to the root element (or to `useRender`).
- `className` merged last with `cn`; remaining native props spread on the root.
- Variants are string-literal unions (`variant`, `size`, `tone`), never one boolean per variant.
- Composition over configuration: slots (`leadingIcon`, `actions`, `footer`) and Base UI's `render` prop for polymorphism.
- State is exposed as Base UI data attributes, ARIA attributes, or Diako's own `data-*` hooks, and styled from those.
- No component reads the theme or direction to pick a colour or side. Direction-dependent behaviour (arrow keys, slide direction) comes from Base UI's DirectionProvider or `useDirection()`.
- Strings shown to users are props; components ship no hard-coded copy except overridable `aria-label` defaults.

## Direction and locale

- `DiakoProvider` sets `lang`, `dir`, `data-theme` and `data-panel` on `<html>`; `locale="fa"` implies `dir="rtl"` unless `dir` is given.
- Use Tailwind logical utilities only: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `border-s`, `border-e`, `rounded-s-*`, `rounded-e-*`, `text-start`, `text-end`. Lint against `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right`.
- Flip directional icons with `rtl:-scale-x-100` (the `.hl-icon--flip` rule).
- AppShell is a flex row with the Sidebar first in the DOM, so it lands on the left in LTR and the right in RTL. `sidebarSide="end"` adds `flex-row-reverse`.
- Built-in texts ("Cancel", "Next page", what screen readers hear) follow the locale: each component keeps its English and Persian words in a `TEXT` table read with `useText()`. A label prop always wins. "Default …" in `index.d.ts` names the English word.
- What people type is read in Persian and Arabic digits too, and searches treat ي/ی and ك/ک as one letter (`latinDigits`, `searchText` in `lib/format.ts`).
- `lib/format.ts`: `formatNumber(n, locale)`, `formatPercent`, `formatDate` (Persian calendar for `fa`). Never concatenate signs and digits by hand.
- Wrap emails, hostnames, codes and chart plots in `dir="ltr"`.

## Motion

Follow `MOTION.md` exactly. In short: port the transitions and keyframes from `components.css`, keep them on `transform` and `opacity` (plus the three documented layout animations), drive popup enter/exit with Base UI's `data-starting-style` / `data-ending-style`, and add the hooks in `lib/motion.ts` (`motionTokens`, `useReveal`, `useCountUp`, `useMagnetic`, `useSharedIndicator`, `useTypeOnce`). GSAP is imported dynamically inside those hooks, never at a module's top level. Add `--hl-dir` to `globals.css` and multiply every horizontal offset by it. Add a Playwright check that sets `prefers-reduced-motion: reduce` and asserts `document.getAnimations()` is empty after load.

## Build order

1. **Foundation:** `scripts/build-tokens.ts` → `tokens.css` + `tokens.vars.css`; fonts; `globals.css`; `DiakoProvider`; `lib/motion.ts`; a token page with theme, direction and panel switches.
2. **Primitives:** Button, IconButton, ButtonGroup, SplitButton, Link, Badge, StatusDot, Avatar, Kbd, Spinner, Divider, Input, Textarea, NumberInput, PasswordInput, Checkbox, Radio, Switch, FormField, Select.
3. **Signature:** Tile, BentoGrid, Figure, StatTile, RingButton, CtaButton, DateDisc, SlideToggle, DashPager, FloatingRail, then OrbitGauge, DotMatrix, RingStack, WaveBars, MilestoneTrack, ScaleRating, NotchCard, PromoTile, HeroBand.
4. **Containers and feedback:** Card, StatCard, Progress, Skeleton, EmptyState, Alert, Banner, Tooltip, Toast (+ `useToast`), LoadingOverlay.
5. **Navigation and overlays:** Tabs, SegmentedControl, Breadcrumb, Pagination, DropdownMenu, Modal, ConfirmDialog, Drawer, Chip.
6. **Layout:** Sidebar, Topbar, TopNav, PageHeader, SectionHeader, Grid, AppShell (Drawer below `bp-lg`, BottomNav below `bp-sm`), AuthCard.
7. **Data:** TableToolbar, DataTable, ChartCard, List, DescriptionList, Timeline, Accordion, RankList, KanbanBoard, and the charts.
8. **Advanced forms and overlays:** Combobox, TagInput, DatePicker, DateRangePicker, Slider, OTPInput, FileUpload, ChoiceCard, InputGroup, InlineEdit, SwatchPicker, FormSection, Popover, HoverCard, CommandPalette, NotificationPanel, BottomSheet, Coachmark/Tour, Stepper, TreeView.
9. **Demo:** one page per locale with a theme, direction and panel switch, composing HeroBand → BentoGrid (StatTiles, OrbitGauge, DotMatrix, WaveBars, PromoTile) → Tabs → DataTable.

## Definition of done, per component

- Matches its `preview.html` in light and dark, LTR and RTL.
- Every state in its README is reachable by mouse and keyboard; the focus ring is `shadow-focus`.
- Reads role and component tokens; no raw colour, radius, shadow or duration values; no physical-direction utilities.
- Text contrast ≥ 4.5:1 and control boundaries ≥ 3:1 in both themes.
- Motion matches its `MOTION.md` row and disappears under reduced motion.
- Props match `index.d.ts`; the JavaScript build exports the same API; a story (or demo section) shows variants × sizes × states × direction.
