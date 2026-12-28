import { Pagination } from "diakokit";
import { useState } from "react";

export default function Basics() {
  const [page, setPage] = useState(6);
  return (
    <div className="flex flex-col items-start gap-5">
      <Pagination page={page} pageCount={16} onPageChange={setPage} />
      <Pagination
        page={page}
        pageCount={16}
        onPageChange={setPage}
        variant="compact"
        aria-label="Pagination, compact"
      />
    </div>
  );
}
