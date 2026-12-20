import { Sparkline } from "diakokit";

const rows = [
  {
    label: "Revenue",
    value: "$48.2k",
    delta: "+12%",
    tone: "positive" as const,
    data: [12, 14, 13, 17, 16, 19, 22, 21, 24, 27],
  },
  {
    label: "Refunds",
    value: "$1.9k",
    delta: "+4%",
    tone: "negative" as const,
    data: [3, 4, 3, 5, 4, 6, 5, 7, 6, 8],
  },
  {
    label: "Sessions",
    value: "18.4k",
    delta: "0%",
    tone: "muted" as const,
    data: [9, 11, 10, 12, 10, 11, 12, 10, 11, 11],
  },
];

export default function InCards() {
  return (
    <div className="grid w-full max-w-md gap-3">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-center gap-4 rounded-card border border-card-line bg-card p-4"
        >
          <div className="grid flex-1 gap-0.5">
            <span className="text-caption text-muted">{row.label}</span>
            <span className="text-h4 text-primary tabular-nums">
              {row.value} <span className="text-caption text-secondary">{row.delta}</span>
            </span>
          </div>
          <Sparkline data={row.data} tone={row.tone} />
        </div>
      ))}
      <Sparkline
        size="lg"
        data={[4, 6, 5, 8, 7, 10, 9, 12, 14, 13, 16]}
        aria-label="Signups rising over 11 weeks, from 4 to 16"
      />
    </div>
  );
}
