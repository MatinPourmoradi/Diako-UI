import { Alert, Button } from "diakokit";
import { useState } from "react";

export default function ActionsDismiss() {
  const [shown, setShown] = useState(true);
  return (
    <div className="flex w-full max-w-lg flex-col items-start gap-3">
      {shown && (
        <Alert
          tone="warning"
          title="Your card expires next month"
          onDismiss={() => setShown(false)}
          actions={
            <>
              <Button size="sm">Update card</Button>
              <Button size="sm" variant="ghost" onClick={() => setShown(false)}>
                Later
              </Button>
            </>
          }
        >
          Update it to keep your Pro plan without interruption.
        </Alert>
      )}
      {!shown && (
        <Button size="sm" variant="secondary" onClick={() => setShown(true)}>
          Show the alert again
        </Button>
      )}
    </div>
  );
}
