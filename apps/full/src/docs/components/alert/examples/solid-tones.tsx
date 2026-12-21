import { Alert } from "diakokit";

const TONES = ["neutral", "brand", "info", "success", "warning", "danger"] as const;

export default function SolidTones() {
  return (
    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
      {TONES.map((tone) => (
        <Alert key={tone} variant="solid" tone={tone} title={`${tone}`} />
      ))}
    </div>
  );
}
