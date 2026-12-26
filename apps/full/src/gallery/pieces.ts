import type { TileTone } from "diakokit";
import type { ComponentType } from "react";
import Shell from "../docs/components/app-shell/examples/panel.tsx";
import Runs from "../docs/components/chart-card/examples/runs.tsx";
import Carousel from "../docs/components/dash-pager/examples/carousel.tsx";
import QuickEdit from "../docs/components/popover/examples/quick-edit.tsx";
import Side from "../docs/components/sidebar/examples/panel.tsx";
import Period from "../docs/components/stat-tile/examples/period.tsx";
import Activity from "../docs/components/timeline/examples/live.tsx";
import Bar from "../docs/components/topbar/examples/panel.tsx";
import Permissions from "../docs/components/tree-view/examples/permissions.tsx";
import type { Actor } from "../home/actor.ts";
import { TILES } from "../home/tiles.tsx";
import * as actions from "./demos/actions.tsx";
import * as display from "./demos/display.tsx";
import * as forms from "./demos/forms.tsx";
import * as layout from "./demos/layout.tsx";
import * as overlays from "./demos/overlays.tsx";
import * as signature from "./demos/signature.tsx";

type Play = (actor: Actor) => Promise<void>;

/** One component on the wall: its size in cells, what it shows and how it plays. */
export interface Piece {
  w: number;
  h: number;
  Demo: ComponentType;
  play: Play;
  tone?: TileTone;
  zoom?: number;
  /** Starts at the top, to leave room for what opens below. */
  top?: boolean;
}

/** Presses the given matches of a selector in turn. */
const press =
  (selector: string, ...indexes: number[]): Play =>
  async (actor) => {
    await actor.wait(150);
    for (const index of indexes) {
      await actor.click(selector, index);
      await actor.wait(450);
    }
  };

/** Presses one selector after another, with time to look in between. */
const steps =
  (...selectors: (string | [selector: string, index: number])[]): Play =>
  async (actor) => {
    await actor.wait(150);
    for (const step of selectors) {
      const [selector, index] = typeof step === "string" ? [step, 0] : step;
      await actor.click(selector, index);
      await actor.wait(550);
    }
  };

const write =
  (selector: string, text: string, pace?: number): Play =>
  async (actor) => {
    await actor.wait(250);
    await actor.to(selector);
    await actor.type(selector, text, pace);
    await actor.wait(900);
  };

const then =
  (...plays: Play[]): Play =>
  async (actor) => {
    for (const play of plays) await play(actor);
  };

const tour =
  (selector: string, count: number, rest = 500): Play =>
  async (actor) => {
    await actor.wait(300);
    await actor.tour(
      Array.from({ length: count }, (_, index) => actor.find(selector, index)),
      rest,
    );
  };

/** Demos shared with the home page, in this wall's sizes. */
const fromHome = (slug: string, w: number, h: number, zoom?: number): Piece => {
  const tile = TILES.find((item) => item.slug === slug);
  if (!tile) throw new Error(`The home page has no ${slug} tile`);
  return { w, h, Demo: tile.Demo, play: tile.play, tone: tile.tone, zoom: zoom ?? tile.zoom };
};

