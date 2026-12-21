import { Button, SlideToggle } from "diakokit";
import { useState } from "react";

const VIEWS = [
  { value: "grid", label: "Grid" },
  { value: "list", label: "List" },
] as const;

export default function Controlled() {
  const [view, setView] = useState<(typeof VIEWS)[number]["value"]>("grid");
  return (
    <div className="flex flex-wrap items-center gap-4">
      <SlideToggle aria-label="View" options={VIEWS} value={view} onValueChange={setView} />
      <span className="text-body-sm text-muted">Showing: {view}</span>
      <Button variant="ghost" size="sm" onClick={() => setView("grid")}>
        Reset
      </Button>
    </div>
  );
}
