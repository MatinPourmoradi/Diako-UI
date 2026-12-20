import { ChartCard } from "diakokit";
import { AlertTriangle, ShieldCheck, Zap } from "lucide-react";
import { useState } from "react";

const days = Array.from({ length: 30 }, (_, i) => new Date(2025, 5, i + 1));
const wave = (base: number, amp: number, phase: number) =>
  days.map((x, i) => ({ x, y: Math.round(base + amp * Math.sin(i / 3 + phase) + i * 2) }));

const series = [
  { id: "authorized", label: "Authorized", icon: <ShieldCheck />, data: wave(120, 30, 0) },
  { id: "protected", label: "Protected", icon: <ShieldCheck />, data: wave(95, 20, 1.5) },
  { id: "alerts", label: "Alerts", icon: <AlertTriangle />, data: wave(40, 12, 3) },
];

export default function Runs() {
  const [range, setRange] = useState("1M");
  return (
    <ChartCard
      aria-label="Authorized runs per day in June: rising from about 120 to 180, with a dip mid-month"
      stats={[
        {
          label: "Authorized",
          value: 1395,
          delta: { value: "+33%", direction: "up", "aria-label": "up 33%" },
        },
        {
          label: "Protected",
          value: 1258,
          delta: { value: "+15%", direction: "up", "aria-label": "up 15%" },
        },
        {
          label: "Alerts",
          value: 62,
          delta: { value: "−22%", direction: "down", "aria-label": "down 22%" },
        },
      ]}
      headline={{ value: "1,395", caption: "Authorized this month" }}
      series={series}
      focusedSeriesId="authorized"
      markers={[
        { x: days[4] ?? 0, icon: <AlertTriangle />, tone: "brand", label: "Policy change" },
        { x: days[18] ?? 0, icon: <Zap />, label: "Deploy" },
      ]}
      ranges={["1D", "1W", "1M", "1Y", "MAX"]}
      range={range}
      onRangeChange={setRange}
    />
  );
}
