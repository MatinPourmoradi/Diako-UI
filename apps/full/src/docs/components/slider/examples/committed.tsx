import { Slider } from "diakokit";
import { useState } from "react";

export default function Committed() {
  const [value, setValue] = useState(30);
  const [saved, setSaved] = useState(30);
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Slider
        label="Daily budget"
        aria-label="Daily budget"
        max={200}
        formatValue={(v) => `$${v}`}
        value={value}
        onValueChange={(next) => setValue(next as number)}
        onValueCommitted={(next) => setSaved(next as number)}
      />
      <p className="text-body-sm text-muted">Saved to the server: ${saved}</p>
    </div>
  );
}
