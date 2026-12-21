import { Chip } from "diakokit";

const TONES = ["neutral", "brand", "success", "warning", "danger", "info"] as const;

export default function Tones() {
  return (
    <div className="flex flex-wrap gap-2">
      {TONES.map((tone) => (
        <Chip key={tone} tone={tone} variant="soft">
          {tone}
        </Chip>
      ))}
    </div>
  );
}
