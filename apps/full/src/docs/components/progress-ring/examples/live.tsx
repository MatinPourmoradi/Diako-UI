import { Button, ProgressRing } from "diakokit";
import { useState } from "react";

export default function Live() {
  const [value, setValue] = useState(35);
  return (
    <div className="flex flex-wrap items-center gap-8">
      <ProgressRing size="lg" value={value} aria-label="Profile complete" />
      <ProgressRing
        size="lg"
        tone="success"
        value={value}
        label={`${Math.round(value / 20)}/5`}
        aria-label="Steps done"
      />
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setValue((n) => Math.max(0, n - 15))}>
          −15
        </Button>
        <Button size="sm" onClick={() => setValue((n) => Math.min(100, n + 15))}>
          +15
        </Button>
      </div>
    </div>
  );
}
