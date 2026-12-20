import { Textarea } from "diakokit";

export default function Variants() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 md:grid-cols-2">
      <Textarea aria-label="Notes" rows={3} placeholder="Notes (resizable)" />
      <Textarea
        aria-label="Reason"
        autoGrow
        maxCount={120}
        placeholder="Reason (grows as you type, 120 characters)"
      />
    </div>
  );
}
