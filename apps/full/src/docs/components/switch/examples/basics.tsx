import { Switch } from "diakokit";

export default function Basics() {
  return (
    <div className="flex flex-col gap-4">
      <Switch label="Email notifications" defaultChecked />
      <Switch label="Two-factor authentication" />
      <Switch label="Audit log export" disabled />
      <Switch aria-label="Dark mode" />
    </div>
  );
}
