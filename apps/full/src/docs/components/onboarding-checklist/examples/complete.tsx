import { Button, OnboardingChecklist, useToast } from "diakokit";
import { useState } from "react";

const STEPS = [
  { id: "profile", title: "Complete your profile" },
  { id: "invite", title: "Invite a teammate" },
  { id: "connect", title: "Connect a data source" },
];

export default function Complete() {
  const toast = useToast();
  const [done, setDone] = useState<string[]>(["profile"]);
  const [run, setRun] = useState(0);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <OnboardingChecklist
        key={run}
        title="Get started"
        steps={STEPS.map((step) => ({
          ...step,
          done: done.includes(step.id),
          action: { label: "Do it", onClick: () => setDone((list) => [...list, step.id]) },
        }))}
        onComplete={() => toast.show({ status: "success", title: "Workspace ready" })}
      />
      <Button
        size="sm"
        variant="ghost"
        className="self-start"
        onClick={() => {
          setDone(["profile"]);
          setRun((n) => n + 1);
        }}
      >
        Start over
      </Button>
    </div>
  );
}
