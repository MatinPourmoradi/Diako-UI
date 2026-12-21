import { Badge } from "diakokit";

const ORDERS = [
  { id: "#1042", status: "Paid", tone: "success" },
  { id: "#1043", status: "Pending", tone: "warning" },
  { id: "#1044", status: "Refunded", tone: "neutral" },
  { id: "#1045", status: "Failed", tone: "danger" },
] as const;

export default function InContext() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <h3 className="flex items-center gap-2 text-h4">
        Orders{" "}
        <Badge variant="soft" tone="brand">
          Beta
        </Badge>
      </h3>
      <ul className="flex flex-col divide-y divide-subtle">
        {ORDERS.map((order) => (
          <li key={order.id} className="flex items-center justify-between py-2 text-body">
            <span className="tabular-nums">{order.id}</span>
            <Badge variant="soft" tone={order.tone} dot>
              {order.status}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}
