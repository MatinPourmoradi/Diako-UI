import { Card } from "@halo/ui";
import { Link } from "react-router";

export default function Interactive() {
  // One link for the whole card: it lifts 2px on hover; nothing else inside is interactive.
  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
      <Card
        interactive
        render={<Link to="/components/stat-card" />}
        title="Usage report"
        description="Seats, storage and API calls."
      />
      <Card
        interactive
        render={<Link to="/components/progress" />}
        title="Billing"
        description="Plan, invoices and payment method."
      />
    </div>
  );
}
