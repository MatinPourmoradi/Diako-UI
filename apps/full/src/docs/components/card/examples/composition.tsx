import { Badge, Button, Card, IconButton } from "diakokit";
import { MoreHorizontal } from "lucide-react";

export default function Composition() {
  return (
    <Card
      className="w-full max-w-md"
      title="Team plan"
      description="12 of 20 seats used"
      actions={<IconButton variant="ghost" size="sm" icon={<MoreHorizontal />} aria-label="Plan options" />}
      footer={
        <>
          <Button variant="secondary" size="sm">
            Manage seats
          </Button>
          <Button size="sm">Upgrade</Button>
        </>
      }
    >
      <div className="flex items-baseline gap-2">
        <span className="text-stat-sm">$240</span>
        <span className="text-body-sm text-muted">/ month</span>
        <Badge tone="up" className="ms-auto">
          +2 seats
        </Badge>
      </div>
    </Card>
  );
}
