import { Alert } from "diakokit";

const VARIANTS = ["soft", "outline", "solid"] as const;

export default function Variants() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      {VARIANTS.map((variant) => (
        <Alert key={variant} variant={variant} tone="info" title={`${variant} alert`}>
          A new version of the dashboard is available.
        </Alert>
      ))}
    </div>
  );
}
