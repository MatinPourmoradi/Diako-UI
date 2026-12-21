import { Slider } from "diakokit";
import { useState } from "react";

const ROWS = [
  { size: "sm", tone: "ink" },
  { size: "md", tone: "brand" },
  { size: "lg", tone: "success" },
] as const;

export default function SizesTones() {
  const [value, setValue] = useState(60);
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      {ROWS.map((row) => (
        <Slider
          key={row.size}
          size={row.size}
          tone={row.tone}
          label={`${row.size} · ${row.tone}`}
          aria-label={`${row.size} slider`}
          value={value}
          onValueChange={(next) => setValue(next as number)}
        />
      ))}
    </div>
  );
}
