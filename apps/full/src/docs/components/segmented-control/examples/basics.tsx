import { SegmentedControl } from "@halo/ui";
import { useState } from "react";

const RANGES = [
  { value: "1d", label: "1D" },
  { value: "1w", label: "1W" },
  { value: "1m", label: "1M" },
  { value: "1y", label: "1Y" },
] as const;

type Range = (typeof RANGES)[number]["value"];

export default function Basics() {
  const [range, setRange] = useState<Range>("1w");
  const [view, setView] = useState("list");
  return (
    <div className="flex flex-col items-start gap-4">
      <SegmentedControl aria-label="Chart range" options={RANGES} value={range} onChange={setRange} />
      <SegmentedControl
        aria-label="Layout"
        plain
        options={[
          { value: "list", label: "List" },
          { value: "grid", label: "Grid" },
        ]}
        value={view}
        onChange={setView}
      />
    </div>
  );
}
