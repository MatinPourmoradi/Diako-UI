import { DropdownMenu, IconButton, useToast } from "diakokit";
import { Copy, Ellipsis, Pencil, Trash2 } from "lucide-react";

export default function RowActions() {
  const toast = useToast();
  return (
    <div className="flex w-full max-w-md items-center justify-between rounded-card border border-subtle px-4 py-3">
      <div className="flex flex-col">
        <span className="text-label text-primary">INV-2041</span>
        <span className="text-caption text-secondary">Sara Ahmadi · $1,240</span>
      </div>
      <DropdownMenu
        trigger={
          <IconButton variant="ghost" size="sm" icon={<Ellipsis />} aria-label="Actions for INV-2041" />
        }
        items={[
          { label: "Edit", icon: <Pencil />, shortcut: "E", onSelect: () => toast.show({ title: "Edit" }) },
          {
            label: "Duplicate",
            icon: <Copy />,
            shortcut: "D",
            onSelect: () => toast.show({ title: "Duplicated" }),
          },
          { type: "separator" },
          {
            label: "Delete",
            icon: <Trash2 />,
            danger: true,
            onSelect: () => toast.show({ title: "Deleted" }),
          },
        ]}
      />
    </div>
  );
}
