import { Button, Card, EmptyState } from "diakokit";
import { Plus, Users } from "lucide-react";

export default function InCard() {
  return (
    <Card title="Members" className="w-full max-w-md">
      <EmptyState
        icon={<Users />}
        title="No members yet"
        description="Invite people to work in this workspace."
        actions={<Button leadingIcon={<Plus />}>Invite members</Button>}
      />
    </Card>
  );
}
