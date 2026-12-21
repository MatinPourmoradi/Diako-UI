import { Slider } from "diakokit";
import { useState } from "react";

const MARKS = [0, 25, 50, 75, 100].map((value) => ({ value, label: `${value}%` }));

export default function Marks() {
  const [value, setValue] = useState(50);
  return (
    <div className="w-full max-w-md">
      <Slider
        label="Discount"
        aria-label="Discount"
        step={25}
        marks={MARKS}
        formatValue={(v) => `${v}%`}
        value={value}
        onValueChange={(next) => setValue(next as number)}
      />
    </div>
  );
}