export const PIECES: Record<string, Piece> = {
  // Signature
  "bento-grid": { w: 3, h: 2, Demo: signature.Bento, play: press("button", 0, 0) },
  tile: { w: 2, h: 2, Demo: signature.Tones, play: press("[role=radio]", 1, 2, 3) },
  "stat-tile": { w: 2, h: 2, Demo: Period, play: steps("[role=combobox]", ["[role=option]", 2]) },
  "hero-band": { w: 4, h: 2, Demo: signature.Hero, play: tour("button", 2, 700) },
  "date-disc": { w: 2, h: 1, Demo: signature.Day, play: press("button", 0, 0, 0) },
  "ring-button": { w: 2, h: 1, Demo: signature.Rings, play: press("button", 1, 0, 2) },
  "cta-button": fromHome("cta-button", 2, 1),
  "floating-rail": fromHome("floating-rail", 3, 1, 1.15),
  "slide-toggle": fromHome("slide-toggle", 2, 1, 1),
  "dash-pager": { w: 2, h: 2, tone: "ink", Demo: Carousel, play: press("[aria-label='Next tip']", 0, 0, 0) },
  "orbit-gauge": fromHome("orbit-gauge", 2, 2, 1.3),
  "dot-matrix": fromHome("dot-matrix", 2, 2, 1.15),
  "ring-stack": fromHome("ring-stack", 2, 3),
  "wave-bars": fromHome("wave-bars", 4, 2),
  "milestone-track": { w: 3, h: 2, Demo: signature.Releases, play: press("button", 0, 0, 0) },
  "scale-rating": fromHome("scale-rating", 2, 2, 1.1),
  "notch-card": { w: 2, h: 2, Demo: signature.Notch, play: press("button", 0, 0) },
  "promo-tile": { w: 3, h: 2, Demo: signature.Promo, play: press("[aria-label=Dismiss]", 0, 0) },
  "micro-interactions": { w: 3, h: 1, Demo: signature.Motion, play: press("button", 0, 0, 0) },

  // Layout
  "app-shell": {
    w: 4,
    h: 3,
    zoom: 0.62,
    Demo: Shell,
    play: steps("a[href='#orders']", "a[href='#customers']", ["[role=radio]", 1]),
  },
  sidebar: { w: 2, h: 3, zoom: 0.7, Demo: Side, play: press("nav a", 1, 2, 0) },
  topbar: { w: 4, h: 2, top: true, Demo: Bar, play: steps(["[aria-haspopup=menu]", 1]) },
  "page-header": { w: 4, h: 1, Demo: layout.Header, play: press("button", 0, 0) },
  "top-nav": { w: 4, h: 1, Demo: layout.Nav, play: press("a[href]", 1, 2, 0) },
  grid: { w: 2, h: 2, Demo: layout.Columns, play: press("[role=radio]", 1, 2, 0) },
  divider: { w: 2, h: 1, zoom: 0.92, Demo: layout.Or, play: press("button", 1, 0) },
  "section-header": { w: 3, h: 1, Demo: layout.Section, play: press("button", 0, 0) },
  "auth-card": { w: 3, h: 3, Demo: layout.SignIn, play: write("input", "iris@northwind.com", 70) },

  // Actions
  button: {
    w: 3,
    h: 1,
    Demo: actions.Deploy,
    play: async (actor) => {
      await press("button", 0)(actor);
      await actor.wait(1500);
    },
  },
  "icon-button": { w: 2, h: 1, Demo: actions.Icons, play: press("button", 0, 1, 2) },
  "segmented-control": { w: 3, h: 1, Demo: actions.Views, play: press("[role=radio]", 1, 2, 0) },
  "button-group": { w: 2, h: 2, Demo: actions.Format, play: press("button", 1, 2, 0) },
  "copy-button": { w: 2, h: 1, Demo: actions.Copy, play: tour("button", 1, 900) },

  // Navigation
  tabs: { w: 3, h: 1, Demo: actions.Sections, play: press("[role=tab]", 1, 2) },
  breadcrumb: { w: 3, h: 1, Demo: actions.Trail, play: steps(["a", 1], "button", "button") },
  pagination: { w: 3, h: 1, Demo: actions.Pages, play: press("button", 3, 4, -1) },
  "side-tabs": { w: 2, h: 2, Demo: actions.Side, play: press("[role=tab], a, button", 1, 2, 3) },
  "filter-bar": {
    w: 4,
    h: 1,
    Demo: actions.Filters,
    play: press("button[aria-label^=Remove]", 1, 0),
  },
  stepper: { w: 4, h: 1, Demo: actions.Checkout, play: press("button", 0, 0, 0) },
  "command-palette": {
    w: 3,
    h: 3,
    Demo: actions.Command,
    play: then(steps("button"), write("input", "bi", 220)),
  },
  "tree-view": { w: 2, h: 3, Demo: Permissions, play: press("[role=treeitem] [role=treeitem]", 1, 3) },
  link: { w: 2, h: 1, Demo: actions.Links, play: press("a", 0, 0) },
  "bottom-nav": { w: 2, h: 2, Demo: layout.Tabbar, play: press("a", 1, 2, 3) },
  anchor: { w: 3, h: 2, Demo: actions.Contents, play: press("nav a", 1, 3, 0) },

  // Forms
  input: { w: 2, h: 1, Demo: forms.Find, play: then(write("input", "desk lamp"), press("button", 0)) },
  select: { w: 2, h: 2, Demo: forms.Choose, play: steps("[role=combobox]", ["[role=option]", 1]) },
  checkbox: { w: 2, h: 1, zoom: 0.92, Demo: forms.Tasks, play: press("[role=checkbox]", 0, 1) },
  radio: { w: 2, h: 2, Demo: forms.Shipping, play: press("[role=radio]", 1, 2) },
  switch: fromHome("switch", 2, 2, 0.95),
  "form-field": { w: 2, h: 1, Demo: forms.Email, play: write("input", "iris@northwind.com", 130) },
  textarea: {
    w: 2,
    h: 1,
    zoom: 0.92,
    Demo: forms.Note,
    play: write("textarea", "Leave it at the back door, thanks!", 70),
  },
  "number-input": { w: 2, h: 1, Demo: forms.Amount, play: press("button", 1, 1, 1, 0) },
  "password-input": fromHome("password-input", 2, 1),
  "otp-input": fromHome("otp-input", 3, 1, 1.15),
  slider: fromHome("slider", 3, 1),
  "date-picker": { w: 2, h: 3, Demo: forms.When, play: steps("button", ["[role=gridcell] button", 17]) },
  "date-range-picker": fromHome("date-range-picker", 3, 3, 1.06),
  combobox: {
    w: 2,
    h: 2,
    Demo: forms.City,
    play: then(steps("input"), write("input", "ber", 220), steps("[role=option]")),
  },
  "tag-input": fromHome("tag-input", 3, 1),
  "file-upload": fromHome("file-upload", 3, 2),
  rating: fromHome("rating", 2, 1, 1.2),
  "choice-card": { w: 2, h: 2, zoom: 0.92, Demo: forms.Plans, play: press("input", 1, 2) },
  "input-group": { w: 3, h: 1, Demo: forms.Address, play: write("input", "northwind") },
  "form-section": { w: 3, h: 2, zoom: 0.92, Demo: forms.Company, play: write("input", "Northwind Studio") },
  "inline-edit": {
    w: 2,
    h: 1,
    Demo: forms.Rename,
    play: then(steps("button"), write("input", " 2"), press("button", 0)),
  },
  "swatch-picker": { w: 3, h: 1, Demo: forms.Swatches, play: press("input", 1, 3, 4) },

  // Data display
  card: { w: 2, h: 2, Demo: display.Lamp, play: press("button", 0) },
  "stat-card": { w: 3, h: 1, Demo: display.Sales, play: press("button", 0, 0) },
  badge: { w: 2, h: 1, Demo: display.Stage, play: press("button", 0, 0, 0) },
  chip: { w: 2, h: 1, Demo: display.Topics, play: press("button", 0, 4, 2) },
  avatar: { w: 3, h: 1, Demo: display.Team, play: press("button", 0, 0, 0) },
  table: fromHome("table", 4, 3),
  progress: { w: 3, h: 1, Demo: display.Backup, play: press("button", 0, 0) },
  "chart-card": { w: 4, h: 3, zoom: 0.86, Demo: Runs, play: press("[role=radio]", 1, 3, 2) },
  "empty-state": { w: 2, h: 2, zoom: 0.9, Demo: display.Nothing, play: press("button", 0) },
  skeleton: { w: 2, h: 1, Demo: display.Loading, play: press("button", 0) },
  list: { w: 2, h: 2, zoom: 0.95, Demo: display.People, play: press("li button", 1, 2, 3) },
  "description-list": { w: 2, h: 2, Demo: display.Facts, play: press("button", 0, 0) },
  timeline: { w: 2, h: 2, top: true, Demo: Activity, play: press("button", 0, 0) },
  accordion: fromHome("accordion", 3, 2, 0.95),
  kbd: { w: 2, h: 1, Demo: display.Shortcuts, play: press("button", 0, 0) },
  "code-block": { w: 3, h: 2, Demo: display.Snippet, play: tour("button", 1, 900) },
  "user-cell": { w: 2, h: 1, Demo: display.Person, play: press("button", 0, 0) },
  comment: { w: 3, h: 2, Demo: display.Thread, play: press("button", 0) },
  "kanban-board": fromHome("kanban-board", 4, 3),
  "pricing-card": { w: 2, h: 3, Demo: display.Price, play: press("[role=switch]", 0) },
  "status-dot": { w: 2, h: 1, Demo: display.Health, play: press("button", 0, 0) },
  "progress-ring": { w: 2, h: 1, Demo: display.Rings, play: press("button", 0) },
  "rank-list": { w: 2, h: 2, Demo: display.Best, play: press("button", 0, 0) },
  "profile-header": { w: 4, h: 1, Demo: display.Profile, play: press("button", 0) },

  // Feedback
  alert: { w: 3, h: 1, Demo: overlays.Notes, play: press("[aria-label=Dismiss]", 0, 0) },
  toast: { w: 2, h: 2, Demo: overlays.Toasts, play: press("button", 0) },
  tooltip: { w: 2, h: 1, Demo: overlays.Tips, play: tour("button", 3, 700) },
  banner: { w: 3, h: 1, Demo: overlays.News, play: press("[aria-label=Dismiss]", 0, 0) },
  spinner: { w: 2, h: 1, Demo: overlays.Busy, play: press("button", 0) },
  "loading-overlay": {
    w: 2,
    h: 2,
    Demo: overlays.Refresh,
    play: async (actor) => {
      await press("button", 0)(actor);
      await actor.wait(1400);
    },
  },
  "error-state": { w: 2, h: 3, Demo: overlays.Lost, play: press("button", 0, 0) },
  "onboarding-checklist": fromHome("onboarding-checklist", 2, 3),

  // Overlay
  modal: {
    w: 3,
    h: 3,
    Demo: overlays.Invite,
    play: then(steps("button"), write("input", "sam@northwind.com", 70), steps("[data-send]")),
  },
  drawer: {
    w: 3,
    h: 3,
    Demo: overlays.Panel,
    play: steps("button", "[role=switch]", "[data-send]"),
  },
  "dropdown-menu": { w: 3, h: 2, Demo: overlays.Menu, play: steps("button", ["[role=menuitem]", 1]) },
  popover: { w: 3, h: 2, top: true, Demo: QuickEdit, play: steps("button") },
  "hover-card": { w: 2, h: 2, Demo: overlays.Card, play: tour("button", 1, 1800) },
  coachmark: {
    w: 3,
    h: 2,
    top: true,
    Demo: overlays.Tour,
    play: steps("[data-start]", ["[role=dialog] button", -1], ["[role=dialog] button", -1]),
  },
  "bottom-sheet": {
    w: 2,
    h: 3,
    Demo: overlays.Sheet,
    play: steps("button", ["[role=dialog] button", 1]),
  },
  "confirm-dialog": {
    w: 2,
    h: 3,
    Demo: overlays.Confirm,
    play: steps("button", ["[role=alertdialog] button", 1]),
  },
  "notification-panel": fromHome("notification-panel", 3, 2, 0.95),

  // Charts
  sparkline: { w: 3, h: 1, Demo: display.Trend, play: press("button", 0, 0) },
  "bar-chart": fromHome("bar-chart", 3, 2),
  "line-chart": fromHome("line-chart", 4, 3),
  "donut-chart": fromHome("donut-chart", 3, 2),
  gauge: {
    w: 2,
    h: 2,
    Demo: display.Load,
    play: async (actor) => {
      await actor.wait(400);
      await actor.slide("input[type=range]", 94, 1400);
      await actor.slide("input[type=range]", 38, 1000);
    },
  },
  heatmap: fromHome("heatmap", 3, 2),
};

