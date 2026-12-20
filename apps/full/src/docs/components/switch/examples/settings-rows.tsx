import { Switch } from "diakokit";

export default function SettingsRows() {
  // Settings lists: the label states the setting, the switch sits at inline-end.
  return (
    <div className="flex w-full max-w-md flex-col divide-y divide-subtle">
      <div className="py-3">
        <Switch
          layout="row"
          label="Session alerts"
          description="Notify me when a new device signs in."
          defaultChecked
        />
      </div>
      <div className="py-3">
        <Switch layout="row" label="Weekly digest" description="A summary of activity every Monday." />
      </div>
    </div>
  );
}
