import { StatCard } from "diakokit";

export default function Hero() {
  // One hero figure per page.
  return (
    <StatCard
      size="hero"
      label="Authorized runs"
      value={1395}
      meta="This week"
      delta={{ value: "+12%", direction: "up", "aria-label": "up 12 percent" }}
    />
  );
}
