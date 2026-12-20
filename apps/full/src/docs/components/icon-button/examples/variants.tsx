import { IconButton } from "diakokit";
import { Plus, Trash2 } from "lucide-react";

export default function Variants() {
  return (
    <>
      <IconButton variant="primary" icon={<Plus />} aria-label="Add" />
      <IconButton variant="brand" icon={<Plus />} aria-label="Add" />
      <IconButton variant="secondary" icon={<Plus />} aria-label="Add" />
      <IconButton variant="soft" icon={<Plus />} aria-label="Add" />
      <IconButton variant="ghost" icon={<Plus />} aria-label="Add" />
      <IconButton variant="danger" icon={<Trash2 />} aria-label="Delete" />
    </>
  );
}
