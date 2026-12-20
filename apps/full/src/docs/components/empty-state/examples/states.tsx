import { Button, Card, EmptyState } from "diakokit";
import { Inbox, SearchX } from "lucide-react";

export default function States() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
      <Card>
        <EmptyState
          icon={<Inbox />}
          title="No requests yet"
          description="Elevation requests from your team appear here. Invite people to start."
          actions={<Button>Invite people</Button>}
        />
      </Card>
      <Card>
        <EmptyState
          icon={<SearchX />}
          title="No matching sessions"
          description="Try a wider date range or remove a filter."
          actions={<Button variant="secondary">Clear filters</Button>}
        />
      </Card>
    </div>
  );
}
