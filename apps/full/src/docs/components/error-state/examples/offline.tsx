import { Button, ErrorState } from "halokit";

export default function Offline() {
  return (
    <ErrorState
      code="offline"
      headingLevel={2}
      title="You are offline"
      description="Check your connection. Anything you were editing is kept on this device."
      actions={<Button>Try again</Button>}
    />
  );
}
