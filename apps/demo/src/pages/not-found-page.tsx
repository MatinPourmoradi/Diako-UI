import { Button, ErrorState } from "diakokit";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <ErrorState
      code="404"
      title="Page not found"
      description="The address may be mistyped, or the page has moved."
      actions={<Button render={<Link to="/" />}>Back to dashboard</Button>}
    />
  );
}
