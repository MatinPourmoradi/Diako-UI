import { Badge } from "diakokit";
import { STATUS_LABEL, type OrderStatus } from "../data/shop.ts";
import { useWords } from "../lib/words.ts";

const TONE = {
  pending: "warning",
  paid: "info",
  shipped: "brand",
  delivered: "success",
  refunded: "neutral",
} as const;

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { t } = useWords();
  return (
    <Badge tone={TONE[status]} variant="soft" dot>
      {t(...STATUS_LABEL[status])}
    </Badge>
  );
}
