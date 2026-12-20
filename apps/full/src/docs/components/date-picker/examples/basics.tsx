import { DatePicker, FormField } from "diakokit";
import { useState } from "react";

const isWeekend = (iso: string) => [0, 6].includes(new Date(`${iso}T00:00:00Z`).getUTCDay());

export default function Basics() {
  const [due, setDue] = useState("2026-12-04");
  const [launch, setLaunch] = useState("");
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      {/* Type yyyy/mm/dd or pick from the calendar. A day click selects and closes. */}
      <FormField label="Due date" hint="Weekends are unavailable.">
        <DatePicker value={due} onValueChange={setDue} disabledDates={isWeekend} min="2026-01-01" />
      </FormField>
      {/* With a footer, a day click only marks the draft: Apply commits it. */}
      <FormField label="Launch date">
        <DatePicker value={launch} onValueChange={setLaunch} showFooter />
      </FormField>
    </div>
  );
}
