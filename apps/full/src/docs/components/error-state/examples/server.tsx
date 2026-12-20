import { Button, ErrorState } from "diakokit";
import { useState } from "react";

export default function Server() {
  const [retrying, setRetrying] = useState(false);
  const retry = () => {
    setRetrying(true);
    window.setTimeout(() => setRetrying(false), 1500);
  };
  return (
    <ErrorState
      code="500"
      headingLevel={2}
      title="Something went wrong on our side"
      description="Your changes are safe. Try again in a moment; if it keeps happening, check the status page."
      actions={
        <>
          <Button variant="secondary">Status page</Button>
          <Button loading={retrying} onClick={retry}>
            Try again
          </Button>
        </>
      }
    />
  );
}
