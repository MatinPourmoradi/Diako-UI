import { BottomSheet, Button, FormField, Input } from "diakokit";
import { useState } from "react";

export default function Form() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Add note</Button>
      <BottomSheet open={open} onOpenChange={setOpen} title="New note">
        <div className="flex flex-col gap-4 p-1">
          <FormField label="Title">
            <Input placeholder="Call the supplier" />
          </FormField>
          <Button block onClick={() => setOpen(false)}>
            Save
          </Button>
        </div>
      </BottomSheet>
    </>
  );
}
