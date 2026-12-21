import { Switch } from "diakokit";

export default function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Switch size="sm" defaultChecked label="Small" />
      <Switch defaultChecked label="Medium" />
      <Switch size="lg" defaultChecked label="Large" />
    </div>
  );
}
