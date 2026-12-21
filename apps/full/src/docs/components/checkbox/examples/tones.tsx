import { Checkbox } from "diakokit";

const TONES = ["default", "brand", "success", "warning", "danger", "info"] as const;

export default function Tones() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {TONES.map((tone) => (
        <Checkbox key={tone} tone={tone} defaultChecked label={tone} />
      ))}
    </div>
  );
}
