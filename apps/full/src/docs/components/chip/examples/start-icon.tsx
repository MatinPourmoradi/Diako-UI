import { Chip } from "diakokit";
import { CheckCircle2, Clock, Flame } from "lucide-react";

export default function StartIcon() {
  return (
    <div className="flex flex-wrap gap-2">
      <Chip icon={<CheckCircle2 />} tone="success" variant="soft">
        Approved
      </Chip>
      <Chip icon={<Clock />} tone="warning" variant="soft">
        Waiting
      </Chip>
      <Chip icon={<Flame />} tone="danger" variant="solid">
        Hot
      </Chip>
    </div>
  );
}
