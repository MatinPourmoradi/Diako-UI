import { Button, Modal } from "diakokit";
import { useState } from "react";

const PLACEMENTS = ["top", "center", "bottom"] as const;

export default function Placement() {
  const [open, setOpen] = useState<(typeof PLACEMENTS)[number] | null>(null);
  return (
    <>
      {PLACEMENTS.map((placement) => (
        <Button key={placement} variant="secondary" onClick={() => setOpen(placement)}>
          {placement}
        </Button>
      ))}
      <Modal
        open={open !== null}
        onOpenChange={(next) => !next && setOpen(null)}
        placement={open ?? "center"}
        size="sm"
        title={`Placed at the ${open ?? "center"}`}
        footer={<Button onClick={() => setOpen(null)}>Got it</Button>}
      >
        The dialog keeps its size; only where it sits changes.
      </Modal>
    </>
  );
}
