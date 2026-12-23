import {
  BarChart,
  DonutChart,
  DotMatrix,
  Heatmap,
  LineChart,
  OrbitGauge,
  RingStack,
  SegmentedControl,
  WaveBars,
} from "diakokit";
import { useState } from "react";
import { Frame } from "./frame.tsx";
import { HOURS } from "./shared.ts";

const REVENUE = {
  week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    now: [4200, 5100, 4700, 6300, 7200, 8100, 7600],
    before: [3900, 4200, 4500, 5200, 5600, 6400, 6100],
  },
  year: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    now: [31000, 34500, 33800, 41200, 46800, 45100, 52300, 58900, 57200, 64800, 71500, 79200],
    before: [28400, 29100, 31500, 33000, 36800, 38200, 41900, 43500, 46100, 48700, 52600, 57300],
  },
};
type Period = keyof typeof REVENUE;
const PERIODS: { value: Period; label: string }[] = [
  { value: "week", label: "Week" },
  { value: "year", label: "Year" },
];
const dollars = (value: number) => `$${value.toLocaleString("en-US")}`;

export function Revenue() {
  const [period, setPeriod] = useState<Period>("year");
  const { labels, now, before } = REVENUE[period];
  return (
    <Frame
      title="Revenue"
      end={<SegmentedControl aria-label="Period" options={PERIODS} value={period} onChange={setPeriod} />}
    >
      <LineChart
        key={period}
        aria-label="Revenue compared with the period before"
        labels={labels}
        formatValue={dollars}
        series={[
          { id: "now", label: "This period", data: now },
          { id: "before", label: "Period before", data: before, dashed: true },
        ]}
      />
    </Frame>
  );
}

export function Goals() {
  return (
    <Frame title="Team goals">
      <RingStack
        aria-label="Sales 92%, support 78%, hiring 64%"
        center={
          <>
            <b className="text-stat-sm text-primary">78%</b>
            on track
          </>
        }
        rings={[
          { label: "Sales", value: 92, display: "92%" },
          { label: "Support", value: 78, display: "78%" },
          { label: "Hiring", value: 64, display: "64%" },
        ]}
      />
    </Frame>
  );
}

export function Orbit() {
  const [value, setValue] = useState(72);
  return (
    <button
      type="button"
      aria-label="Free some storage"
      onClick={() => setValue((current) => (current === 72 ? 38 : 72))}
      className="grid flex-1 place-items-center rounded-tile outline-none focus-visible:shadow-focus"
    >
      <OrbitGauge value={value} display={`${value}%`} label="Storage" />
    </button>
  );
}

const SIGN_INS = [
  0.32, 0.45, 0.4, 0.62, 0.55, 0.7, 0.48, 0.36, 0.58, 0.8, 0.92, 0.74, 0.66, 0.5, 0.42, 0.6, 0.78, 0.85, 0.7,
  0.52, 0.44, 0.38, 0.5, 0.64,
];

/** The highlight follows the pointer along the bars. */
export function SignIns() {
  const [centre, setCentre] = useState(10);
  return (
    <Frame title="Sign-ins this month">
      <div
        data-bars
        dir="ltr"
        className="flex min-h-0 flex-1 flex-col"
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          setCentre(Math.round(((event.clientX - box.left) / box.width) * (SIGN_INS.length - 1)));
        }}
      >
        <WaveBars
          data={SIGN_INS}
          highlight={{ from: Math.max(0, centre - 1), to: Math.min(SIGN_INS.length - 1, centre + 1) }}
          aria-label="Daily sign-ins, highest on day 11"
        />
      </div>
    </Frame>
  );
}

const LAYOUTS = [
  { value: "grouped", label: "Side by side" },
  { value: "stacked", label: "Stacked" },
] as const;

export function Channels() {
  const [layout, setLayout] = useState<"grouped" | "stacked">("grouped");
  return (
    <Frame
      title="Orders by channel"
      end={
        <SegmentedControl aria-label="Layout" options={[...LAYOUTS]} value={layout} onChange={setLayout} />
      }
    >
      <BarChart
        layout={layout}
        height={150}
        aria-label="Orders by channel, highest in the fourth quarter"
        categories={["Q1", "Q2", "Q3", "Q4"]}
        series={[
          { id: "web", label: "Web", data: [420, 480, 510, 640] },
          { id: "app", label: "App", data: [210, 290, 380, 470] },
        ]}
      />
    </Frame>
  );
}

export function Sources() {
  return (
    <Frame title="Where people come from">
      <DonutChart
        size="small"
        aria-label="Visits by source, search leads"
        total="12,480"
        totalLabel="Visits"
        parts={[
          { id: "search", label: "Search", value: 5200 },
          { id: "direct", label: "Direct", value: 3400 },
          { id: "social", label: "Social", value: 2300 },
          { id: "email", label: "Email", value: 1580 },
        ]}
      />
    </Frame>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const ACTIVITY = DAYS.map((_, row) =>
  HOURS.map((__, column) => Math.max(0, Math.round(9 * Math.sin((column + row) / 3.2) + row * 1.2 + 2))),
);

export function BusyHours() {
  return (
    <Frame title="Busiest hours">
      <Heatmap rows={DAYS} columns={HOURS} values={ACTIVITY} aria-label="Visits by weekday and hour" />
    </Frame>
  );
}

export function Cycle() {
  const [day, setDay] = useState(12);
  return (
    <Frame title={`Day ${day} of 30`}>
      <button
        type="button"
        aria-label="Next day"
        onClick={() => setDay((current) => (current % 30) + 1)}
        className="flex flex-1 flex-col rounded-item outline-none focus-visible:shadow-focus"
      >
        <DotMatrix
          total={30}
          filled={day - 1}
          current={day}
          aria-label={`Day ${day} of 30 in the billing cycle`}
        />
      </button>
    </Frame>
  );
}
