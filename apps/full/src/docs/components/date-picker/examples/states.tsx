import { DatePicker } from "diakokit";
import { useState } from "react";

export default function States() {
  const [date, setDate] = useState("2026-03-21");
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <DatePicker aria-label="Small" size="sm" value={date} onValueChange={setDate} />
      <DatePicker aria-label="Large" size="lg" value={date} onValueChange={setDate} />
      <DatePicker aria-label="Invalid" invalid value="" onValueChange={() => {}} />
      <DatePicker aria-label="Disabled" disabled value={date} onValueChange={setDate} />
    </div>
  );
}
