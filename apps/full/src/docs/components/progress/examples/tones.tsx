import { Progress } from "diakokit";

const ROWS = [
  { tone: "brand", label: "Storage", value: 64 },
  { tone: "ink", label: "Seats", value: 40 },
  { tone: "success", label: "Goal", value: 92 },
  { tone: "danger", label: "Error budget", value: 85 },
] as const;

export default function ToneList() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {ROWS.map((row) => (
        <Progress key={row.label} tone={row.tone} label={row.label} value={row.value} showValue />
      ))}
    </div>
  );
}
