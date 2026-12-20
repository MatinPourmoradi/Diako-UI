import { Button, ErrorState } from "diakokit";

export default function NotFound() {
  return (
    <ErrorState
      code="404"
      headingLevel={2}
      title="This page does not exist"
      description="The link may be old, or the record was deleted. Check the address or go back to the audit log."
      actions={
        <>
          <Button variant="secondary">Go back</Button>
          <Button>Open audit log</Button>
        </>
      }
    />
  );
}
