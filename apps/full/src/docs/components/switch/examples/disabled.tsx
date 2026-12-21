import { Switch } from "diakokit";

export default function Disabled() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Switch disabled label="Off" />
      <Switch disabled defaultChecked label="On" />
    </div>
  );
}
