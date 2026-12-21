import { Checkbox } from "diakokit";

export default function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Checkbox size="sm" defaultChecked label="Small" />
      <Checkbox defaultChecked label="Medium" />
      <Checkbox size="lg" defaultChecked label="Large" />
    </div>
  );
}
