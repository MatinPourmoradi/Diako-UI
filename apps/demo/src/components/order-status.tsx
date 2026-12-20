import { Badge } from "diakokit";
import { STATUS_LABEL, type OrderStatus } from "../data/shop.ts";

const TONE = {
  pending: "warning",
  paid: "info",
  shipped: "brand",
  delivered: "success",
  refunded: "neutral",
} as const;

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge tone={TONE[status]} variant="soft" dot>
      {STATUS_LABEL[status]}
    </Badge>
  );
}
