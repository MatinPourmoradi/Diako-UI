import { Spinner } from "diakokit";

export default function SizesTones() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Spinner size="sm" label="Loading" />
      <Spinner size="lg" label="Loading" />
      <Spinner size="lg" tone="brand" label="Loading" />
      <Spinner size="lg" variant="dots" tone="brand" label="Loading" />
      <span className="text-danger-ink">
        <Spinner size="lg" label="Retrying" />
      </span>
    </div>
  );
}
