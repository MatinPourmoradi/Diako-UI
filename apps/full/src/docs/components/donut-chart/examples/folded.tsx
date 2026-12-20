import { DonutChart } from "diakokit";

export default function Folded() {
  return (
    <DonutChart
      size="small"
      className="w-full max-w-sm"
      aria-label="Revenue by plan: Pro leads with 41%"
      total="$84k"
      totalLabel="Revenue"
      formatValue={(v) => `$${v}k`}
      parts={[
        { id: "pro", label: "Pro", value: 34 },
        { id: "team", label: "Team", value: 22 },
        { id: "business", label: "Business", value: 14 },
        { id: "starter", label: "Starter", value: 8 },
        { id: "edu", label: "Education", value: 4 },
        { id: "legacy", label: "Legacy", value: 2 },
      ]}
    />
  );
}
