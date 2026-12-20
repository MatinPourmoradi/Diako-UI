import { Button, DataTable, EmptyState, SegmentedControl, type DataTableColumn } from "diakokit";
import { useState } from "react";

interface Invoice {
  id: string;
  amount: string;
}

const columns: DataTableColumn<Invoice>[] = [
  {
    id: "id",
    header: "Invoice",
    primary: true,
    cell: (i) => (
      <span dir="ltr" className="font-mono text-code">
        {i.id}
      </span>
    ),
  },
  { id: "amount", header: "Amount", align: "end", cell: (i) => i.amount },
];

export default function States() {
  const [state, setState] = useState<"loading" | "empty">("loading");

  return (
    <div className="grid w-full max-w-xl gap-4">
      <SegmentedControl
        aria-label="State"
        className="justify-self-start"
        value={state}
        onChange={setState}
        options={[
          { value: "loading", label: "Loading" },
          { value: "empty", label: "Empty" },
        ]}
      />
      <DataTable
        aria-label="Invoices"
        columns={columns}
        rows={[]}
        getRowId={(i) => i.id}
        loading={state === "loading"}
        loadingRows={3}
        empty={
          <EmptyState
            title="No invoices yet"
            description="Invoices appear here after your first billing cycle."
            actions={<Button size="sm">Set up billing</Button>}
          />
        }
      />
    </div>
  );
}
