import {
  Button,
  Chip,
  Code,
  ConfirmDialog,
  CopyButton,
  DataTable,
  DateRangePicker,
  DescriptionList,
  Drawer,
  DropdownMenu,
  EmptyState,
  FilterBar,
  IconButton,
  Input,
  Kbd,
  PageHeader,
  SplitButton,
  Stepper,
  Tab,
  TabList,
  Tabs,
  TableToolbar,
  Timeline,
  UserCell,
  useToast,
  type AppliedFilter,
  type DataTableColumn,
  type DateRangeValue,
} from "diakokit";
import {
  CircleCheck,
  CreditCard,
  Download,
  MoreHorizontal,
  PackageCheck,
  Printer,
  RotateCcw,
  Search,
  SearchX,
  Truck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { OrderStatusBadge } from "../components/order-status.tsx";
import { STATUS_LABEL, TODAY, orders as allOrders, type Order, type OrderStatus } from "../data/shop.ts";
import { plain, useFormat } from "../lib/format.ts";
import { useWords } from "../lib/words.ts";

type TabValue = "all" | OrderStatus;
const TABS: TabValue[] = ["all", "pending", "paid", "shipped", "delivered", "refunded"];
/** The local calendar day; toISOString would give the UTC day, which can be the one before. */
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const DAY = 86_400_000;

export function OrdersPage() {
  const { t, term } = useWords();
  const format = useFormat();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const [orders, setOrders] = useState(allOrders);
  const [tab, setTab] = useState<TabValue>("all");
  const [query, setQuery] = useState("");
  const [range, setRange] = useState<DateRangeValue | undefined>();
  const [highValue, setHighValue] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [refunding, setRefunding] = useState<Order | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // "/" jumps to the search field, unless the user is typing somewhere or a dialog is open.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable], [role=dialog]")) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // The open order lives in the URL (?order=6200): it can be shared, and Back closes it.
  const openId = params.get("order");
  const open = orders.find((o) => o.id === `#${openId}`) ?? null;
  const show = (o: Order | null) => setParams(o ? { order: o.id.slice(1) } : {}, { replace: !o });

  const day = (date: string) => format.date(new Date(`${date}T00:00`));
  const filters: AppliedFilter[] = [
    ...(range
      ? [{ id: "date", field: t("Placed", "تاریخ ثبت"), value: `${day(range.from)} – ${day(range.to)}` }]
      : []),
    ...(highValue
      ? [{ id: "value", field: t("Total", "مبلغ"), value: t("over $200", `بیشتر از ${format.money(200)}`) }]
      : []),
  ];

  const q = plain(query);
  const rows = orders.filter(
    (o) =>
      (tab === "all" || o.status === tab) &&
      (!q || o.id.includes(q) || plain(`${o.customer.name} ${term(o.customer.name)}`).includes(q)) &&
      (!range || (iso(o.placed) >= range.from && iso(o.placed) <= range.to)) &&
      (!highValue || o.total > 200),
  );
  const count = (value: TabValue) =>
    value === "all" ? orders.length : orders.filter((o) => o.status === value).length;

  const setStatus = (ids: string[], status: OrderStatus) =>
    setOrders((list) => list.map((o) => (ids.includes(o.id) ? { ...o, status } : o)));

  const markShipped = (chosen: string[]) => {
    // As in the row menu, only a paid order can ship; the rest of a mixed selection stays as it is.
    const ids = orders.filter((o) => o.status === "paid" && chosen.includes(o.id)).map((o) => o.id);
    setSelected([]);
    if (ids.length === 0) {
      toast.show({ title: t("Only paid orders can be shipped", "فقط سفارش‌های پرداخت‌شده ارسال می‌شوند") });
      return;
    }
    setStatus(ids, "shipped");
    toast.show({
      title:
        ids.length === 1
          ? t(`Order ${ids[0]} marked as shipped`, `سفارش ${format.digits(ids[0] ?? "")} ارسال‌شده شد`)
          : t(`${ids.length} orders marked as shipped`, `${format.count(ids.length)} سفارش ارسال‌شده شد`),
      status: "success",
      action: { label: t("Undo", "برگرداندن"), onClick: () => setStatus(ids, "paid") },
    });
  };

  const exportRows = (kind: string) =>
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1200)), {
      loading: t(`Preparing ${kind}…`, `در حال آماده‌سازی ${kind}…`),
      success: t(
        `${rows.length} orders exported as ${kind}`,
        `خروجی ${kind} از ${format.count(rows.length)} سفارش آماده شد`,
      ),
      error: t("Export failed", "خروجی گرفته نشد"),
    });

  const columns: DataTableColumn<Order>[] = [
    {
      id: "id",
      header: t("Order", "سفارش"),
      primary: true,
      sortValue: (o) => Number(o.id.slice(1)),
      cell: (o) => (
        <button
          type="button"
          className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline"
          onClick={() => show(o)}
        >
          {format.digits(o.id)}
        </button>
      ),
    },
    {
      id: "customer",
      header: t("Customer", "مشتری"),
      sortValue: (o) => term(o.customer.name),
      cell: (o) => <UserCell name={term(o.customer.name)} meta={o.customer.email} metaLtr size="sm" />,
    },
    {
      id: "product",
      header: t("Product", "محصول"),
      cell: (o) => `${term(o.product.name)} × ${format.count(o.quantity)}`,
      muted: true,
    },
    { id: "status", header: t("Status", "وضعیت"), cell: (o) => <OrderStatusBadge status={o.status} /> },
    {
      id: "placed",
      header: t("Placed", "تاریخ ثبت"),
      sortValue: (o) => o.placed,
      cell: (o) => format.date(o.placed),
      muted: true,
    },
    {
      id: "total",
      header: t("Total", "مبلغ"),
      align: "end",
      sortValue: (o) => o.total,
      cell: (o) => format.money(o.total),
    },
    {
      id: "actions",
      header: <span className="sr-only">{t("Actions", "کارها")}</span>,
      align: "end",
      width: "3rem",
      cell: (o) => (
        <DropdownMenu
          align="end"
          trigger={
            <IconButton
              variant="ghost"
              size="sm"
              icon={<MoreHorizontal />}
              aria-label={t(`Actions for ${o.id}`, `کارهای سفارش ${format.digits(o.id)}`)}
            />
          }
          items={[
            { label: t("View details", "دیدن جزئیات"), onSelect: () => show(o) },
            {
              label: t("Mark as shipped", "ثبت ارسال"),
              icon: <Truck />,
              disabled: o.status !== "paid",
              onSelect: () => markShipped([o.id]),
            },
            { label: t("Print packing slip", "چاپ برگهٔ بسته‌بندی"), icon: <Printer />, shortcut: "P" },
            { type: "separator" },
            {
              label: t("Refund", "برگشت وجه"),
              icon: <RotateCcw />,
              danger: true,
              disabled: o.status === "refunded",
              onSelect: () => setRefunding(o),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title={t("Orders", "سفارش‌ها")}
        description={t("Everything customers bought, newest first.", "همهٔ خریدهای مشتریان، از تازه‌ترین.")}
        actions={
          <SplitButton
            label={t("Export CSV", "خروجی CSV")}
            leadingIcon={<Download />}
            variant="secondary"
            onClick={() => exportRows("CSV")}
            menuLabel={t("More export formats", "قالب‌های دیگر خروجی")}
            menu={[
              { label: t("Export as Excel", "خروجی Excel"), onSelect: () => exportRows("Excel") },
              { label: t("Export as PDF", "خروجی PDF"), onSelect: () => exportRows("PDF") },
            ]}
          />
        }
      />

      <Tabs
        value={tab}
        onValueChange={(v) => {
          setTab(v as TabValue);
          setPage(1);
        }}
      >
        <TabList aria-label={t("Order status", "وضعیت سفارش")}>
          {TABS.map((value) => (
            <Tab key={value} value={value} badge={format.count(count(value))}>
              {value === "all" ? t("All", "همه") : t(...STATUS_LABEL[value])}
            </Tab>
          ))}
        </TabList>
      </Tabs>

      <div className="grid gap-3">
        <TableToolbar
          count={{
            value: format.count(rows.length),
            label: t(rows.length === 1 ? "order" : "orders", "سفارش"),
          }}
          search={
            <Input
              ref={searchRef}
              type="search"
              aria-label={t("Search orders", "جستجوی سفارش‌ها")}
              placeholder={t("Order number or customer", "شمارهٔ سفارش یا مشتری")}
              leadingIcon={<Search />}
              kbd="/"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          }
          actions={
            selected.length > 0 ? (
              <>
                <span className="text-label-sm text-secondary">
                  {t(`${selected.length} selected`, `${format.count(selected.length)} انتخاب‌شده`)}
                </span>
                <Button size="sm" leadingIcon={<Truck />} onClick={() => markShipped(selected)}>
                  {t("Mark as shipped", "ثبت ارسال")}
                </Button>
              </>
            ) : (
              <DateRangePicker
                aria-label={t("Placed between", "ثبت‌شده در بازهٔ")}
                placeholder={t("Any date", "هر تاریخی")}
                value={range}
                onValueChange={(r) => {
                  setRange(r);
                  setPage(1);
                }}
                presets={[
                  {
                    id: "7",
                    label: t("Last 7 days", "۷ روز گذشته"),
                    range: () => ({ from: iso(new Date(TODAY.getTime() - 7 * DAY)), to: iso(TODAY) }),
                  },
                  {
                    id: "30",
                    label: t("Last 30 days", "۳۰ روز گذشته"),
                    range: () => ({ from: iso(new Date(TODAY.getTime() - 30 * DAY)), to: iso(TODAY) }),
                  },
                ]}
              />
            )
          }
        />
        <div className="flex flex-wrap items-center gap-2">
          <Chip
            selected={highValue}
            onClick={() => {
              setHighValue((v) => !v);
              setPage(1);
            }}
          >
            {t("Over $200", `بیشتر از ${format.money(200)}`)}
          </Chip>
          <Chip
            selected={tab === "pending"}
            onClick={() => {
              setTab(tab === "pending" ? "all" : "pending");
              setPage(1);
            }}
          >
            {t("Needs action", "نیازمند پیگیری")}
          </Chip>
          <span className="ms-auto text-caption text-muted max-sm:hidden">
            {t("Press", "کلید")} <Kbd keys="/" /> {t("to search", "برای جستجو")}
          </span>
        </div>
        {filters.length > 0 && (
          <FilterBar
            filters={filters}
            onRemove={(id) => (id === "date" ? setRange(undefined) : setHighValue(false))}
            onClear={() => {
              setRange(undefined);
              setHighValue(false);
            }}
          />
        )}

        <DataTable
          aria-label={t("Orders", "سفارش‌ها")}
          columns={columns}
          rows={rows}
          getRowId={(o) => o.id}
          rowLabel={(o) => t(`Order ${o.id}`, `سفارش ${format.digits(o.id)}`)}
          defaultSort={{ column: "placed", direction: "desc" }}
          selectable
          selected={selected}
          onSelectedChange={setSelected}
          pageSize={12}
          page={page}
          onPageChange={setPage}
          stackOnMobile
          empty={
            <EmptyState
              icon={<SearchX />}
              title={t("No orders match", "سفارشی پیدا نشد")}
              description={t(
                "Try another word, or clear the filters.",
                "کلمهٔ دیگری بنویسید یا فیلترها را پاک کنید.",
              )}
              actions={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuery("");
                    setRange(undefined);
                    setHighValue(false);
                    setTab("all");
                  }}
                >
                  {t("Clear everything", "پاک کردن همه")}
                </Button>
              }
            />
          }
        />
      </div>

      <Drawer
        open={open !== null}
        onOpenChange={(next) => !next && show(null)}
        title={open ? t(`Order ${open.id}`, `سفارش ${format.digits(open.id)}`) : t("Order", "سفارش")}
        footer={
          open && (
            <>
              <Button
                variant="secondary"
                leadingIcon={<RotateCcw />}
                disabled={open.status === "refunded"}
                onClick={() => setRefunding(open)}
              >
                {t("Refund", "برگشت وجه")}
              </Button>
              <Button
                leadingIcon={<Truck />}
                disabled={open.status !== "paid"}
                onClick={() => markShipped([open.id])}
              >
                {t("Mark as shipped", "ثبت ارسال")}
              </Button>
            </>
          )
        }
      >
        {open && <OrderDetail order={open} />}
      </Drawer>

      <ConfirmDialog
        open={refunding !== null}
        onOpenChange={(next) => !next && setRefunding(null)}
        tone="danger"
        icon={<RotateCcw />}
        title={t(
          `Refund order ${refunding?.id ?? ""}?`,
          `وجه سفارش ${format.digits(refunding?.id ?? "")} برگردد؟`,
        )}
        description={
          refunding &&
          t(
            `${format.money(refunding.total)} goes back to ${refunding.customer.name}. This cannot be undone.`,
            `${format.money(refunding.total)} به ${term(refunding.customer.name)} برمی‌گردد. این کار بازگشت‌پذیر نیست.`,
          )
        }
        confirmLabel={t("Refund", "برگشت وجه")}
        onConfirm={async () => {
          if (!refunding) return;
          await new Promise((resolve) => setTimeout(resolve, 900));
          setStatus([refunding.id], "refunded");
          toast.show({
            title: t(
              `Order ${refunding.id} refunded`,
              `وجه سفارش ${format.digits(refunding.id)} برگشت داده شد`,
            ),
            status: "success",
          });
          setRefunding(null);
        }}
      />
    </>
  );
}

const STEP_ORDER: OrderStatus[] = ["pending", "paid", "shipped", "delivered"];

function OrderDetail({ order }: { order: Order }) {
  const { t, term } = useWords();
  const format = useFormat();
  const reached = STEP_ORDER.indexOf(order.status);
  const tracking = `NW${order.id.slice(1)}TR`;

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-3">
        <UserCell name={term(order.customer.name)} meta={order.customer.email} metaLtr />
        <OrderStatusBadge status={order.status} />
      </div>

      {order.status !== "refunded" && (
        <Stepper
          aria-label={t("Fulfilment", "آماده‌سازی")}
          orientation="horizontal"
          steps={STEP_ORDER.map((s, i) => ({
            id: s,
            title: t(...STATUS_LABEL[s]),
            status:
              i < reached || order.status === "delivered" ? "done" : i === reached ? "current" : "upcoming",
          }))}
        />
      )}

      <DescriptionList
        layout="columns"
        items={[
          {
            label: t("Product", "محصول"),
            value: `${term(order.product.name)} × ${format.count(order.quantity)}`,
          },
          { label: t("Total", "مبلغ"), value: format.money(order.total, 2) },
          { label: t("Placed", "تاریخ ثبت"), value: format.date(order.placed) },
          { label: t("Ship to", "ارسال به"), value: term(order.customer.city) },
          { label: t("SKU", "کد کالا"), value: <Code>{order.product.sku}</Code>, ltr: true },
          {
            label: t("Tracking", "کد رهگیری"),
            value: <CopyButton value={tracking} showValue size="sm" variant="ghost" />,
            ltr: true,
          },
        ]}
      />

      <Timeline
        aria-label={t("Order history", "تاریخچهٔ سفارش")}
        items={[
          ...(order.status === "refunded"
            ? [
                {
                  id: "r",
                  icon: <RotateCcw />,
                  tone: "danger" as const,
                  time: t("Today", "امروز"),
                  content: t("Refunded to the card", "وجه به کارت برگشت"),
                },
              ]
            : []),
          ...(reached >= 3
            ? [
                {
                  id: "d",
                  icon: <CircleCheck />,
                  tone: "success" as const,
                  time: t("Yesterday", "دیروز"),
                  content: t("Delivered", "تحویل شد"),
                },
              ]
            : []),
          ...(reached >= 2
            ? [
                {
                  id: "s",
                  icon: <Truck />,
                  time: t("2 days ago", "۲ روز پیش"),
                  content: t("Handed to the courier", "تحویل پیک شد"),
                },
              ]
            : []),
          ...(reached >= 1 || order.status === "refunded"
            ? [
                {
                  id: "p",
                  icon: <CreditCard />,
                  time: format.date(order.placed),
                  content: t("Payment captured", "پرداخت انجام شد"),
                },
              ]
            : []),
          {
            id: "o",
            icon: <PackageCheck />,
            tone: "brand" as const,
            time: format.date(order.placed),
            content: t("Order placed", "سفارش ثبت شد"),
          },
        ]}
      />
    </div>
  );
}
