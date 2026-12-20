import { Badge, CopyButton, DescriptionList, InlineEdit } from "diakokit";
import { useState } from "react";

export default function Session() {
  const [device, setDevice] = useState("Sara’s MacBook Pro");

  return (
    <DescriptionList
      className="w-full max-w-xl"
      items={[
        { label: "Device", value: <InlineEdit aria-label="Device name" value={device} onSave={setDevice} /> },
        { label: "Status", value: <Badge tone="success">Active</Badge> },
        { label: "IP address", value: "185.143.232.10", ltr: true },
        {
          label: "Session ID",
          value: (
            <span className="inline-flex items-center gap-1">
              <span dir="ltr" className="font-mono text-code">
                ses_8fK2mQ71
              </span>
              <CopyButton value="ses_8fK2mQ71" label="Copy session ID" />
            </span>
          ),
        },
        { label: "Last seen", value: "Today, 09:42" },
      ]}
    />
  );
}
