import { Button, ConfirmDialog, useToast } from "diakokit";
import { useState } from "react";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Tones() {
  const [dialog, setDialog] = useState<"delete" | "discard" | "workspace" | null>(null);
  const toast = useToast();
  const close = (open: boolean) => !open && setDialog(null);

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="danger" onClick={() => setDialog("delete")}>
        Delete 3 invoices
      </Button>
      <Button variant="secondary" onClick={() => setDialog("discard")}>
        Discard changes
      </Button>
      <Button variant="secondary" onClick={() => setDialog("workspace")}>
        Delete workspace
      </Button>

      <ConfirmDialog
        open={dialog === "delete"}
        onOpenChange={close}
        title="Delete 3 invoices?"
        description="They are removed for everyone. This can't be undone."
        confirmLabel="Delete"
        onConfirm={async () => {
          await wait(1200);
          toast.show({ status: "success", title: "3 invoices deleted" });
        }}
      />
      <ConfirmDialog
        open={dialog === "discard"}
        onOpenChange={close}
        tone="warning"
        title="Discard unsaved changes?"
        description="Your edits to this customer will be lost."
        confirmLabel="Discard"
        cancelLabel="Keep editing"
        onConfirm={() => void toast.show({ title: "Changes discarded" })}
      />
      <ConfirmDialog
        open={dialog === "workspace"}
        onOpenChange={close}
        title="Delete the Acme workspace?"
        description="All projects, members and invoices go with it."
        confirmLabel="Delete workspace"
        confirmText="acme"
        onConfirm={() => void toast.show({ title: "Workspace deleted" })}
      />
    </div>
  );
}
