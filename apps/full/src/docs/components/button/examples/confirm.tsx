import { Button, ConfirmDialog, useToast } from "diakokit";
import { Trash2 } from "lucide-react";
import { useState } from "react";

export default function Confirm() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="danger" leadingIcon={<Trash2 />} onClick={() => setOpen(true)}>
        Delete project
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        tone="danger"
        title="Delete this project?"
        description="Its reports and members are removed. This cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => {
          setOpen(false);
          toast.show({ title: "Project deleted" });
        }}
      />
    </>
  );
}
