import { Radio, RadioGroup } from "@halo/ui";
import { useState } from "react";

export default function Horizontal() {
  const [density, setDensity] = useState("default");
  return (
    <RadioGroup legend="Table density" orientation="horizontal" value={density} onValueChange={setDensity}>
      <Radio value="compact" label="Compact" />
      <Radio value="default" label="Default" />
      <Radio value="relaxed" label="Relaxed" />
    </RadioGroup>
  );
}
