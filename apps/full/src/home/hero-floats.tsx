import { OrbitGauge, Rating, RingButton, SlideToggle, StatCard, Switch, Tile, UserCell } from "diakokit";
import { Bell, Settings } from "lucide-react";
import { useState, type ReactNode } from "react";

/** One floating tile: rises in, then drifts slowly. It holds still while pointed at or focused. */
function Float({ order, className, children }: { order: number; className: string; children: ReactNode }) {
  return (
    <div
      className={`absolute animate-rise-in ${className}`}
      style={{ animationDelay: `calc(${order + 3} * var(--stagger-step))` }}
    >
      <Tile className="home-drift shadow-md" style={{ animationDelay: `${order * -2.3}s` }}>
        {children}
      </Tile>
    </div>
  );
}

/** Working components either side of the headline, on screens with room for them. */
export function HeroFloats() {
  const [plan, setPlan] = useState<"monthly" | "yearly">("yearly");
  const [stars, setStars] = useState(5);
  return (
    <div role="group" aria-label="Component examples" className="hidden xl:contents">
      <Float order={0} className="start-10 top-12 w-60">
        <StatCard
          label="Revenue"
          value={48290}
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
          delta={{ value: "18%", direction: "up", "aria-label": "Up 18%" }}
        />
      </Float>
      <Float order={2} className="start-28 bottom-14 w-64">
        <UserCell name="Ava Chen" meta="Product designer" status="online" />
        <Rating aria-label="Rate Ava's work" value={stars} onValueChange={setStars} />
      </Float>
      <Float order={1} className="end-12 top-14">
        <OrbitGauge value={72} display="72%" label="Storage" size="sm" />
      </Float>
      <Float order={3} className="end-28 bottom-12 w-64">
        <div className="flex items-center gap-2">
          <span className="me-auto text-label-lg">Your plan</span>
          <RingButton icon={<Bell />} interaction="ring" dot aria-label="Notifications" />
          <RingButton icon={<Settings />} interaction="turn" variant="ink" aria-label="Settings" />
        </div>
        <SlideToggle
          aria-label="Billing period"
          options={[
            { value: "monthly", label: "Monthly" },
            { value: "yearly", label: "Yearly" },
          ]}
          value={plan}
          onValueChange={setPlan}
        />
        <Switch layout="row" defaultChecked label="Auto-renew" />
      </Float>
    </div>
  );
}
