import { Pagination } from "diakokit";
import { useState } from "react";

const ROWS = Array.from({ length: 47 }, (_, index) => `Invoice #${1000 + index}`);
const PER_PAGE = 5;

export default function WithData() {
  const [page, setPage] = useState(1);
  const pageCount = Math.ceil(ROWS.length / PER_PAGE);
  const rows = ROWS.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <ul key={page} className="flex animate-fade-in flex-col divide-y divide-subtle text-body">
        {rows.map((row) => (
          <li key={row} className="py-2">
            {row}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-4">
        <span className="text-body-sm text-muted">
          {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, ROWS.length)} of {ROWS.length}
        </span>
        <Pagination page={page} pageCount={pageCount} onPageChange={setPage} variant="compact" />
      </div>
    </div>
  );
}
