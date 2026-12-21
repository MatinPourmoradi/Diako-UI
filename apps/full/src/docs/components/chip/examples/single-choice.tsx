import { Chip } from "diakokit";
import { useState } from "react";

const RANGES = ["24 hours", "7 days", "30 days", "12 months"];

export default function SingleChoice() {
  const [range, setRange] = useState("7 days");
  return (
    <div role="group" aria-label="Range" className="flex flex-wrap gap-2">
      {RANGES.map((item) => (
        <Chip key={item} size="sm" selected={item === range} onClick={() => setRange(item)}>
          {item}
        </Chip>
      ))}
    </div>
  );
}
