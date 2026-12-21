import { IconButton } from "diakokit";
import { Heart, Settings, Trash2 } from "lucide-react";

export default function IconOnly() {
  return (
    <>
      <IconButton icon={<Settings />} variant="secondary" aria-label="Settings" />
      <IconButton icon={<Heart />} variant="soft" radius="full" aria-label="Like" />
      <IconButton icon={<Trash2 />} variant="danger" aria-label="Delete" />
    </>
  );
}
