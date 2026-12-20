import { SwatchPicker } from "diakokit";
import { useState } from "react";

const colours = [
  { token: "chart-1", label: "Violet" },
  { token: "chart-2", label: "Ink" },
  { token: "chart-3", label: "Blue" },
  { token: "chart-4", label: "Amber" },
  { token: "chart-5", label: "Green" },
  { token: "accent", label: "Lime", light: true },
  { token: "danger", label: "Red" },
];

export default function Series() {
  const [colour, setColour] = useState("chart-1");
  const name = colours.find((c) => c.token === colour)?.label;

  return (
    <div className="grid gap-3">
      <SwatchPicker aria-label="Series colour" options={colours} value={colour} onValueChange={setColour} />
      <p className="text-body-sm text-secondary">Selected: {name}</p>
    </div>
  );
}
