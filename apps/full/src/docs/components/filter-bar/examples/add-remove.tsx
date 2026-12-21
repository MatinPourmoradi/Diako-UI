import { FilterBar } from "diakokit";
import { useState } from "react";

const FIELDS = [
  { id: "status", label: "Status" },
  { id: "owner", label: "Owner" },
  { id: "date", label: "Date" },
];
const SAMPLE: Record<string, string> = { status: "Paid", owner: "Sara", date: "This week" };

export default function AddRemove() {
  const [filters, setFilters] = useState([{ id: "status", field: "Status", value: "Paid" }]);
  return (
    <FilterBar
      className="w-full"
      filters={filters}
      fields={FIELDS.filter((field) => !filters.some((filter) => filter.id === field.id))}
      onAdd={(fieldId) => {
        const field = FIELDS.find((item) => item.id === fieldId);
        if (field)
          setFilters((list) => [
            ...list,
            { id: field.id, field: field.label, value: SAMPLE[field.id] ?? "" },
          ]);
      }}
      onRemove={(id) => setFilters((list) => list.filter((filter) => filter.id !== id))}
      onClear={() => setFilters([])}
    />
  );
}
