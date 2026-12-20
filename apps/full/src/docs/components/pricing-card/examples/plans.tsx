import { Badge, PricingCard, SegmentedControl } from "diakokit";
import { useState } from "react";

export default function Plans() {
  const [period, setPeriod] = useState<"month" | "year">("month");
  const yearly = period === "year";

  return (
    <div className="grid w-full gap-6">
      <SegmentedControl
        aria-label="Billing period"
        className="justify-self-center"
        value={period}
        onChange={setPeriod}
        options={[
          { value: "month", label: "Monthly" },
          { value: "year", label: "Yearly (−20%)" },
        ]}
      />
      <div className="grid gap-4 md:grid-cols-3">
        <PricingCard
          name="Starter"
          description="For trying things out"
          price="$0"
          period="/ month"
          features={["3 seats", "10 GB storage", "Community support"]}
          cta={{ label: "Downgrade" }}
          current
        />
        <PricingCard
          featured
          name="Team"
          badge={<Badge tone="accent">Popular</Badge>}
          description="For growing teams"
          price={yearly ? "$10" : "$12"}
          period="/ seat / month"
          features={["Unlimited seats", "SSO and audit log", "Priority support", "API access"]}
          cta={{ label: "Upgrade to Team" }}
        />
        <PricingCard
          name="Scale"
          description="For large organisations"
          price="Custom"
          features={["Dedicated support", "99.99% SLA", "Data residency"]}
          cta={{ label: "Contact sales", href: "#contact" }}
        />
      </div>
    </div>
  );
}
