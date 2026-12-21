import { Button, Card } from "diakokit";

export default function WithImage() {
  return (
    <Card className="w-full max-w-xs overflow-hidden" padding="compact">
      <div className="-mx-(--pad-card-compact) -mt-(--pad-card-compact) aspect-video bg-linear-to-br from-brand to-info" />
      <div className="flex flex-col gap-1">
        <h3 className="text-h4 text-primary">Spring campaign</h3>
        <p className="text-body-sm text-muted">Starts 21 March · 4 channels</p>
      </div>
      <Button size="sm" variant="secondary" className="self-start">
        Open
      </Button>
    </Card>
  );
}
