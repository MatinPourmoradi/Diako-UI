import { Button, EmptyState } from "diakokit";
import { SearchX } from "lucide-react";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <EmptyState
      icon={<SearchX />}
      title="Page not found"
      description="The address may be mistyped, or the page has moved."
      actions={<Button render={<Link to="/" />}>Back to dashboard</Button>}
    />
  );
}
