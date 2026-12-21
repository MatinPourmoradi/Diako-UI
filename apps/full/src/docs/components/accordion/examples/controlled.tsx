import { Accordion, AccordionItem, Button } from "diakokit";
import { useState } from "react";

const IDS = ["shipping", "returns", "warranty"];

export default function Controlled() {
  const [open, setOpen] = useState<string[]>(["shipping"]);
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setOpen(IDS)}>
          Expand all
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setOpen([])}>
          Collapse all
        </Button>
      </div>
      <Accordion type="multiple" value={open} onValueChange={setOpen}>
        <AccordionItem value="shipping" title="Shipping">
          Orders ship within two working days.
        </AccordionItem>
        <AccordionItem value="returns" title="Returns">
          Return anything within 30 days, unopened.
        </AccordionItem>
        <AccordionItem value="warranty" title="Warranty">
          Two years on every device.
        </AccordionItem>
      </Accordion>
    </div>
  );
}
