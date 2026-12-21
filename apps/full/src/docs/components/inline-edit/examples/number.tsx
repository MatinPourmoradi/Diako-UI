import { InlineEdit } from "diakokit";
import { useState } from "react";

export default function NumberEdit() {
  const [limit, setLimit] = useState("50");
  return (
    <div className="flex items-center gap-3 text-body">
      <span className="text-secondary">Monthly limit:</span>
      <InlineEdit
        aria-label="Monthly limit"
        type="number"
        value={limit}
        onSave={setLimit}
        validate={(value) => (Number(value) < 1 || Number(value) > 500 ? "Between 1 and 500." : undefined)}
      />
    </div>
  );
}
