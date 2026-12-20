import { Button, Stepper } from "diakokit";
import { useState } from "react";

const steps = [
  { id: "account", title: "Account" },
  { id: "workspace", title: "Workspace", description: "Name it and pick a region." },
  { id: "team", title: "Invite team" },
  { id: "billing", title: "Billing" },
];

export default function Checkout() {
  const [index, setIndex] = useState(1);
  const current = steps[index]?.id;
  // After Finish there is no current step: mark them all done.
  const shown = index === steps.length ? steps.map((s) => ({ ...s, status: "done" as const })) : steps;

  return (
    <div className="grid w-full max-w-2xl gap-6">
      <Stepper
        aria-label="Workspace setup"
        steps={shown}
        current={current}
        onStepClick={(id) => setIndex(steps.findIndex((s) => s.id === id))}
      />
      <div className="flex gap-2">
        <Button variant="secondary" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
          Back
        </Button>
        <Button disabled={index === steps.length} onClick={() => setIndex((i) => i + 1)}>
          {index >= steps.length - 1 ? "Finish" : "Continue"}
        </Button>
      </div>
    </div>
  );
}
