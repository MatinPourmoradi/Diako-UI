import { Button, CommandPalette, useToast } from "diakokit";
import { CreditCard, FileText, Settings, Users } from "lucide-react";
import { useState } from "react";

export default function Recent() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const go = (label: string) => () => {
    setOpen(false);
    toast.show({ title: `Opened ${label}` });
  };
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open palette
      </Button>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        hotkey={false}
        recent={[{ id: "r1", label: "Q3 report", icon: <FileText />, onSelect: go("Q3 report") }]}
        groups={[
          {
            label: "Pages",
            items: [
              {
                id: "billing",
                label: "Billing",
                icon: <CreditCard />,
                keywords: ["money", "invoice"],
                onSelect: go("Billing"),
              },
              {
                id: "members",
                label: "Members",
                icon: <Users />,
                keywords: ["people", "team"],
                onSelect: go("Members"),
              },
              {
                id: "settings",
                label: "Settings",
                icon: <Settings />,
                shortcut: ["Mod", ","],
                onSelect: go("Settings"),
              },
            ],
          },
        ]}
      />
    </>
  );
}
