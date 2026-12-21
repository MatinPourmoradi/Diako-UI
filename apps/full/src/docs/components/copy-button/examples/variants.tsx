import { CopyButton } from "diakokit";

const VARIANTS = ["primary", "secondary", "soft", "ghost"] as const;

export default function Variants() {
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap gap-2">
        {VARIANTS.map((variant) => (
          <CopyButton key={variant} variant={variant} value={`npm i diakokit # ${variant}`} label={variant} />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <CopyButton size="sm" value="sm" label="Small" />
        <CopyButton size="md" value="md" label="Medium" />
        <CopyButton size="lg" value="lg" label="Large" />
      </div>
    </div>
  );
}
