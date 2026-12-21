import { SegmentedControl } from "diakokit";
import { useState } from "react";

const MODES = [
  { value: "live", label: "Live" },
  { value: "test", label: "Test" },
  { value: "archive", label: "Archive", disabled: true },
] as const;

export default function TonesDisabled() {
  const [mode, setMode] = useState<(typeof MODES)[number]["value"]>("live");
  return (
    <div className="flex flex-col items-start gap-3">
      <SegmentedControl
        aria-label="Mode, brand"
        tone="brand"
        options={MODES}
        value={mode}
        onChange={setMode}
      />
      <SegmentedControl
        aria-label="Mode, success"
        tone="success"
        options={MODES}
        value={mode}
        onChange={setMode}
      />
      <SegmentedControl
        aria-label="Mode, danger"
        tone="danger"
        options={MODES}
        value={mode}
        onChange={setMode}
      />
    </div>
  );
}
