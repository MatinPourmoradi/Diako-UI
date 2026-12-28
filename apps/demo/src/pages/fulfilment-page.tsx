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
import { useWords, type Words } from "../lib/words.ts";

interface Parcel {
  id: string;
  product: string;
  customer: string;
  total: number;
  express: boolean;
  packer: string;
}

const TEAM = ["Omid Rahimi", "Lena Weber", "Kian Moradi"];
const COLUMNS: { id: string; title: Words }[] = [
  { id: "to-pack", title: ["To pack", "در صف بسته‌بندی"] },
  { id: "packing", title: ["Packing", "در حال بسته‌بندی"] },
  { id: "ready", title: ["Ready to ship", "آمادهٔ ارسال"] },
  { id: "shipped", title: ["Shipped", "ارسال‌شده"] },
];

const initial = () => {
  const open = orders.filter((o) => o.status === "paid" || o.status === "shipped").slice(0, 16);
  return COLUMNS.map((column, c) => ({
    id: column.id,
    cards: open
      .filter((_, i) => i % COLUMNS.length === c)
      .map((o, i): Parcel => ({
        id: o.id,
        product: o.product.name,
        customer: o.customer.name,
        total: o.total,
        express: o.total > 200,
        packer: TEAM[i % TEAM.length] ?? "",
      })),
  }));
};

export function FulfilmentPage() {
  const { t, term } = useWords();
  const format = useFormat();
  const toast = useToast();
  const [parcels, setColumns] = useState(initial);
  const columns: KanbanColumn<Parcel>[] = parcels.map((column, i) => ({
    ...column,
    title: t(...(COLUMNS[i]?.title ?? ["", ""])),
  }));
  const titleOf = (p: Parcel) => `${format.digits(p.id)} · ${term(p.product)}`;

  const move = (cardId: string, toColumnId: string, index: number) => {
    // Side effects stay outside the state updater (StrictMode runs updaters twice).
    if (toColumnId === "shipped")
      toast.show({
        title: t(`${cardId} handed to the courier`, `${format.digits(cardId)} به پیک تحویل شد`),
        status: "success",
      });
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
        title={t("Fulfilment", "آماده‌سازی")}
        description={t(
          "Drag a parcel to the next step, or use its Move menu with the keyboard.",
          "بسته را به مرحلهٔ بعد بکشید، یا با کیبورد از منوی جابه‌جایی آن استفاده کنید.",
        )}
        actions={
          <div className="flex items-center gap-3">
            <StatusDot tone="success" pulse>
              {t("Courier pickup at 16:00", "پیک ساعت ۱۶:۰۰ می‌آید")}
            </StatusDot>
            <RailButton
              icon={<Printer />}
              aria-label={t("Print all packing slips", "چاپ همهٔ برگه‌های بسته‌بندی")}
              onClick={() =>
                toast.show({
                  title: t("Packing slips sent to the printer", "برگه‌های بسته‌بندی به چاپگر فرستاده شد"),
                })
              }
            />
            <AvatarGroup max={3} size="sm">
              {TEAM.map((name) => (
                <Avatar key={name} name={term(name)} status="online" />
              ))}
            </AvatarGroup>
          </div>
        }
      />
      <KanbanBoard
        aria-label={t("Parcels by step", "بسته‌ها در هر مرحله")}
        columns={columns}
        onMove={move}
        getCardLabel={titleOf}
        renderCard={(p) => (
          <KanbanCard
            title={titleOf(p)}
            tag={
              p.express
                ? { label: t("Express", "فوری"), tone: "danger" }
                : { label: t("Standard", "عادی"), tone: "neutral" }
            }
            meta={`${term(p.customer)} · ${format.money(p.total)}`}
            assignee={<Avatar name={term(p.packer)} size="xs" />}
          />
        )}
      />
    </>
  );
}
