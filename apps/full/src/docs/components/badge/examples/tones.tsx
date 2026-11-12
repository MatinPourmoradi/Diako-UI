import { Badge } from "@halo/ui";

const TONES = ["neutral", "brand", "success", "warning", "danger", "info", "inverse"] as const;

export default function Tones() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {TONES.map((tone) => (
          <Badge key={tone} tone={tone}>
            {tone}
          </Badge>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {TONES.map((tone) => (
          <Badge key={tone} tone={tone} variant="soft">
            {tone}
          </Badge>
        ))}
      </div>
    </div>
  );
}
