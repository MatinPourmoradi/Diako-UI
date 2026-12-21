import { Checkbox } from "diakokit";
import { useState } from "react";

const CHANNELS = ["Email", "SMS", "Push", "Slack"];

export default function Group() {
  const [picked, setPicked] = useState<string[]>(["Email"]);
  const toggle = (channel: string, on: boolean) =>
    setPicked((list) => (on ? [...list, channel] : list.filter((item) => item !== channel)));
  const all = picked.length === CHANNELS.length;
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 text-label text-field-label">Notify me by</legend>
      <Checkbox
        checked={all}
        indeterminate={!all && picked.length > 0}
        onCheckedChange={(on) => setPicked(on ? CHANNELS : [])}
        label="All channels"
      />
      <div className="flex flex-col gap-3 ps-8">
        {CHANNELS.map((channel) => (
          <Checkbox
            key={channel}
            checked={picked.includes(channel)}
            onCheckedChange={(on) => toggle(channel, on)}
            label={channel}
          />
        ))}
      </div>
      <p className="text-body-sm text-muted">{picked.length} selected</p>
    </fieldset>
  );
}
