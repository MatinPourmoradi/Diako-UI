import { OrbitGauge, Slider } from "diakokit";
import { useState } from "react";

export default function Live() {
  const [value, setValue] = useState(64);
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-4">
      <OrbitGauge value={value} display={`${value}%`} label="Quota used" />
      <Slider
        aria-label="Quota used"
        value={value}
        onValueChange={(v) => setValue(v as number)}
        className="w-full"
      />
    </div>
  );
}
