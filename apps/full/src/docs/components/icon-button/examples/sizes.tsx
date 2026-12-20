import { IconButton } from "diakokit";
import { Pencil } from "lucide-react";

export default function Sizes() {
  return (
    <>
      <IconButton size="sm" variant="secondary" icon={<Pencil />} aria-label="Edit" />
      <IconButton size="md" variant="secondary" icon={<Pencil />} aria-label="Edit" />
      <IconButton size="lg" variant="secondary" icon={<Pencil />} aria-label="Edit" />
    </>
  );
}
