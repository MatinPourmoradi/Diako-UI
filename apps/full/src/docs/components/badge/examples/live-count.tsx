import { Badge, Button } from "diakokit";
import { useState } from "react";

export default function LiveCount() {
  const [count, setCount] = useState(3);
  const [delta, setDelta] = useState(12);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="inline-flex items-center gap-2 text-body">
        Inbox
        <Badge tone="brand" key={count}>
          {count}
        </Badge>
      </span>
      <Button size="sm" variant="secondary" onClick={() => setCount((n) => n + 1)}>
        New message
      </Button>
      <span className="inline-flex items-center gap-2 text-body">
        Revenue
        <Badge tone={delta >= 0 ? "up" : "down"}>{`${delta >= 0 ? "+" : "−"}${Math.abs(delta)}%`}</Badge>
      </span>
      <Button size="sm" variant="ghost" onClick={() => setDelta(Math.round(Math.random() * 40 - 20))}>
        New period
      </Button>
    </div>
  );
}
