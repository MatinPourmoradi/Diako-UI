import { FilterBar, SegmentedControl, type AppliedFilter } from "diakokit";
import { useState } from "react";

const fields = [
  { id: "status", label: "Status", value: "Paid, Refunded" },
  { id: "country", label: "Country", value: "Germany" },
  { id: "amount", label: "Amount", value: "> $100" },
  { id: "date", label: "Date", value: "Last 30 days" },
];

export default function Orders() {
  const [filters, setFilters] = useState<AppliedFilter[]>([
    { id: "status", field: "Status", value: "Paid, Refunded" },
    { id: "date", field: "Date", value: "Last 30 days" },
  ]);
  const [view, setView] = useState<"list" | "grid">("list");
  const unused = fields.filter((f) => !filters.some((a) => a.id === f.id));

  return (
    <FilterBar
      className="w-full"
      filters={filters}
      onRemove={(id) => setFilters((all) => all.filter((f) => f.id !== id))}
      fields={unused.map(({ id, label }) => ({ id, label }))}
      onAdd={
        unused.length > 0
          ? (id) => {
              const field = fields.find((f) => f.id === id);
              if (field)
                setFilters((all) => [...all, { id: field.id, field: field.label, value: field.value }]);
            }
          : undefined
      }
      onClear={() => setFilters([])}
      end={
        <SegmentedControl
          aria-label="View"
          value={view}
          onChange={setView}
          options={[
            { value: "list", label: "List" },
            { value: "grid", label: "Grid" },
          ]}
        />
      }
    />
  );
}
