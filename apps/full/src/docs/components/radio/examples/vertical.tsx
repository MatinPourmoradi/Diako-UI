import { Radio, RadioGroup } from "diakokit";

export default function Vertical() {
  return (
    <RadioGroup legend="Session length" defaultValue="8h">
      <Radio value="1h" label="1 hour" />
      <Radio value="8h" label="8 hours" description="Recommended for shared devices." />
      <Radio value="30d" label="30 days" />
      <Radio value="never" label="Never expire" disabled />
    </RadioGroup>
  );
}
