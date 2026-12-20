import { Button, FormField, Input, Popover, PopoverActions, PopoverClose, PopoverText } from "diakokit";
import { Pencil } from "lucide-react";
import { useState } from "react";

export default function QuickEdit() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Reception PC");

  return (
    <div className="flex items-center gap-3">
      <span className="text-body text-primary">{name}</span>
      <Popover
        title="Rename device"
        open={open}
        onOpenChange={setOpen}
        trigger={
          <Button variant="soft" size="sm" leadingIcon={<Pencil />}>
            Rename
          </Button>
        }
      >
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            const value = new FormData(event.currentTarget).get("name");
            if (typeof value === "string" && value.trim()) setName(value.trim());
            setOpen(false);
          }}
        >
          <PopoverText>The new name shows everywhere this device appears.</PopoverText>
          <FormField label="Name">
            <Input name="name" defaultValue={name} autoFocus />
          </FormField>
          <PopoverActions>
            <PopoverClose render={<Button variant="ghost" size="sm" />}>Cancel</PopoverClose>
            <Button type="submit" size="sm">
              Save
            </Button>
          </PopoverActions>
        </form>
      </Popover>
    </div>
  );
}
