import { SegmentedControl } from "diakokit";
import { LayoutGrid, List, Map } from "lucide-react";
import { useState } from "react";

const VIEWS = [
  { value: "grid", label: "Grid", icon: <LayoutGrid /> },
  { value: "list", label: "List", icon: <List /> },
  { value: "map", label: "Map", icon: <Map /> },
] as const;

export default function IconsFull() {
  const [view, setView] = useState<(typeof VIEWS)[number]["value"]>("grid");
  return (
    <div className="w-full max-w-md">
      <SegmentedControl
        aria-label="View"
        size="md"
        fullWidth
        options={VIEWS}
        value={view}
        onChange={setView}
      />
    </div>
  );
}
