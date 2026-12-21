import { BarChart, Button, SegmentedControl } from "diakokit";
import { useState } from "react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const random = () => MONTHS.map(() => Math.round(20 + Math.random() * 80));

export default function Live() {
  const [layout, setLayout] = useState<"grouped" | "stacked">("grouped");
  const [data, setData] = useState(() => ({ pro: random(), team: random() }));
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <SegmentedControl
          aria-label="Layout"
          value={layout}
          onChange={setLayout}
          options={[
            { value: "grouped", label: "Grouped" },
            { value: "stacked", label: "Stacked" },
          ]}
        />
        <Button size="sm" variant="secondary" onClick={() => setData({ pro: random(), team: random() })}>
          Shuffle data
        </Button>
      </div>
      <BarChart
        aria-label="Signups by plan"
        layout={layout}
        categories={MONTHS}
        series={[
          { id: "pro", label: "Pro", data: data.pro },
          { id: "team", label: "Team", data: data.team },
        ]}
      />
    </div>
  );
}
