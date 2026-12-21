import { StatusDot } from "diakokit";

const SERVICES = [
  { name: "API", tone: "success", state: "Operational" },
  { name: "Webhooks", tone: "warning", state: "Degraded", pulse: true },
  { name: "Exports", tone: "danger", state: "Down", pulse: true },
  { name: "Search", tone: "neutral", state: "Maintenance" },
] as const;

export default function InList() {
  return (
    <ul className="flex w-full max-w-sm flex-col divide-y divide-subtle">
      {SERVICES.map((service) => (
        <li key={service.name} className="flex items-center justify-between py-2.5 text-body">
          {service.name}
          <StatusDot tone={service.tone} pulse={"pulse" in service}>
            {service.state}
          </StatusDot>
        </li>
      ))}
    </ul>
  );
}
