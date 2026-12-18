import { Button, CommandPalette, Kbd, type CommandItem } from "halokit";
import { useState } from "react";

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

export default function Global() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState("nothing yet");

  const item = (id: string, label: string, d: string, extra: Partial<CommandItem> = {}): CommandItem => ({
    id,
    label,
    icon: icon(d),
    onSelect: () => setLast(label),
    ...extra,
  });

  const pages = [
    item("home", "Dashboard", "M4 11l8-7 8 7v9H4z"),
    item("orders", "Orders", "M5 7h14l-1 12H6zM9 7a3 3 0 0 1 6 0", { keywords: ["sales", "purchases"] }),
    item("customers", "Customers", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20a8 8 0 0 1 16 0"),
    item("billing", "Billing", "M3 7h18v10H3zM3 11h18", { keywords: ["invoices", "payments", "plan"] }),
    item("settings", "Settings", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", { shortcut: ["Mod", ","] }),
  ];
  const actions = [
    item("new-order", "Create order", "M12 5v14M5 12h14", { shortcut: ["Mod", "N"] }),
    item(
      "invite",
      "Invite a teammate",
      "M15 19a6 6 0 0 0-12 0M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M16 11h6",
    ),
    item("theme", "Toggle dark mode", "M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"),
  ];

  return (
    <div className="grid justify-items-start gap-3">
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Search… <Kbd keys={["Mod", "K"]} />
      </Button>
      <p className="m-0 text-body-sm text-secondary">Last chosen: {last}</p>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        recent={[...pages.slice(1, 2), ...actions.slice(0, 1)].map((i) => ({ ...i, id: `recent-${i.id}` }))}
        groups={[
          { label: "Pages", items: pages },
          { label: "Actions", items: actions },
        ]}
      />
    </div>
  );
}
