import { Radio, RadioGroup } from "diakokit";
import { useState } from "react";

const PRICES: Record<string, string> = { monthly: "$12 / month", yearly: "$120 / year (2 months free)" };

export default function Controlled() {
  const [plan, setPlan] = useState("monthly");
  return (
    <div className="flex flex-col gap-3">
      <RadioGroup legend="Billing" value={plan} onValueChange={setPlan} orientation="horizontal">
        <Radio value="monthly" label="Monthly" />
        <Radio value="yearly" label="Yearly" />
      </RadioGroup>
      <p className="text-body-sm text-muted">You pay {PRICES[plan]}</p>
    </div>
  );
}
