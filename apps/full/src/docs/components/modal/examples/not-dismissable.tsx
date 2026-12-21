import { Button, FormField, Modal, Textarea } from "diakokit";
import { useState } from "react";

export default function NotDismissable() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Write a note</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        dismissable={false}
        title="New note"
        description="Click outside: the dialog stays."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Discard
            </Button>
            <Button onClick={() => setOpen(false)}>Save note</Button>
          </>
        }
      >
        <FormField label="Note">
          <Textarea autoGrow placeholder="Start typing…" />
        </FormField>
      </Modal>
    </>
  );
}
