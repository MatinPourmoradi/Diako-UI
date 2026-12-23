import { tokens } from "diakokit";

/** What a colour is for decides the class it is copied as: `bg-tile`, `text-muted`, `border-subtle`. */
export type Use = "bg" | "text" | "border";

export interface Colour {
  /** The CSS variable, without its dashes. */
  name: string;
  /** The Tailwind class. */
  className: string;
}

const UTILITY: ReadonlyMap<string, string> = new Map(
  tokens.colorTokens.map(({ name, utility }) => [name, utility]),
);

const LINE = /border|line|grid|focus/;
const INK = /text|^on-|placeholder|label|hint|^link|unit-accent/;
const purposeOf = (name: string): Use => (INK.test(name) ? "text" : LINE.test(name) ? "border" : "bg");

export function colour(name: string): Colour {
  const utility = UTILITY.get(name);
  if (!utility) throw new Error(`No colour token is called "${name}"`);
  return { name, className: `${purposeOf(name)}-${utility}` };
}
const colours = (names: string) => names.split(" ").map(colour);

export const SURFACES = colours("bg-canvas bg-surface bg-raised bg-sunken bg-hover bg-disabled");
export const INVERSE = colours("bg-inverse bg-inverse-hover bg-overlay page-bg");
export const TEXT = colours("text-primary text-secondary text-muted text-disabled link link-hover");
export const TEXT_INVERSE = colour("text-inverse");
export const BORDERS = colours("border-subtle border-default border-strong focus-ring focus-gap");

/** Every tone is one family: the fill, what is written on it, and its quieter relatives. */
export const TONES = [
  { title: "Brand", fill: "brand", rest: "brand-hover brand-pressed brand-subtle brand-text on-brand" },
  { title: "Accent", fill: "accent", rest: "accent-hover accent-subtle accent-text on-accent" },
  { title: "Success", fill: "success", rest: "success-subtle success-text on-success" },
  { title: "Warning", fill: "warning", rest: "warning-subtle warning-text on-warning" },
  { title: "Danger", fill: "danger", rest: "danger-hover danger-subtle danger-text on-danger" },
  { title: "Info", fill: "info", rest: "info-subtle info-text on-info" },
].map(({ title, fill, rest }) => ({ title, fill: colour(fill), rest: colours(rest) }));

export const SERIES = colours("chart-1 chart-2 chart-3 chart-4 chart-5");
export const SCALE = colours("chart-seq-1 chart-seq-2 chart-seq-3 chart-seq-4 chart-seq-5");
export const CHART_PARTS = colours(
  "chart-positive chart-negative chart-bar-muted chart-line-muted chart-grid",
);

export const BUTTONS = [
  {
    variant: "primary",
    label: "Primary",
    colours: colours("button-primary-bg button-primary-bg-hover button-primary-text"),
  },
  {
    variant: "brand",
    label: "Brand",
    colours: colours("button-brand-bg button-brand-bg-hover button-brand-bg-pressed button-brand-text"),
  },
  {
    variant: "secondary",
    label: "Secondary",
    colours: colours("button-secondary-bg button-secondary-border button-secondary-text"),
  },
  { variant: "soft", label: "Soft", colours: colours("button-soft-bg button-ghost-hover") },
  {
    variant: "danger",
    label: "Danger",
    colours: colours("button-danger-bg button-danger-bg-hover button-danger-text"),
  },
] as const;

export const PARTS = {
  field: colours(
    "field-bg field-bg-soft field-bg-disabled field-border field-border-hover field-border-focus field-border-invalid field-text field-placeholder field-label field-hint",
  ),
  selected: colours("selected-bg selected-bg-hover selected-text"),
  control: colours("switch-track-off switch-thumb slider-thumb progress-track progress-fill"),
  tab: colours("tab-text tab-text-active tab-indicator"),
  sidebar: colours(
    "sidebar-bg sidebar-border sidebar-text sidebar-item-hover sidebar-item-active sidebar-item-active-text topbar-bg topbar-border",
  ),
  card: colours("card-bg card-border card-border-hover"),
  table: colours("table-header-text table-border table-row-hover table-row-selected"),
  overlay: colours(
    "overlay-surface menu-bg menu-border menu-item-hover tooltip-bg tooltip-text toast-bg toast-text",
  ),
  badge: colours(
    "badge-neutral-bg badge-neutral-text delta-up-bg delta-up-text delta-down-bg delta-down-text",
  ),
  tile: colours(
    "tile-bg tile-quiet-bg tile-ink-bg tile-ink-text disc-bg ring-border unit-accent gauge-arc gauge-track",
  ),
  detail: colours("avatar-bg avatar-text kbd-bg kbd-text code-bg code-text scrollbar-thumb"),
  loading: colours("skeleton-base skeleton-shine"),
};

/** The raw palette the colours above are picked from: one ramp per hue, light to dark. */
export const RAMPS = ["neutral", "violet", "lime", "red", "amber", "blue"].map((hue) => ({
  hue,
  steps: tokens.colorTokens
    .flatMap(({ name }) => {
      const [family, step] = name.split("-");
      return family === hue ? [{ ...colour(name), step: Number(step) }] : [];
    })
    .sort((a, b) => a.step - b.step),
}));

const SHOWN = new Set(
  [
    SURFACES,
    INVERSE,
    TEXT,
    TEXT_INVERSE,
    BORDERS,
    TONES.flatMap(({ fill, rest }) => [fill, ...rest]),
    SERIES,
    SCALE,
    CHART_PARTS,
    BUTTONS.flatMap(({ colours: list }) => list),
    Object.values(PARTS).flat(),
    RAMPS.flatMap(({ steps }) => steps),
  ]
    .flat()
    .map(({ name }) => name),
);
/** Tokens added to the kit since the groups above were written: still shown, until they get a place. */
export const UNSORTED = tokens.colorTokens
  .filter(({ name }) => !SHOWN.has(name))
  .map(({ name }) => colour(name));
