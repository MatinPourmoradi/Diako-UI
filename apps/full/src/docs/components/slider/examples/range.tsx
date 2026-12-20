import { Slider } from "diakokit";
import { useState } from "react";

export default function Range() {
  const [price, setPrice] = useState<number | [number, number]>([20, 70]);
  return (
    <div className="w-full max-w-sm">
      {/* Drag either thumb: the value bubble shows while dragging or focused. */}
      <Slider
        label="Session length"
        aria-label="Session length"
        thumbLabels={["Minimum", "Maximum"]}
        value={price}
        onValueChange={setPrice}
        min={0}
        max={120}
        step={5}
        tone="ink"
        formatValue={(v) => `${v} min`}
        showScale
      />
    </div>
  );
}
