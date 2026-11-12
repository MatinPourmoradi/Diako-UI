import { Divider, IconButton } from "@halo/ui";
import { AlignCenter, AlignLeft, Bold, Italic } from "lucide-react";

export default function Vertical() {
  return (
    <div className="flex items-center gap-1">
      <IconButton variant="ghost" size="sm" icon={<Bold />} aria-label="Bold" />
      <IconButton variant="ghost" size="sm" icon={<Italic />} aria-label="Italic" />
      <Divider orientation="vertical" className="mx-1" />
      <IconButton variant="ghost" size="sm" icon={<AlignLeft />} aria-label="Align start" />
      <IconButton variant="ghost" size="sm" icon={<AlignCenter />} aria-label="Align centre" />
    </div>
  );
}
