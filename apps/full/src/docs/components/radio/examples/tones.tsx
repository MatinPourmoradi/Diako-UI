import { Radio, RadioGroup } from "diakokit";

const TONES = ["default", "brand", "success", "warning", "danger", "info"] as const;

export default function Tones() {
  return (
    <div className="flex flex-wrap gap-8">
      {TONES.map((tone) => (
        <RadioGroup key={tone} legend={tone} tone={tone} defaultValue="on">
          <Radio value="on" label="Chosen" />
          <Radio value="off" label="Other" />
        </RadioGroup>
      ))}
    </div>
  );
}
