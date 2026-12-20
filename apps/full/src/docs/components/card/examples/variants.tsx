import { Button, Card, IconButton } from "diakokit";
import { MoreHorizontal } from "lucide-react";

export default function Variants() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
      <Card
        title="Workspace"
        description="Name, region and default language."
        actions={<IconButton variant="ghost" size="sm" icon={<MoreHorizontal />} aria-label="More actions" />}
        footer={
          <>
            <span className="text-body-sm text-muted">Saved 2 minutes ago</span>
            <Button size="sm">Edit</Button>
          </>
        }
      >
        <p className="text-body text-secondary">Diako Labs · EU (Frankfurt) · English</p>
      </Card>
      <Card variant="elevated" title="Elevated" description="Floats with shadow-md." />
      <Card variant="sunken" padding="compact" title="Sunken, compact" description="A well inside a page." />
      <Card
        variant="flat"
        title="Flat"
        description="No ground, border or padding: for cards nested in a Tile."
      />
    </div>
  );
}
