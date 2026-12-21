import { Chip } from "diakokit";
import { Plus, Sparkles } from "lucide-react";

export default function Custom() {
  return (
    <div className="flex flex-wrap gap-2">
      <Chip icon={<Plus />} className="border-dashed bg-transparent text-secondary" onClick={() => {}}>
        Add filter
      </Chip>
      <Chip icon={<Sparkles />} variant="solid" tone="brand" className="ring-4 ring-brand-subtle">
        New
      </Chip>
    </div>
  );
}
