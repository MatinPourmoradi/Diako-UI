import { Button, Progress } from "diakokit";
import { useEffect, useState } from "react";

export default function Live() {
  const [value, setValue] = useState(0);
  const [running, setRunning] = useState(true);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setValue((current) => {
        const next = Math.min(100, current + Math.round(Math.random() * 12 + 3));
        if (next === 100) setRunning(false);
        return next;
      });
    }, 400);
    return () => clearInterval(timer);
  }, [running]);
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Progress value={value} tone={value === 100 ? "success" : "brand"} label="report-q3.pdf" showValue />
      <Button
        size="sm"
        variant="secondary"
        className="self-start"
        disabled={running}
        onClick={() => {
          setValue(0);
          setRunning(true);
        }}
      >
        Upload again
      </Button>
    </div>
  );
}
