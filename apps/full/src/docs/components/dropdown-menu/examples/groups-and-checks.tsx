import { Button, DropdownMenu } from "diakokit";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const COLUMNS = ["Customer", "Amount", "Status", "Due date"];

export default function GroupsAndChecks() {
  const [shown, setShown] = useState(["Customer", "Amount", "Status"]);
  const toggle = (column: string) =>
    setShown((list) => (list.includes(column) ? list.filter((c) => c !== column) : [...list, column]));

  return (
    <DropdownMenu
      align="start"
      trigger={
        <Button variant="secondary" trailingIcon={<ChevronDown />}>
          View
        </Button>
      }
      items={[
        { type: "label", label: "Columns" },
        ...COLUMNS.map((column) => ({
          label: column,
          checked: shown.includes(column),
          onSelect: () => toggle(column),
        })),
        { type: "separator" },
        { type: "label", label: "Density" },
        { label: "Compact", disabled: true },
        { label: "Comfortable" },
      ]}
    />
  );
}
