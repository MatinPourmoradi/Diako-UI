import { BarChart, SegmentedControl } from "diakokit";
import { useState } from "react";

export default function Grouped() {
  const [layout, setLayout] = useState<"grouped" | "stacked">("grouped");
  return (
    <div className="grid w-full max-w-xl gap-4">
      <SegmentedControl
        aria-label="Layout"
        className="justify-self-start"
        value={layout}
        onChange={setLayout}
        options={[
          { value: "grouped", label: "Grouped" },
          { value: "stacked", label: "Stacked" },
        ]}
      />
      <BarChart
        layout={layout}
        aria-label="Tickets per quarter by channel"
        categories={["Q1", "Q2", "Q3", "Q4"]}
        series={[
          { id: "email", label: "Email", data: [420, 380, 450, 510] },
          { id: "chat", label: "Chat", data: [310, 360, 410, 480] },
          { id: "phone", label: "Phone", data: [120, 140, 110, 90] },
        ]}
      />
    </div>
  );
}
