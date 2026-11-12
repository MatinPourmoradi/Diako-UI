import { RingButton } from "@halo/ui";
import { Plus } from "lucide-react";

export default function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-tile bg-canvas p-(--pad-tile)">
      <RingButton size="sm" icon={<Plus />} interaction="turn" aria-label="Add (36px)" />
      <RingButton icon={<Plus />} interaction="turn" aria-label="Add (48px)" />
      <RingButton size="lg" icon={<Plus />} interaction="turn" aria-label="Add (64px)" />
      <RingButton variant="solid" icon={<Plus />} interaction="turn" aria-label="Add, solid" />
      <RingButton variant="ink" icon={<Plus />} interaction="turn" aria-label="Add, ink" />
    </div>
  );
}
