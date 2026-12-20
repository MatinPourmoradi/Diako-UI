import { Button, FormField, Input, Modal, useToast } from "diakokit";
import { useState, type FormEvent } from "react";

export default function EditForm() {
  const [open, setOpen] = useState(false);
  const toast = useToast();
  const save = (event: FormEvent) => {
    event.preventDefault();
    setOpen(false);
    toast.show({ status: "success", title: "Customer updated" });
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>Edit customer</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Edit customer"
        description="Changes apply to every open invoice."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="edit-customer">
              Save changes
            </Button>
          </>
        }
      >
        <form id="edit-customer" onSubmit={save} className="grid gap-4">
          <FormField label="Name">
            <Input defaultValue="Sara Ahmadi" />
          </FormField>
          <FormField label="Email">
            <Input type="email" dir="ltr" defaultValue="sara@example.com" />
          </FormField>
        </form>
      </Modal>
    </>
  );
}
