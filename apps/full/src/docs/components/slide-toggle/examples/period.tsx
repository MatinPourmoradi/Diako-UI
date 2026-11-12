import { SlideToggle } from "@halo/ui";
import { useState } from "react";

const PERIODS = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
] as const;

export default function Period() {
  const [period, setPeriod] = useState<(typeof PERIODS)[number]["value"]>("week");
  return <SlideToggle aria-label="Period" options={PERIODS} value={period} onValueChange={setPeriod} />;
}
