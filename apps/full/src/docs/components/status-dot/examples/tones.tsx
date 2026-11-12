import { StatusDot } from "@halo/ui";

export default function Tones() {
  return (
    <>
      <StatusDot tone="success">Online</StatusDot>
      <StatusDot tone="warning">Degraded</StatusDot>
      <StatusDot tone="danger">Offline</StatusDot>
      <StatusDot tone="info">Syncing</StatusDot>
      <StatusDot tone="brand">Assigned</StatusDot>
      <StatusDot>Unknown</StatusDot>
    </>
  );
}
