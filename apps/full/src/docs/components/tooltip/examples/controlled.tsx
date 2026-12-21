import { Button, Switch, Tooltip } from "diakokit";
import { useState } from "react";

export default function Controlled() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-8 py-6">
      <Tooltip content="Export the table as CSV" open={open} onOpenChange={setOpen} arrow>
        <Button variant="secondary">Export</Button>
      </Tooltip>
      <Switch checked={open} onCheckedChange={setOpen} label="Show tooltip" />
    </div>
  );
}
