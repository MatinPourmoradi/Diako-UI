import { Rating } from "diakokit";
import { useState } from "react";

const ROWS = [
  { size: "sm", tone: "ink" },
  { size: "md", tone: "amber" },
  { size: "lg", tone: "brand" },
] as const;

export default function SizesTones() {
  const [value, setValue] = useState(4);
  return (
    <div className="flex flex-col gap-3">
      {ROWS.map((row) => (
        <Rating
          key={row.size}
          size={row.size}
          tone={row.tone}
          value={value}
          onValueChange={setValue}
          aria-label={`Rating, ${row.size}`}
        />
      ))}
    </div>
  );
}
