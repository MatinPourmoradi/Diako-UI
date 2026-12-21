import { Button, Modal } from "diakokit";
import { CircleCheck } from "lucide-react";
import { useState } from "react";

export default function CustomFooter() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="brand" onClick={() => setOpen(true)}>
        Complete payment
      </Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        hideClose
        size="sm"
        title="Payment received"
        footer={
          <Button block onClick={() => setOpen(false)}>
            Back to orders
          </Button>
        }
      >
        <div className="flex flex-col items-center gap-3 py-2 text-center">
          <CircleCheck className="size-12 stroke-[1.5] text-success-ink" />
          <p className="text-body text-secondary">
            Order #1042 is paid. A receipt is on its way to your inbox.
          </p>
        </div>
      </Modal>
    </>
  );
}
