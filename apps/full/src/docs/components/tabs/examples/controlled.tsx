import { Button, Tab, TabList, TabPanel, Tabs } from "diakokit";
import { useState } from "react";

const STEPS = ["details", "billing", "review"];

export default function Controlled() {
  const [tab, setTab] = useState("details");
  const index = STEPS.indexOf(tab);
  return (
    <Tabs value={tab} onValueChange={setTab} className="w-full max-w-md">
      <TabList aria-label="Checkout">
        <Tab value="details">Details</Tab>
        <Tab value="billing">Billing</Tab>
        <Tab value="review">Review</Tab>
      </TabList>
      {STEPS.map((step) => (
        <TabPanel key={step} value={step} className="text-body text-secondary">
          Step {STEPS.indexOf(step) + 1}: {step}
        </TabPanel>
      ))}
      <div className="flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={index === 0}
          onClick={() => setTab(STEPS[index - 1] ?? tab)}
        >
          Back
        </Button>
        <Button
          size="sm"
          disabled={index === STEPS.length - 1}
          onClick={() => setTab(STEPS[index + 1] ?? tab)}
        >
          Next
        </Button>
      </div>
    </Tabs>
  );
}
