import type { TileTone } from "diakokit";
import type { ComponentType, CSSProperties } from "react";
import type { Actor } from "./actor.ts";
import * as charts from "./demos/charts.tsx";
import * as controls from "./demos/controls.tsx";
import * as data from "./demos/data.tsx";
import * as plays from "./demos/plays.ts";
import {
  cells,
  centre,
  DESK,
  PHONE,
  PHONE_ROWS,
  worldsFrom,
  type Placement,
  type Places,
  type World,
} from "./layout.ts";

export interface TileSpec {
  /** Docs slug of the component on show; also the tile's id. */
  slug: string;
  /** Exported name. */
  name: string;
  place: Placement;
  tone?: TileTone;
  /** Enlarges a small component so it carries its tile. */
  zoom?: number;
  Demo: ComponentType;
  /** What happens while someone points at the tile. */
  play: (actor: Actor) => Promise<void>;
}

/** The two tiles that are not demos: the introduction and the colour studio. */
export const INTRO = cells(9, 0, 4, 3);
export const STUDIO = cells(7, 9, 2, 3);

/**
 * Five column blocks (4 + 3 + 2 + 4 + 3 = 16 cells), each filled to 10 rows and started at a different
 * row, so edges never line up across the plane.
 */
export const TILES: TileSpec[] = [
  {
    slug: "line-chart",
    name: "LineChart",
    place: cells(0, 0, 4, 3),
    Demo: charts.Revenue,
    play: plays.playRevenue,
  },
  {
    slug: "ring-stack",
    name: "RingStack",
    place: cells(0, 3, 2, 3),
    Demo: charts.Goals,
    play: plays.playGoals,
  },
  {
    slug: "orbit-gauge",
    zoom: 1.45,
    name: "OrbitGauge",
    place: cells(2, 3, 2, 2),
    Demo: charts.Orbit,
    play: plays.playOrbit,
  },
  {
    slug: "cta-button",
    zoom: 1.2,
    name: "CtaButton",
    place: cells(2, 5, 2, 1),
    tone: "brand",
    Demo: controls.Cta,
    play: plays.playCta,
  },
  {
    slug: "kanban-board",
    name: "KanbanBoard",
    place: cells(0, 6, 4, 3),
    Demo: data.Board,
    play: plays.playBoard,
  },
  {
    slug: "slide-toggle",
    zoom: 1.1,
    name: "SlideToggle",
    place: cells(0, 9, 2, 1),
    Demo: controls.Plan,
    play: plays.playPlan,
  },
  {
    slug: "rating",
    zoom: 1.35,
    name: "Rating",
    place: cells(2, 9, 2, 1),
    Demo: controls.Stars,
    play: plays.playStars,
  },

  {
    slug: "date-range-picker",
    zoom: 1.12,
    name: "DateRangePicker",
    place: cells(4, 1, 3, 3),
    Demo: controls.Trip,
    play: plays.playTrip,
  },
  {
    slug: "notification-panel",
    name: "NotificationPanel",
    place: cells(4, 4, 3, 2),
    Demo: data.News,
    play: plays.playNews,
  },
  {
    slug: "slider",
    name: "Slider",
    place: cells(4, 6, 3, 1),
    Demo: controls.Volume,
    play: plays.playVolume,
  },
  {
    slug: "bar-chart",
    name: "BarChart",
    place: cells(4, 7, 3, 2),
    Demo: charts.Channels,
    play: plays.playChannels,
  },
  {
    slug: "file-upload",
    name: "FileUpload",
    place: cells(4, 9, 3, 2),
    Demo: data.Upload,
    play: plays.playUpload,
  },

  {
    slug: "password-input",
    name: "PasswordInput",
    place: cells(7, 2, 2, 1),
    Demo: controls.Secret,
    play: plays.playSecret,
  },
  {
    slug: "onboarding-checklist",
    name: "OnboardingChecklist",
    place: cells(7, 3, 2, 3),
    Demo: data.Onboarding,
    play: plays.playOnboarding,
  },
  {
    slug: "switch",
    zoom: 1.08,
    name: "Switch",
    place: cells(7, 6, 2, 3),
    Demo: controls.Settings,
    play: plays.playSettings,
  },

  {
    slug: "wave-bars",
    name: "WaveBars",
    place: cells(9, 3, 4, 2),
    tone: "ink",
    Demo: charts.SignIns,
    play: plays.playSignIns,
  },
  { slug: "table", name: "DataTable", place: cells(9, 5, 4, 3), Demo: data.Orders, play: plays.playOrders },
  {
    slug: "dot-matrix",
    zoom: 1.24,
    name: "DotMatrix",
    place: cells(9, 8, 2, 2),
    Demo: charts.Cycle,
    play: plays.playCycle,
  },
  {
    slug: "scale-rating",
    zoom: 1.24,
    name: "ScaleRating",
    place: cells(11, 8, 2, 2),
    Demo: controls.Mood,
    play: plays.playMood,
  },

  {
    slug: "donut-chart",
    name: "DonutChart",
    place: cells(13, 2, 3, 2),
    Demo: charts.Sources,
    play: plays.playSources,
  },
  {
    slug: "heatmap",
    name: "Heatmap",
    place: cells(13, 4, 3, 2),
    Demo: charts.BusyHours,
    play: plays.playBusyHours,
  },
  {
    slug: "floating-rail",
    zoom: 1.3,
    name: "FloatingRail",
    place: cells(13, 6, 3, 1),
    tone: "quiet",
    Demo: data.Rail,
    play: plays.playRail,
  },
  {
    slug: "accordion",
    zoom: 1.12,
    name: "Accordion",
    place: cells(13, 7, 3, 3),
    Demo: data.Questions,
    play: plays.playQuestions,
  },
  {
    slug: "tag-input",
    name: "TagInput",
    place: cells(13, 0, 3, 1),
    Demo: controls.Skills,
    play: plays.playSkills,
  },
  {
    slug: "otp-input",
    zoom: 1.35,
    name: "OTPInput",
    place: cells(13, 1, 3, 1),
    Demo: controls.Code,
    play: plays.playCode,
  },
];

