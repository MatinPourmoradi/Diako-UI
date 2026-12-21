import { Radio, RadioGroup } from "diakokit";

export default function Disabled() {
  return (
    <div className="flex flex-wrap gap-10">
      <RadioGroup legend="One option" defaultValue="standard">
        <Radio value="standard" label="Standard" />
        <Radio value="express" label="Express" description="Not available in your area" disabled />
      </RadioGroup>
      <RadioGroup legend="Whole group" defaultValue="standard" disabled>
        <Radio value="standard" label="Standard" />
        <Radio value="express" label="Express" />
      </RadioGroup>
    </div>
  );
}
