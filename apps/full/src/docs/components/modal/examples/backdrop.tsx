import { Button, Modal } from "diakokit";
import { useState } from "react";

const BACKDROPS = ["opaque", "blur", "transparent"] as const;

export default function Backdrop() {
  const [open, setOpen] = useState<(typeof BACKDROPS)[number] | null>(null);
  return (
    <>
      {BACKDROPS.map((backdrop) => (
        <Button key={backdrop} variant="secondary" onClick={() => setOpen(backdrop)}>
          {backdrop}
        </Button>
      ))}
      <Modal
        open={open !== null}
        onOpenChange={(next) => !next && setOpen(null)}
        backdrop={open ?? "opaque"}
        size="sm"
        title={`${open ?? "opaque"} backdrop`}
      >
        Look at the page behind the dialog.
      </Modal>
    </>
  );
}
