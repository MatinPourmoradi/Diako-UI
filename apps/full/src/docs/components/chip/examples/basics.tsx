import { Chip } from "@halo/ui";
import { useState } from "react";

const STATUSES = ["Paid", "Pending", "Refunded", "Failed"];

export default function Basics() {
  const [active, setActive] = useState<string[]>(["Paid"]);
  const [tags, setTags] = useState(["Design", "Frontend", "Urgent"]);
  const toggle = (status: string) =>
    setActive((list) => (list.includes(status) ? list.filter((s) => s !== status) : [...list, status]));

  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
        {STATUSES.map((status) => (
          <Chip key={status} selected={active.includes(status)} onClick={() => toggle(status)}>
            {status}
          </Chip>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Chip key={tag} onRemove={() => setTags((list) => list.filter((t) => t !== tag))}>
            {tag}
          </Chip>
        ))}
      </div>
    </div>
  );
}
