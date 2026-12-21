import { PricingCard } from "diakokit";
import { useState } from "react";

export default function Current() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <PricingCard
        name="Team"
        price="$12"
        period="/ seat / month"
        features={["Up to 20 seats", "Shared dashboards"]}
        cta={{ label: "Choose Team" }}
        current
        currentLabel="Your plan"
      />
      <PricingCard
        name="Scale"
        price="$24"
        period="/ seat / month"
        featured
        badge="Popular"
        features={["Unlimited seats", "SSO and audit log"]}
        cta={{
          label: "Upgrade",
          loading,
          onClick: () => {
            setLoading(true);
            setTimeout(() => setLoading(false), 1500);
          },
        }}
      />
    </div>
  );
}
