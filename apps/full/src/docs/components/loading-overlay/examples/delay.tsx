import { Button, Card, LoadingOverlay } from "diakokit";
import { useState } from "react";

export default function Delay() {
  const [loading, setLoading] = useState(false);
  const run = (ms: number) => {
    setLoading(true);
    setTimeout(() => setLoading(false), ms);
  };
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => run(200)}>
          Fast (200 ms)
        </Button>
        <Button size="sm" onClick={() => run(2000)}>
          Slow (2 s)
        </Button>
      </div>
      <LoadingOverlay loading={loading} label="Refreshing" delay={300}>
        <Card title="Revenue" description="Updated just now">
          <p className="text-stat-sm">$48,210</p>
        </Card>
      </LoadingOverlay>
    </div>
  );
}
