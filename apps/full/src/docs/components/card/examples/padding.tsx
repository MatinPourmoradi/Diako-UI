import { Card } from "diakokit";

export default function Padding() {
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
      <Card title="Default" description="pad-card on all sides" />
      <Card padding="compact" title="Compact" description="pad-card-compact" />
    </div>
  );
}
