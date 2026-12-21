import { Button, DropdownMenu, useToast } from "diakokit";
import { ChevronDown, FileText, Globe, Lock } from "lucide-react";

export default function Descriptions() {
  const toast = useToast();
  const pick = (title: string) => () => toast.show({ title });
  return (
    <DropdownMenu
      trigger={
        <Button variant="secondary" trailingIcon={<ChevronDown />}>
          Share
        </Button>
      }
      items={[
        {
          label: "Public link",
          description: "Anyone with the link can view",
          icon: <Globe />,
          onSelect: pick("Public link copied"),
        },
        {
          label: "Team only",
          description: "Only members of Northwind",
          icon: <Lock />,
          onSelect: pick("Shared with team"),
        },
        { type: "separator" },
        {
          label: "Export as PDF",
          description: "A snapshot of today",
          icon: <FileText />,
          shortcut: "⌘P",
          onSelect: pick("Exporting…"),
        },
      ]}
    />
  );
}
