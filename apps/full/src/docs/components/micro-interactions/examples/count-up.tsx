import { Button, useCountUp } from "diakokit";
import { useRef, useState } from "react";

export default function CountUp() {
  const [value, setValue] = useState(12480);
  const ref = useRef<HTMLSpanElement>(null);
  useCountUp(ref, value, { format: (v) => Math.round(v).toLocaleString("en") });
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="grid">
        <span className="text-caption text-muted">Active users</span>
        {/* The hook owns the text: render the element empty. */}
        <span ref={ref} className="text-stat text-primary tabular-nums" />
      </div>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setValue(5000 + Math.round(Math.random() * 20000))}
      >
        New value
      </Button>
    </div>
  );
}
