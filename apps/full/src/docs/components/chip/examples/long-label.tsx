import { Chip } from "diakokit";

export default function LongLabel() {
  return (
    <div className="w-48">
      <Chip onRemove={() => {}}>Quarterly revenue report for the northern region</Chip>
    </div>
  );
}
