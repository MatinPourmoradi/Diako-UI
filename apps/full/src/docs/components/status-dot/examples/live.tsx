import { Button, StatusDot } from "diakokit";
import { useState } from "react";

export default function Live() {
  const [live, setLive] = useState(true);
  return (
    <>
      {/* The pulse is an allowed loop only while the state is live. */}
      <StatusDot tone="success" pulse={live}>
        {live ? "Streaming" : "Paused"}
      </StatusDot>
      <Button size="sm" variant="secondary" onClick={() => setLive((value) => !value)}>
        {live ? "Pause" : "Resume"}
      </Button>
    </>
  );
}
