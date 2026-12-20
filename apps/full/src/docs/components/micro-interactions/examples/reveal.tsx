import { Button, useReveal } from "diakokit";
import { useRef, useState } from "react";

function Tiles() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return (
    <div ref={ref} data-reveal="pending" className="grid w-full grid-cols-3 gap-3">
      {["Revenue", "Orders", "Visitors", "Refunds", "Churn", "NPS"].map((label) => (
        <div
          key={label}
          className="rounded-card border border-subtle bg-surface p-4 text-label text-secondary"
        >
          {label}
        </div>
      ))}
    </div>
  );
}

export default function Reveal() {
  const [run, setRun] = useState(0);
  return (
    <div className="grid w-full max-w-lg gap-4">
      <Tiles key={run} />
      <Button
        variant="secondary"
        size="sm"
        className="justify-self-start"
        onClick={() => setRun((r) => r + 1)}
      >
        Replay
      </Button>
    </div>
  );
}
