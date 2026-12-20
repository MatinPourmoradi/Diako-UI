import { Badge, ChoiceCard, ChoiceCardGroup } from "diakokit";
import { useState } from "react";

const plans = [
  { id: "starter", title: "Starter", description: "Up to 3 seats and 10 GB of storage.", price: "Free" },
  { id: "team", title: "Team", description: "Unlimited seats, SSO and audit log.", price: "$12 / seat" },
  { id: "scale", title: "Scale", description: "Dedicated support and a 99.99% SLA.", price: "Custom" },
];

export default function Plans() {
  const [plan, setPlan] = useState("team");
  const [addons, setAddons] = useState<string[]>(["backup"]);
  const toggle = (id: string) =>
    setAddons((all) => (all.includes(id) ? all.filter((a) => a !== id) : [...all, id]));

  return (
    <div className="grid w-full max-w-2xl gap-8">
      {/* Radio cards share a name; arrow keys move between them like native radios. */}
      <ChoiceCardGroup legend="Plan" layout="grid" columns={3}>
        {plans.map((p) => (
          <ChoiceCard
            key={p.id}
            name="plan"
            value={p.id}
            checked={plan === p.id}
            onChange={() => setPlan(p.id)}
            title={p.title}
            description={p.description}
            end={p.price}
          />
        ))}
      </ChoiceCardGroup>
      <ChoiceCardGroup legend="Add-ons">
        <ChoiceCard
          type="checkbox"
          checked={addons.includes("backup")}
          onChange={() => toggle("backup")}
          title="Daily backups"
          description="Kept for 30 days, restorable per project."
          end="$4 / mo"
        />
        <ChoiceCard
          type="checkbox"
          checked={addons.includes("residency")}
          onChange={() => toggle("residency")}
          title="EU data residency"
          description="Store all data in Frankfurt."
          end={<Badge tone="neutral">Soon</Badge>}
          disabled
        />
      </ChoiceCardGroup>
    </div>
  );
}