/** Other words people look for. */
export const WORDS: Record<string, string> = {
  modal: "dialog popup window",
  drawer: "side panel slide over",
  toast: "snackbar notification message",
  select: "dropdown picker",
  combobox: "autocomplete typeahead search select",
  switch: "toggle",
  "slide-toggle": "switch",
  skeleton: "placeholder loading shimmer",
  spinner: "loader loading",
  progress: "loader bar",
  input: "text field textbox",
  textarea: "multiline text field",
  table: "data grid rows",
  accordion: "collapse faq disclosure",
  tooltip: "hint popup",
  chip: "tag filter pill",
  badge: "label pill count",
  "number-input": "counter quantity stepper",
  "file-upload": "dropzone attachment",
  "dash-pager": "carousel dots",
  "command-palette": "spotlight search shortcut",
  "date-picker": "calendar",
  "date-range-picker": "calendar period",
  "dropdown-menu": "context actions",
  "empty-state": "blank no data",
  coachmark: "tour onboarding guide",
  "auth-card": "login sign in",
  "app-shell": "dashboard frame",
  sidebar: "navigation drawer",
  anchor: "table of contents scrollspy",
  avatar: "picture face user",
  "otp-input": "code verification pin",
  "confirm-dialog": "alert modal delete",
  "copy-button": "clipboard",
  kbd: "keyboard shortcut",
  grid: "columns",
};
