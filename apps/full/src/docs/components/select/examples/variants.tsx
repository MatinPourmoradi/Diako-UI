import { Select } from "@halo/ui";

const PAGE_SIZES = ["10", "25", "50", "100"].map((value) => ({ value, label: `${value} per page` }));
const RANGES = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
];

export default function Variants() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Select size="sm" aria-label="Page size" options={PAGE_SIZES} defaultValue="25" />
      {/* Soft: toolbars and filters, not forms. */}
      <Select variant="soft" aria-label="Date range" options={RANGES} defaultValue="30d" />
      <Select aria-label="Region" options={RANGES} invalid placeholder="Required" />
      <Select aria-label="Plan" options={RANGES} disabled defaultValue="7d" />
    </div>
  );
}
