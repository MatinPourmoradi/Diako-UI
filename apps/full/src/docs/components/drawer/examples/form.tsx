import { Button, Checkbox, Drawer, FormField, Select } from "diakokit";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";

const SORTS = [
  { value: "new", label: "Newest first" },
  { value: "amount", label: "Highest amount" },
];

export default function Form() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" leadingIcon={<SlidersHorizontal />} onClick={() => setOpen(true)}>
        Filters
      </Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        backdrop="blur"
        dismissable={false}
        title="Filters"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Reset
            </Button>
            <Button onClick={() => setOpen(false)}>Apply</Button>
          </>
        }
      >
        <FormField label="Sort">
          <Select options={SORTS} defaultValue="new" />
        </FormField>
        <div className="flex flex-col gap-2">
          <Checkbox defaultChecked label="Paid" />
          <Checkbox label="Pending" />
          <Checkbox label="Refunded" />
        </div>
      </Drawer>
    </>
  );
}
