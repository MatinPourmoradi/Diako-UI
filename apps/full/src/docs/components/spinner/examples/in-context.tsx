import { Button, Spinner } from "diakokit";

export default function InContext() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Button loading>Saving</Button>
      <div className="flex items-center gap-2 text-body-sm text-muted">
        <Spinner size="sm" aria-hidden /> Syncing 3 files…
      </div>
      <div className="grid h-24 w-48 place-items-center rounded-card border border-subtle">
        <Spinner size="lg" tone="brand" label="Loading chart" />
      </div>
    </div>
  );
}
