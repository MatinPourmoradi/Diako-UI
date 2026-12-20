import { Calendar, DatePicker, FormField } from "diakokit";
import { useState } from "react";

export default function Jalali() {
  const [date, setDate] = useState("2026-11-25");
  return (
    <div dir="rtl" lang="fa" className="flex flex-wrap items-start gap-8">
      {/* calendar="persian" forces Jalali in any locale; with the fa locale it is the default. */}
      <FormField label="تاریخ جلسه">
        <DatePicker value={date} onValueChange={setDate} calendar="persian" />
      </FormField>
      {/* Calendar alone: the same grid, inline. Values stay ISO (Gregorian). */}
      <Calendar value={date} onValueChange={(next) => setDate(next as string)} calendar="persian" />
    </div>
  );
}
