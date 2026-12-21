import { Chip } from "diakokit";
import { useState } from "react";

const STATUSES = ["Paid", "Pending", "Refunded", "Failed"];

export default function Filters() {
  const [active, setActive] = useState<string[]>(["Paid"]);
  const toggle = (status: string) =>
    setActive((list) => (list.includes(status) ? list.filter((s) => s !== status) : [...list, status]));
  return (
    <div className="flex flex-col gap-3">
      <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
        {STATUSES.map((status) => (
          <Chip key={status} selected={active.includes(status)} onClick={() => toggle(status)}>
            {status}
          </Chip>
        ))}
      </div>
      <p className="text-body-sm text-muted">
        {active.length ? `Showing: ${active.join(", ")}` : "No filter: showing everything"}
      </p>
    </div>
  );
}
