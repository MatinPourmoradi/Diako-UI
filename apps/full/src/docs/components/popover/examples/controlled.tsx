import { Button, Checkbox, Popover, PopoverActions } from "diakokit";
import { Filter } from "lucide-react";
import { useState } from "react";

const STATUSES = ["Paid", "Pending", "Failed"];

export default function Controlled() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string[]>(["Paid"]);
  const [applied, setApplied] = useState<string[]>(["Paid"]);
  return (
    <div className="flex flex-col items-start gap-3">
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (next) setDraft(applied);
        }}
        title="Filter by status"
        trigger={
          <Button variant="secondary" leadingIcon={<Filter />}>
            Status ({applied.length})
          </Button>
        }
      >
        <div className="flex flex-col gap-2">
          {STATUSES.map((status) => (
            <Checkbox
              key={status}
              label={status}
              checked={draft.includes(status)}
              onCheckedChange={(on) =>
                setDraft((list) => (on ? [...list, status] : list.filter((item) => item !== status)))
              }
            />
          ))}
        </div>
        <PopoverActions>
          <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setApplied(draft);
              setOpen(false);
            }}
          >
            Apply
          </Button>
        </PopoverActions>
      </Popover>
      <p className="text-body-sm text-muted">Showing: {applied.join(", ") || "nothing"}</p>
    </div>
  );
}
