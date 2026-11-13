import { Button, Card, LoadingOverlay, StatusDot } from "@halo/ui";
import { useState } from "react";

const SESSIONS = ["sara@halo.dev — Tehran", "mina@halo.dev — Berlin", "reza@halo.dev — Toronto"];

export default function Refresh() {
  const [loading, setLoading] = useState(false);
  const refresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1600);
  };
  return (
    <Card
      title="Active sessions"
      actions={
        <Button size="sm" variant="secondary" onClick={refresh}>
          Refresh
        </Button>
      }
      className="w-full max-w-md"
    >
      {/* The data stays in place, dimmed; the spinner appears only after 300ms. */}
      <LoadingOverlay loading={loading} label="Refreshing sessions">
        <ul className="flex flex-col gap-3">
          {SESSIONS.map((session) => (
            <li key={session}>
              <StatusDot tone="success">{session}</StatusDot>
            </li>
          ))}
        </ul>
      </LoadingOverlay>
    </Card>
  );
}
