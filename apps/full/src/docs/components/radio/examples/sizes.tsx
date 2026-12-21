import { Radio, RadioGroup } from "diakokit";

const SIZES = ["sm", "md", "lg"] as const;

export default function Sizes() {
  return (
    <div className="flex flex-wrap gap-10">
      {SIZES.map((size) => (
        <RadioGroup key={size} legend={`Size ${size}`} size={size} defaultValue="a">
          <Radio value="a" label="Option A" />
          <Radio value="b" label="Option B" />
        </RadioGroup>
      ))}
    </div>
  );
}
