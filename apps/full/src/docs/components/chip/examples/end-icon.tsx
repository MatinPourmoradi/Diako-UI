import { Chip } from "diakokit";
import { ArrowUpRight, ChevronDown } from "lucide-react";

export default function EndIcon() {
  return (
    <div className="flex flex-wrap gap-2">
      <Chip endIcon={<ChevronDown />} onClick={() => {}}>
        Status
      </Chip>
      <Chip endIcon={<ArrowUpRight className="rtl:-scale-x-100" />} tone="info" variant="soft">
        Docs
      </Chip>
    </div>
  );
}
