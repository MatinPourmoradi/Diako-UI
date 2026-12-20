import { Button, useTypeOnce } from "diakokit";
import { useRef, useState } from "react";

const TEXT = "Good morning. Three alerts need a look today.";

function Line({ run }: { run: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useTypeOnce(ref, TEXT, { key: `docs-greeting-${run}` });
  return (
    <p className="m-0 text-body-lg text-primary">
      {/* The hook owns the visible text; assistive tech gets it whole. */}
      <span ref={ref} aria-hidden />
      <span className="sr-only">{TEXT}</span>
    </p>
  );
}

export default function TypeOnce() {
  const [run, setRun] = useState(() => Date.now());
  return (
    <div className="grid gap-4">
      <Line key={run} run={run} />
      <Button variant="secondary" size="sm" className="justify-self-start" onClick={() => setRun(Date.now())}>
        Replay
      </Button>
    </div>
  );
}
