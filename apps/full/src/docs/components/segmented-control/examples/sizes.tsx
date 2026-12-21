import { SegmentedControl } from "diakokit";
import { useState } from "react";

const RANGES = [
  { value: "1d", label: "1D" },
  { value: "1w", label: "1W" },
  { value: "1m", label: "1M" },
  { value: "1y", label: "1Y" },
] as const;

export default function Sizes() {
  const [range, setRange] = useState<(typeof RANGES)[number]["value"]>("1w");
  return (
    <div className="flex flex-col items-start gap-3">
      <SegmentedControl aria-label="Range, small" options={RANGES} value={range} onChange={setRange} />
      <SegmentedControl
        aria-label="Range, medium"
        size="md"
        options={RANGES}
        value={range}
        onChange={setRange}
      />
      <SegmentedControl
        aria-label="Range, large"
        size="lg"
        options={RANGES}
        value={range}
        onChange={setRange}
      />
    </div>
  );
}
