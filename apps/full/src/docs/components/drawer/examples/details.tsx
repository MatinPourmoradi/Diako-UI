import { Badge, Button, Divider, Drawer, type DrawerProps } from "diakokit";
import { useState } from "react";

type Side = NonNullable<DrawerProps["side"]>;

const SIDES: { side: Side; label: string }[] = [
  { side: "end", label: "End" },
  { side: "start", label: "Start" },
  { side: "top", label: "Top" },
  { side: "bottom", label: "Bottom" },
];

const ROWS = [
  ["Customer", "Sara Ahmadi"],
  ["Amount", "$1,240.00"],
  ["Issued", "12 Nov 2026"],
  ["Due", "26 Nov 2026"],
] as const;

export default function Details() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<Side>("end");
  const show = (next: Side) => {
    setSide(next);
    setOpen(true);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {SIDES.map((item) => (
        <Button
          key={item.side}
          variant={item.side === "end" ? "primary" : "secondary"}
          onClick={() => show(item.side)}
        >
          {item.label}
        </Button>
      ))}
      <Drawer
        open={open}
        onOpenChange={setOpen}
        side={side}
        title="Invoice INV-2041"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Close
            </Button>
            <Button onClick={() => setOpen(false)}>Send reminder</Button>
          </>
        }
      >
        <Badge tone="warning" className="justify-self-start">
          Pending
        </Badge>
        <dl className="grid gap-3">
          {ROWS.map(([term, value]) => (
            <div key={term} className="flex justify-between gap-4 text-body-sm">
              <dt className="text-secondary">{term}</dt>
              <dd className="text-primary">{value}</dd>
            </div>
          ))}
        </dl>
        <Divider />
        <p className="text-body-sm text-secondary">
          The body scrolls on its own; the header and footer stay put. Swipe toward the edge to dismiss on
          touch screens.
        </p>
      </Drawer>
    </div>
  );
}