/**
 * The phone's plane: four columns of 14 rows, each started at a different row. Every tile is two cells wide
 * and keeps a readable size, instead of the wide plane made small.
 */
const PHONE_COLUMNS: [from: number, tiles: [id: string, rows: number][]][] = [
  [
    0,
    [
      ["intro", 2],
      ["wave-bars", 2],
      ["table", 3],
      ["otp-input", 1],
      ["onboarding-checklist", 3],
      ["line-chart", 2],
      ["cta-button", 1],
    ],
  ],
  [
    1,
    [
      ["orbit-gauge", 2],
      ["donut-chart", 3],
      ["tag-input", 1],
      ["switch", 3],
      ["bar-chart", 2],
      ["accordion", 3],
    ],
  ],
  [
    2,
    [
      ["date-range-picker", 3],
      ["password-input", 1],
      ["heatmap", 2],
      ["notification-panel", 3],
      ["scale-rating", 2],
      ["floating-rail", 1],
      ["file-upload", 2],
    ],
  ],
  [
    13,
    [
      ["studio", 3],
      ["dot-matrix", 2],
      ["slide-toggle", 1],
      ["kanban-board", 3],
      ["rating", 1],
      ["ring-stack", 3],
      ["slider", 1],
    ],
  ],
];
const ON_PHONE = new Map(
  PHONE_COLUMNS.flatMap(([from, tiles], column) => {
    let row = from;
    return tiles.map(([id, high]): [string, Placement] => {
      const place = cells(column * 2, row, 2, high, PHONE_ROWS);
      row += high;
      return [id, place];
    });
  }),
);
const places = (id: string, desk: Placement): Places => {
  const phone = ON_PHONE.get(id);
  if (!phone) throw new Error(`"${id}" has no place on the phone's plane`);
  return { desk, phone };
};

/** Every tile's place in both worlds, by id. */
export const PLACES: ReadonlyMap<string, Places> = new Map([
  ["intro", places("intro", INTRO)],
  ["studio", places("studio", STUDIO)],
  ...TILES.map(({ slug, place }): [string, Places] => [slug, places(slug, place)]),
]);
/** The page opens with the introduction in the middle. */
export const START = { desk: centre(INTRO), phone: centre(places("intro", INTRO).phone) };

/**
 * Where a tile is when the page opens, for both worlds: the server cannot know the screen, so the style sheet
 * picks one (`.home-plane > .bento-tile`). camera.ts moves it from there.
 */
export function openingStyle(id: string, order: number): CSSProperties {
  const at = PLACES.get(id);
  if (!at) return {};
  const box = (place: Placement, world: World, from: { x: number; y: number }, name: string) => {
    const { kx, ky } = worldsFrom(place, from, world);
    return {
      [`--${name}-x`]: `${place.x + kx * world.w}px`,
      [`--${name}-y`]: `${place.y + ky * world.h}px`,
      [`--${name}-w`]: `${place.w}px`,
      [`--${name}-h`]: `${place.h}px`,
    };
  };
  return {
    ...box(at.desk, DESK, START.desk, "desk"),
    ...box(at.phone, PHONE, START.phone, "phone"),
    animationDelay: `${order * 38}ms`,
  } as CSSProperties;
}
