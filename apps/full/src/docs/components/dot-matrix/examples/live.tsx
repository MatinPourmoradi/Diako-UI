import { Button, DotMatrix } from "diakokit";
import { useState } from "react";

export default function Live() {
  const [filled, setFilled] = useState(12);
  return (
    <div className="flex flex-col gap-4">
      <DotMatrix
        aria-label={`${filled} of 30 days`}
        total={30}
        filled={filled}
        current={filled}
        columns={10}
      />
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setFilled((n) => Math.max(0, n - 1))}>
          Remove
        </Button>
        <Button size="sm" onClick={() => setFilled((n) => Math.min(30, n + 1))}>
          Add
        </Button>
      </div>
    </div>
  );
}
