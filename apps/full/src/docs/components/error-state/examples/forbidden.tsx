import { Button, ErrorState, useToast } from "diakokit";

export default function Forbidden() {
  const toast = useToast();
  return (
    <ErrorState
      code="403"
      headingLevel={2}
      title="You don't have access to this report"
      description="Ask a workspace admin to share it with you."
      actions={
        <>
          <Button onClick={() => toast.show({ status: "success", title: "Request sent to admins" })}>
            Request access
          </Button>
          <Button variant="secondary">Go back</Button>
        </>
      }
    />
  );
}
