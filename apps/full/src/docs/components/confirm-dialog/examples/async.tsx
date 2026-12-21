import { Button, ConfirmDialog, useToast } from "diakokit";
import { useState } from "react";

export default function Async() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Publish changes
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        tone="brand"
        title="Publish to all users?"
        description="The new pricing page goes live right away."
        confirmLabel="Publish"
        onConfirm={async () => {
          await new Promise((resolve) => setTimeout(resolve, 1500));
          setOpen(false);
          toast.show({ status: "success", title: "Published" });
        }}
      />
    </>
  );
}
