import { Button, Stepper } from "diakokit";
import { useState } from "react";

const STEPS = [
  { id: "account", title: "Account" },
  { id: "team", title: "Team" },
  { id: "billing", title: "Billing" },
  { id: "done", title: "Done" },
];

export default function Clickable() {
  const [index, setIndex] = useState(1);
  const current = STEPS[index]?.id ?? "account";
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <Stepper
        steps={STEPS}
        current={current}
        onStepClick={(id) => setIndex(STEPS.findIndex((step) => step.id === id))}
      />
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" disabled={index === 0} onClick={() => setIndex((n) => n - 1)}>
          Back
        </Button>
        <Button size="sm" disabled={index === STEPS.length - 1} onClick={() => setIndex((n) => n + 1)}>
          Next
        </Button>
      </div>
    </div>
  );
}
