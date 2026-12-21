import { Avatar } from "diakokit";

const TONES = ["brand", "neutral", "inverse", "success", "warning", "danger", "info"] as const;

export default function Tones() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {TONES.map((tone) => (
        <Avatar key={tone} tone={tone} name={`${tone} Team`} />
      ))}
    </div>
  );
}
