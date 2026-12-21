import { Slider } from "diakokit";
import { Volume1, Volume2 } from "lucide-react";
import { useState } from "react";

export default function StartEnd() {
  const [volume, setVolume] = useState(40);
  return (
    <div className="w-full max-w-md">
      <Slider
        aria-label="Volume"
        tone="ink"
        startContent={<Volume1 />}
        endContent={<Volume2 />}
        value={volume}
        onValueChange={(next) => setVolume(next as number)}
      />
    </div>
  );
}
