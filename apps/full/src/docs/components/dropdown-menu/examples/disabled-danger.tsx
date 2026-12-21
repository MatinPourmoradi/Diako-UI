import { DropdownMenu, IconButton } from "diakokit";
import { Archive, Copy, MoreVertical, Pencil, Trash2 } from "lucide-react";

export default function DisabledDanger() {
  return (
    <DropdownMenu
      align="end"
      trigger={<IconButton variant="ghost" icon={<MoreVertical />} aria-label="Project actions" />}
      items={[
        { label: "Rename", icon: <Pencil /> },
        { label: "Duplicate", icon: <Copy />, disabled: true, description: "Upgrade to duplicate" },
        { label: "Archive", icon: <Archive /> },
        { type: "separator" },
        { label: "Delete", icon: <Trash2 />, danger: true },
      ]}
    />
  );
}
