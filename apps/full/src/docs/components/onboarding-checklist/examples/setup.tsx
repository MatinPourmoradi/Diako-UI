import { Button, OnboardingChecklist, ToastRegion, useToast } from "diakokit";
import { useState } from "react";

const STEPS = [
  {
    id: "profile",
    title: "Complete your profile",
    description: "Add a name and photo so teammates know you.",
  },
  { id: "invite", title: "Invite your team", description: "Bring in the people you work with." },
  {
    id: "connect",
    title: "Connect a data source",
    description: "Pull in events from your app or warehouse.",
  },
  { id: "alert", title: "Create your first alert", description: "Get told when a metric crosses a line." },
];

function Demo() {
  const toast = useToast();
  const [done, setDone] = useState<string[]>(["profile"]);
  const [hidden, setHidden] = useState(false);
  const [run, setRun] = useState(0);

  const restart = () => {
    setDone(["profile"]);
    setHidden(false);
    setRun((r) => r + 1);
  };

  if (hidden) return <Button onClick={restart}>Show again</Button>;

  return (
    <OnboardingChecklist
      key={run}
      className="w-full max-w-md"
      title="Get started with your workspace"
      steps={STEPS.map((step) => ({
        ...step,
        done: done.includes(step.id),
        action: { label: "Do it", onClick: () => setDone((d) => [...d, step.id]) },
      }))}
      onDismiss={() => setHidden(true)}
      onComplete={() => {
        toast.show({ title: "Your workspace is set up", status: "success" });
        setHidden(true);
      }}
    />
  );
}

export default function Setup() {
  return (
    <ToastRegion>
      <Demo />
    </ToastRegion>
  );
}
