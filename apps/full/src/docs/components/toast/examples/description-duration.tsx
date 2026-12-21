import { Button, useToast } from "diakokit";

export default function DescriptionDuration() {
  const toast = useToast();
  return (
    <>
      <Button
        variant="secondary"
        onClick={() => toast.show({ title: "Report ready", description: "Q3 revenue, 24 pages, 2.1 MB" })}
      >
        With description
      </Button>
      <Button variant="secondary" onClick={() => toast.show({ title: "Quick one", duration: 1500 })}>
        1.5 seconds
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast.show({ title: "Stays until you close it", duration: 0, status: "danger" })}
      >
        Sticky
      </Button>
    </>
  );
}
