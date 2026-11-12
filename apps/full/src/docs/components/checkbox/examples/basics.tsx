import { Checkbox } from "@halo/ui";

export default function Basics() {
  return (
    <div className="flex flex-col gap-4">
      <Checkbox label="Remember this device" defaultChecked />
      <Checkbox label="Send weekly report" description="Every Monday at 09:00, to all workspace admins." />
      <Checkbox label="I accept the terms" invalid />
      <Checkbox label="Managed by your organisation" disabled defaultChecked />
    </div>
  );
}
