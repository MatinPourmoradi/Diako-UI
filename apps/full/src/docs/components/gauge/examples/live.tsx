import { Gauge, Slider } from "diakokit";
import { useState } from "react";

export default function Live() {
  const [value, setValue] = useState(55);
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-4">
      <Gauge
        value={value}
        label="CPU load"
        thresholds={{ warning: 70, danger: 90 }}
        formatValue={(v) => `${v}%`}
      />
      <Slider
        aria-label="CPU load"
        value={value}
        onValueChange={(v) => setValue(v as number)}
        className="w-full"
      />
    </div>
  );
}
