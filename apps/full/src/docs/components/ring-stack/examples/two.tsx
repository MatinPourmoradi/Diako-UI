import { RingStack } from "diakokit";

export default function Two() {
  return (
    <RingStack
      aria-label="Goals"
      rings={[
        { label: "Steps", value: 82, display: "8.2k" },
        { label: "Sleep", value: 60, display: "6 h" },
      ]}
      center={<span className="text-stat-sm">71%</span>}
    />
  );
}
