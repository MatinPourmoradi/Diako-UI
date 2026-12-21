import { Select } from "diakokit";

const PLANS = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "enterprise", label: "Enterprise", description: "Contact sales", disabled: true },
];

export default function DisabledOptions() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Select aria-label="Plan" options={PLANS} defaultValue="free" />
      <Select aria-label="Plan (disabled)" options={PLANS} defaultValue="pro" disabled />
    </div>
  );
}
