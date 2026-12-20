import { Slider } from "diakokit";
import { useState } from "react";

export default function Single() {
  const [threshold, setThreshold] = useState<number | [number, number]>(62);
  const [volume, setVolume] = useState<number | [number, number]>(40);
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      {/* A visible label also names the slider; the value sits at inline-end of the same row. */}
      <Slider
        label="Alert threshold"
        aria-label="Alert threshold"
        value={threshold}
        onValueChange={setThreshold}
        formatValue={(v) => `${v}%`}
        showScale
      />
      <Slider aria-label="Volume" value={volume} onValueChange={setVolume} tone="ink" step={10} />
      <Slider aria-label="Disabled" value={30} onValueChange={() => {}} disabled />
    </div>
  );
}
