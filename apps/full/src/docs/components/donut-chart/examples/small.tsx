import { DonutChart } from "diakokit";

export default function Small() {
  return (
    <div className="flex min-w-0 items-center gap-4">
      <DonutChart
        size="small"
        aria-label="Storage"
        total="72%"
        totalLabel="Used"
        parts={[
          { id: "media", label: "Media", value: 40 },
          { id: "docs", label: "Docs", value: 22 },
          { id: "other", label: "Other", value: 10 },
        ]}
      />
      <div className="flex flex-col">
        <span className="text-label text-primary">Storage</span>
        <span className="text-body-sm text-muted">72 of 100 GB used</span>
      </div>
    </div>
  );
}
