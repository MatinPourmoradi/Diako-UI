import { Button, ProgressRing } from "diakokit";
import { useState } from "react";

export default function Sizes() {
  const [value, setValue] = useState(64);
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-6">
        <ProgressRing size="sm" value={value} aria-label="Quota used" />
        <ProgressRing value={value} tone="ink" aria-label="Coverage" />
        <ProgressRing size="lg" value={value} tone="success" aria-label="Score" />
        <ProgressRing size="lg" value={92} tone="danger" aria-label="Disk used" />
        <ProgressRing aria-label="Loading report" />
      </div>
      <Button
        size="sm"
        variant="secondary"
        className="justify-self-start"
        onClick={() => setValue(Math.round(Math.random() * 100))}
      >
        New value
      </Button>
    </div>
  );
}
