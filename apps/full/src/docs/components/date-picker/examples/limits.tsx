import { DatePicker, FormField } from "diakokit";
import { useState } from "react";

const isWeekend = (iso: string) => {
  const day = new Date(`${iso}T12:00:00`).getDay();
  return day === 0 || day === 6;
};

// Computed once when the module loads, not during render.
const TODAY = new Date();
const MIN = TODAY.toISOString().slice(0, 10);
const MAX = new Date(TODAY.getTime() + 30 * 864e5).toISOString().slice(0, 10);

export default function Limits() {
  const [date, setDate] = useState("");
  return (
    <div className="w-full max-w-xs">
      <FormField label="Delivery day" hint="Weekdays in the next 30 days">
        <DatePicker value={date} onValueChange={setDate} min={MIN} max={MAX} disabledDates={isWeekend} />
      </FormField>
    </div>
  );
}
