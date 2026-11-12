import { NumberInput } from "@halo/ui";

export default function FormatsAndSizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <NumberInput size="sm" aria-label="Retries" defaultValue={3} min={0} max={10} />
      {/* Digits follow the locale: switch the page to FA to see Persian digits. */}
      <NumberInput
        aria-label="Discount"
        defaultValue={0.15}
        step={0.05}
        min={0}
        max={1}
        format={{ style: "percent" }}
      />
      <NumberInput size="lg" aria-label="Budget" defaultValue={1200} step={100} unit="USD" />
    </div>
  );
}
