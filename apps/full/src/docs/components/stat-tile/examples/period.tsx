import { Badge, StatTile } from "diakokit";
import { Activity } from "lucide-react";
import { useState } from "react";

const PERIODS = [
  { value: "day", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
];
const DATA: Record<string, { runs: number; change: string }> = {
  day: { runs: 212, change: "+3%" },
  week: { runs: 1395, change: "+12%" },
  month: { runs: 5820, change: "+8%" },
};

export default function Period() {
  const [period, setPeriod] = useState("week");
  const data = DATA[period] ?? { runs: 0, change: "" };
  return (
    <StatTile
      className="w-full max-w-sm"
      icon={<Activity />}
      label="Authorized runs"
      figure={{ value: data.runs, size: "xl", animate: true }}
      period={{ value: period, options: PERIODS, onChange: setPeriod }}
      footer={<Badge tone="up">{data.change}</Badge>}
    />
  );
}
