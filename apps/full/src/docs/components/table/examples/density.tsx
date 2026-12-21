import {
  SegmentedControl,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "diakokit";
import { useState } from "react";

type Density = "compact" | "default" | "relaxed";

const ROWS = [
  { id: "1", name: "Invoice #1042", amount: "$1,200" },
  { id: "2", name: "Invoice #1043", amount: "$860" },
  { id: "3", name: "Invoice #1044", amount: "$2,410" },
];

export default function Density() {
  const [density, setDensity] = useState<Density>("default");
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <SegmentedControl
        aria-label="Density"
        value={density}
        onChange={setDensity}
        options={[
          { value: "compact", label: "Compact" },
          { value: "default", label: "Default" },
          { value: "relaxed", label: "Relaxed" },
        ]}
      />
      <Table aria-label="Invoices" density={density}>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Invoice</TableHeaderCell>
            <TableHeaderCell align="end">Amount</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {ROWS.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.name}</TableCell>
              <TableCell align="end">{row.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
