import { Pagination } from "diakokit";
import { useState } from "react";

export default function Siblings() {
  const [page, setPage] = useState(10);
  return (
    <div className="flex flex-col items-start gap-4">
      <Pagination
        page={page}
        pageCount={20}
        onPageChange={setPage}
        siblingCount={0}
        aria-label="0 siblings"
      />
      <Pagination page={page} pageCount={20} onPageChange={setPage} aria-label="1 sibling" />
      <Pagination
        page={page}
        pageCount={20}
        onPageChange={setPage}
        siblingCount={2}
        aria-label="2 siblings"
      />
    </div>
  );
}
