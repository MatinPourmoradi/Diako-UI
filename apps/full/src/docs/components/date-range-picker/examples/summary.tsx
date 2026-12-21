import { DateRangePicker, FormField } from "diakokit";
import { useState } from "react";

const NIGHT = 85;

export default function Summary() {
  const [range, setRange] = useState({ from: "2026-07-10", to: "2026-07-14" });
  const nights = Math.max(0, Math.round((Date.parse(range.to) - Date.parse(range.from)) / 864e5));
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FormField label="Stay">
        <DateRangePicker value={range} onValueChange={setRange} months={1} />
      </FormField>
      <p className="text-body text-secondary">
        {nights} nights × ${NIGHT} = <span className="font-semibold text-primary">${nights * NIGHT}</span>
      </p>
    </div>
  );
}
