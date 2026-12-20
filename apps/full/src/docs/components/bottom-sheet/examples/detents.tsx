import { BottomSheet, Button, Checkbox } from "diakokit";
import { useState } from "react";

const STATUSES = ["Pending", "Paid", "Shipped", "Delivered", "Refunded", "Cancelled"];

export default function Detents() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="soft" onClick={() => setOpen(true)}>
        Filters
      </Button>
      <BottomSheet open={open} onOpenChange={setOpen} title="Filter orders" detents={["half", "full"]}>
        <p className="text-body-sm text-secondary">Drag up for the full height, down to close.</p>
        {STATUSES.map((status) => (
          <Checkbox key={status} label={status} className="min-h-(--touch-min)" />
        ))}
        <Button className="mt-2" onClick={() => setOpen(false)}>
          Show results
        </Button>
      </BottomSheet>
    </>
  );
}
