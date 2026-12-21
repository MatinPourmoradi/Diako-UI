import { Chip } from "diakokit";

const VARIANTS = ["outline", "solid", "soft", "dot"] as const;
const TONES = ["neutral", "brand", "success", "warning", "danger", "info"] as const;

export default function Variants() {
  return (
    <div className="flex flex-col gap-3">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-2">
          <span className="w-16 text-label-sm text-muted">{variant}</span>
          {TONES.map((tone) => (
            <Chip key={tone} variant={variant} tone={tone}>
              {tone}
            </Chip>
          ))}
        </div>
      ))}
    </div>
  );
}
