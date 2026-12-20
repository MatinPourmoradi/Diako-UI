import { DateRangePicker, FormField, type DateRangeValue } from "diakokit";
import { useState } from "react";

export default function Jalali() {
  const [range, setRange] = useState<DateRangeValue | undefined>({ from: "2026-11-21", to: "2026-11-27" });
  return (
    <div dir="rtl" lang="fa" className="w-full max-w-sm">
      {/* The band's squared corners are logical, so they face each other in RTL too. */}
      <FormField label="بازهٔ گزارش">
        <DateRangePicker
          value={range}
          onValueChange={setRange}
          calendar="persian"
          placeholder="انتخاب تاریخ"
          startLabel="تاریخ شروع"
          endLabel="تاریخ پایان"
        />
      </FormField>
    </div>
  );
}
