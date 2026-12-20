import { ChartCard, SegmentedControl } from "diakokit";
import { useState } from "react";

const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];
const signups = [
  { id: "signups", label: "Sign-ups", data: weeks.map((x, i) => ({ x, y: 40 + i * 6 + (i % 3) * 9 })) },
];

type State = "bars" | "loading" | "empty";

export default function States() {
  const [state, setState] = useState<State>("bars");
  return (
    <div className="grid w-full gap-4">
      <SegmentedControl<State>
        aria-label="State"
        value={state}
        onChange={setState}
        options={[
          { value: "bars", label: "Bars only" },
          { value: "loading", label: "Loading" },
          { value: "empty", label: "Empty" },
        ]}
      />
      <ChartCard
        aria-label="Weekly sign-ups: from 40 to 94 over eight weeks"
        variant="bars"
        stats={[{ label: "Sign-ups", value: 512 }]}
        series={state === "empty" ? [{ id: "signups", label: "Sign-ups", data: [] }] : signups}
        focusedSeriesId="signups"
        loading={state === "loading"}
        emptyDescription="Try a longer period."
      />
    </div>
  );
}
