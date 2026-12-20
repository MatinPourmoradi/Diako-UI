import { DateRangePicker, FormField, type DateRangePreset, type DateRangeValue } from "diakokit";
import { useState } from "react";

const iso = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const daysAgo = (n: number) => {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return iso(date);
};

const presets: DateRangePreset[] = [
  { id: "today", label: "Today", range: () => ({ from: daysAgo(0), to: daysAgo(0) }) },
  { id: "7d", label: "Last 7 days", range: () => ({ from: daysAgo(6), to: daysAgo(0) }) },
  { id: "30d", label: "Last 30 days", range: () => ({ from: daysAgo(29), to: daysAgo(0) }) },
  { id: "90d", label: "Last 90 days", range: () => ({ from: daysAgo(89), to: daysAgo(0) }) },
];

export default function Report() {
  const [period, setPeriod] = useState<DateRangeValue | undefined>(presets[1]?.range());
  const [trip, setTrip] = useState<DateRangeValue | undefined>();
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      {/* Click a start, hover to preview, click an end; an earlier end is swapped. */}
      <FormField label="Report period">
        <DateRangePicker value={period} onValueChange={setPeriod} presets={presets} max={daysAgo(0)} />
      </FormField>
      <FormField label="Trip" hint="With a footer, Apply commits the range.">
        <DateRangePicker value={trip} onValueChange={setTrip} showFooter months={1} />
      </FormField>
    </div>
  );
}
