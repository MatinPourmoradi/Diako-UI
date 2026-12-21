import { DatePicker, FormField } from "diakokit";
import { useState } from "react";

export default function Footer() {
  const [date, setDate] = useState("2026-06-15");
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <FormField label="Go-live date">
        <DatePicker value={date} onValueChange={setDate} showFooter />
      </FormField>
      <p className="text-body-sm text-muted">Saved: {date || "nothing"}</p>
    </div>
  );
}
