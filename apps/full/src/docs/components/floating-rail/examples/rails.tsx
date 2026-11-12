import { FloatingRail } from "@halo/ui";
import { BarChart3, Filter, LayoutGrid, List, Plus, Share2 } from "lucide-react";
import { useState } from "react";

export default function Rails() {
  const [view, setView] = useState("grid");
  const [chart, setChart] = useState("bars");
  // Click the buttons: the selected disc glides. Arrow keys move focus along the rail.
  return (
    <div className="flex flex-wrap items-start gap-8 rounded-tile bg-canvas p-(--pad-tile)">
      <FloatingRail
        aria-label="View"
        value={view}
        onValueChange={setView}
        items={[
          { id: "grid", icon: <LayoutGrid />, label: "Grid" },
          { id: "list", icon: <List />, label: "List" },
          "separator",
          { id: "filter", icon: <Filter />, label: "Filter" },
          { id: "share", icon: <Share2 />, label: "Share" },
          "spacer",
          { id: "add", icon: <Plus />, label: "Add widget" },
        ]}
      />
      <FloatingRail
        orientation="horizontal"
        aria-label="Chart type"
        value={chart}
        onValueChange={setChart}
        items={[
          { id: "bars", icon: <BarChart3 />, label: "Bars" },
          { id: "grid", icon: <LayoutGrid />, label: "Heatmap" },
          { id: "list", icon: <List />, label: "Table" },
        ]}
      />
    </div>
  );
}
