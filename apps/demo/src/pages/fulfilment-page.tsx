import {
  Avatar,
  AvatarGroup,
  KanbanBoard,
  KanbanCard,
  PageHeader,
  RailButton,
  StatusDot,
  useToast,
  type KanbanColumn,
} from "diakokit";
import { Printer } from "lucide-react";
import { useState } from "react";
import { orders } from "../data/shop.ts";
import { useFormat } from "../lib/format.ts";

interface Parcel {
  id: string;
  title: string;
  customer: string;
  total: number;
  express: boolean;
  packer: string;
}

const TEAM = ["Omid Rahimi", "Lena Weber", "Kian Moradi"];
const COLUMNS = [
  { id: "to-pack", title: "To pack" },
  { id: "packing", title: "Packing" },
  { id: "ready", title: "Ready to ship" },
  { id: "shipped", title: "Shipped" },
];

const initial = (): KanbanColumn<Parcel>[] => {
  const open = orders.filter((o) => o.status === "paid" || o.status === "shipped").slice(0, 16);
  return COLUMNS.map((column, c) => ({
    ...column,
    cards: open
      .filter((_, i) => i % COLUMNS.length === c)
      .map((o, i) => ({
        id: o.id,
        title: `${o.id} · ${o.product.name}`,
        customer: o.customer.name,
        total: o.total,
        express: o.total > 200,
        packer: TEAM[i % TEAM.length] ?? "",
      })),
  }));
};

export function FulfilmentPage() {
  const format = useFormat();
  const toast = useToast();
  const [columns, setColumns] = useState(initial);

  const move = (cardId: string, toColumnId: string, index: number) => {
    // Side effects stay outside the state updater (StrictMode runs updaters twice).
    if (toColumnId === "shipped") toast.show({ title: `${cardId} handed to the courier`, status: "success" });
    moveCard(cardId, toColumnId, index);
  };

  const moveCard = (cardId: string, toColumnId: string, index: number) =>
    setColumns((list) => {
      const card = list.flatMap((c) => c.cards).find((c) => c.id === cardId);
      if (!card) return list;
      const without = list.map((c) => ({ ...c, cards: c.cards.filter((x) => x.id !== cardId) }));
      const next = without.map((c) =>
        c.id === toColumnId
          ? { ...c, cards: [...c.cards.slice(0, index), card, ...c.cards.slice(index)] }
          : c,
      );
      return next;
    });

  return (
    <>
      <PageHeader
        title="Fulfilment"
        description="Drag a parcel to the next step, or use its Move menu with the keyboard."
        actions={
          <div className="flex items-center gap-3">
            <StatusDot tone="success" pulse>
              Courier pickup at 16:00
            </StatusDot>
            <RailButton
              icon={<Printer />}
              aria-label="Print all packing slips"
              onClick={() => toast.show({ title: "Packing slips sent to the printer" })}
            />
            <AvatarGroup max={3} size="sm">
              {TEAM.map((name) => (
                <Avatar key={name} name={name} status="online" />
              ))}
            </AvatarGroup>
          </div>
        }
      />
      <KanbanBoard
        aria-label="Parcels by step"
        columns={columns}
        onMove={move}
        getCardLabel={(p) => p.title}
        renderCard={(p) => (
          <KanbanCard
            title={p.title}
            tag={p.express ? { label: "Express", tone: "danger" } : { label: "Standard", tone: "neutral" }}
            meta={`${p.customer} · ${format.money(p.total)}`}
            assignee={<Avatar name={p.packer} size="xs" />}
          />
        )}
      />
    </>
  );
}
