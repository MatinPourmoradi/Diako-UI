import { Sparkline } from "diakokit";

const DATA = [4, 6, 5, 8, 7, 9, 12, 10, 13];
const TONES = ["series", "positive", "negative", "muted"] as const;

export default function TonesSizes() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {TONES.map((tone) => (
        <div key={tone} className="flex flex-col gap-2">
          <span className="text-caption text-muted">{tone}</span>
          <Sparkline data={DATA} tone={tone} />
          <Sparkline data={DATA} tone={tone} size="lg" />
        </div>
      ))}
    </div>
  );
}
