import { LineChart, Switch } from "diakokit";
import { useState } from "react";

export default function SmoothGaps() {
  const [smooth, setSmooth] = useState(true);
  return (
    <div className="flex w-full flex-col gap-4">
      <Switch checked={smooth} onCheckedChange={setSmooth} label="Smooth line" />
      <LineChart
        aria-label="Active users"
        smooth={smooth}
        labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        series={[
          { id: "actual", label: "Actual", data: [120, 132, null, 151, 160, 148, 170] },
          { id: "forecast", label: "Forecast", data: [118, 128, 140, 150, 158, 165, 175], dashed: true },
        ]}
      />
    </div>
  );
}
