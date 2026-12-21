import { DateDisc, DatePicker } from "diakokit";
import { useState } from "react";

export default function Pick() {
  const [iso, setIso] = useState("2026-03-21");
  const date = new Date(`${iso || "2026-03-21"}T12:00:00`);
  return (
    <div className="flex flex-wrap items-center gap-8">
      <DatePicker value={iso} onValueChange={setIso} aria-label="Date" />
      <DateDisc date={date} />
      <DateDisc date={date} calendar="persian" />
    </div>
  );
}
