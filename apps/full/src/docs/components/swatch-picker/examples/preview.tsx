import { SwatchPicker } from "diakokit";
import { useState } from "react";

const SWATCHES = [
  { token: "chart-1", label: "Violet" },
  { token: "chart-2", label: "Ink" },
  { token: "chart-3", label: "Blue" },
  { token: "chart-4", label: "Amber", light: true },
  { token: "chart-5", label: "Green", light: true },
];

export default function Preview() {
  const [token, setToken] = useState("chart-1");
  return (
    <div className="flex flex-col items-start gap-4">
      <SwatchPicker aria-label="Label colour" options={SWATCHES} value={token} onValueChange={setToken} />
      <div className="flex items-end gap-1.5" aria-hidden>
        {[40, 64, 52, 80, 70, 96].map((height, index) => (
          <span
            key={index}
            className="w-6 rounded-t-md transition-[background-color] duration-(--duration-base)"
            style={{ height, background: `var(--${token})` }}
          />
        ))}
      </div>
    </div>
  );
}
