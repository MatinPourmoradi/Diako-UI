import { Alert, Button } from "diakokit";
import { useState } from "react";

export default function Tones() {
  const [syncShown, setSyncShown] = useState(true);
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Alert tone="info" title="Scheduled maintenance">
        Sign-ins pause on Sunday from 02:00 to 02:30 UTC.
      </Alert>
      <Alert tone="success" title="Policy published" />
      <Alert
        tone="warning"
        title="2 approvers are on leave"
        actions={
          <Button size="sm" variant="secondary">
            Reassign
          </Button>
        }
      >
        Requests may wait longer than usual this week.
      </Alert>
      {/* danger is announced at once (role="alert"); dismiss fades, then collapses. */}
      {syncShown ? (
        <Alert tone="danger" title="Directory sync failed" onDismiss={() => setSyncShown(false)}>
          The token expired. Reconnect your identity provider to resume.
        </Alert>
      ) : (
        <Button size="sm" variant="ghost" className="self-start" onClick={() => setSyncShown(true)}>
          Show the dismissed alert
        </Button>
      )}
      <Alert tone="brand" title="New: approval templates" />
      <Alert title="Neutral note" />
    </div>
  );
}
