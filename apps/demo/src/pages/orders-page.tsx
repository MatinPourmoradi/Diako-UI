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
import { useFormat } from "../lib/format.ts";

type TabValue = "all" | OrderStatus;
const TABS: TabValue[] = ["all", "pending", "paid", "shipped", "delivered", "refunded"];
/** The local calendar day; toISOString would give the UTC day, which can be the one before. */
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const DAY = 86_400_000;

export function OrdersPage() {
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
    ...(range ? [{ id: "date", field: "Placed", value: `${day(range.from)} – ${day(range.to)}` }] : []),
    ...(highValue ? [{ id: "value", field: "Total", value: "over $200" }] : []),
  ];

  const q = query.trim().toLowerCase();
  const rows = orders.filter(
    (o) =>
      (tab === "all" || o.status === tab) &&
      (!q || o.id.includes(q) || o.customer.name.toLowerCase().includes(q)) &&
      (!range || (iso(o.placed) >= range.from && iso(o.placed) <= range.to)) &&
      (!highValue || o.total > 200),
  );
  const count = (t: TabValue) => (t === "all" ? orders.length : orders.filter((o) => o.status === t).length);

  const setStatus = (ids: string[], status: OrderStatus) =>
    setOrders((list) => list.map((o) => (ids.includes(o.id) ? { ...o, status } : o)));

  const markShipped = (chosen: string[]) => {
    // As in the row menu, only a paid order can ship; the rest of a mixed selection stays as it is.
    const ids = orders.filter((o) => o.status === "paid" && chosen.includes(o.id)).map((o) => o.id);
    setSelected([]);
    if (ids.length === 0) {
      toast.show({ title: "Only paid orders can be shipped" });
      return;
    }
    setStatus(ids, "shipped");
    toast.show({
      title:
        ids.length === 1 ? `Order ${ids[0]} marked as shipped` : `${ids.length} orders marked as shipped`,
      status: "success",
      action: { label: "Undo", onClick: () => setStatus(ids, "paid") },
    });
  };

  const exportRows = (kind: string) =>
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1200)), {
      loading: `Preparing ${kind}…`,
      success: `${rows.length} orders exported as ${kind}`,
      error: "Export failed",
    });

  const columns: DataTableColumn<Order>[] = [
    {
      id: "id",
      header: "Order",
      primary: true,
      sortValue: (o) => Number(o.id.slice(1)),
      cell: (o) => (
        <button
          type="button"
          className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline"
          onClick={() => show(o)}
        >
          {o.id}
        </button>
      ),
    },
    {
      id: "customer",
      header: "Customer",
      sortValue: (o) => o.customer.name,
      cell: (o) => <UserCell name={o.customer.name} meta={o.customer.email} metaLtr size="sm" />,
    },
    { id: "product", header: "Product", cell: (o) => `${o.product.name} × ${o.quantity}`, muted: true },
    { id: "status", header: "Status", cell: (o) => <OrderStatusBadge status={o.status} /> },
    {
      id: "placed",
      header: "Placed",
      sortValue: (o) => o.placed,
      cell: (o) => format.date(o.placed),
      muted: true,
    },
    {
      id: "total",
      header: "Total",
      align: "end",
      sortValue: (o) => o.total,
      cell: (o) => format.money(o.total),
    },
    {
      id: "actions",
      header: <span className="sr-only">Actions</span>,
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
              aria-label={`Actions for ${o.id}`}
            />
          }
          items={[
            { label: "View details", onSelect: () => show(o) },
            {
              label: "Mark as shipped",
              icon: <Truck />,
              disabled: o.status !== "paid",
              onSelect: () => markShipped([o.id]),
            },
            { label: "Print packing slip", icon: <Printer />, shortcut: "P" },
            { type: "separator" },
            {
              label: "Refund",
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
        title="Orders"
        description="Everything customers bought, newest first."
        actions={
          <SplitButton
            label="Export CSV"
            leadingIcon={<Download />}
            variant="secondary"
            onClick={() => exportRows("CSV")}
            menuLabel="More export formats"
            menu={[
              { label: "Export as Excel", onSelect: () => exportRows("Excel") },
              { label: "Export as PDF", onSelect: () => exportRows("PDF") },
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
        <TabList aria-label="Order status">
          {TABS.map((t) => (
            <Tab key={t} value={t} badge={format.count(count(t))}>
              {t === "all" ? "All" : STATUS_LABEL[t]}
            </Tab>
          ))}
        </TabList>
      </Tabs>

      <div className="grid gap-3">
        <TableToolbar
          count={{ value: format.count(rows.length), label: rows.length === 1 ? "order" : "orders" }}
          search={
            <Input
              ref={searchRef}
              type="search"
              aria-label="Search orders"
              placeholder="Order number or customer"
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
                <span className="text-label-sm text-secondary">{selected.length} selected</span>
                <Button size="sm" leadingIcon={<Truck />} onClick={() => markShipped(selected)}>
                  Mark as shipped
                </Button>
              </>
            ) : (
              <DateRangePicker
                aria-label="Placed between"
                placeholder="Any date"
                value={range}
                onValueChange={(r) => {
                  setRange(r);
                  setPage(1);
                }}
                presets={[
                  {
                    id: "7",
                    label: "Last 7 days",
                    range: () => ({ from: iso(new Date(TODAY.getTime() - 7 * DAY)), to: iso(TODAY) }),
                  },
                  {
                    id: "30",
                    label: "Last 30 days",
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
            Over $200
          </Chip>
          <Chip
            selected={tab === "pending"}
            onClick={() => {
              setTab(tab === "pending" ? "all" : "pending");
              setPage(1);
            }}
          >
            Needs action
          </Chip>
          <span className="ms-auto text-caption text-muted max-sm:hidden">
            Press <Kbd keys="/" /> to search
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
          aria-label="Orders"
          columns={columns}
          rows={rows}
          getRowId={(o) => o.id}
          rowLabel={(o) => `Order ${o.id}`}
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
              title="No orders match"
              description="Try another word, or clear the filters."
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
                  Clear everything
                </Button>
              }
            />
          }
        />
      </div>

      <Drawer
        open={open !== null}
        onOpenChange={(next) => !next && show(null)}
        title={open ? `Order ${open.id}` : "Order"}
        footer={
          open && (
            <>
              <Button
                variant="secondary"
                leadingIcon={<RotateCcw />}
                disabled={open.status === "refunded"}
                onClick={() => setRefunding(open)}
              >
                Refund
              </Button>
              <Button
                leadingIcon={<Truck />}
                disabled={open.status !== "paid"}
                onClick={() => markShipped([open.id])}
              >
                Mark as shipped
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
        title={`Refund order ${refunding?.id ?? ""}?`}
        description={
          refunding &&
          `${format.money(refunding.total)} goes back to ${refunding.customer.name}. This cannot be undone.`
        }
        confirmLabel="Refund"
        onConfirm={async () => {
          if (!refunding) return;
          await new Promise((resolve) => setTimeout(resolve, 900));
          setStatus([refunding.id], "refunded");
          toast.show({ title: `Order ${refunding.id} refunded`, status: "success" });
          setRefunding(null);
        }}
      />
    </>
  );
}

const STEP_ORDER: OrderStatus[] = ["pending", "paid", "shipped", "delivered"];

function OrderDetail({ order }: { order: Order }) {
  const format = useFormat();
  const reached = STEP_ORDER.indexOf(order.status);
  const tracking = `NW${order.id.slice(1)}TR`;

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-3">
        <UserCell name={order.customer.name} meta={order.customer.email} metaLtr />
        <OrderStatusBadge status={order.status} />
      </div>

      {order.status !== "refunded" && (
        <Stepper
          aria-label="Fulfilment"
          orientation="horizontal"
          steps={STEP_ORDER.map((s, i) => ({
            id: s,
            title: STATUS_LABEL[s],
            status:
              i < reached || order.status === "delivered" ? "done" : i === reached ? "current" : "upcoming",
          }))}
        />
      )}

      <DescriptionList
        layout="columns"
        items={[
          { label: "Product", value: `${order.product.name} × ${order.quantity}` },
          { label: "Total", value: format.money(order.total, 2) },
          { label: "Placed", value: format.date(order.placed) },
          { label: "Ship to", value: order.customer.city },
          { label: "SKU", value: <Code>{order.product.sku}</Code>, ltr: true },
          {
            label: "Tracking",
            value: <CopyButton value={tracking} showValue size="sm" variant="ghost" />,
            ltr: true,
          },
        ]}
      />

      <Timeline
        aria-label="Order history"
        items={[
          ...(order.status === "refunded"
            ? [
                {
                  id: "r",
                  icon: <RotateCcw />,
                  tone: "danger" as const,
                  time: "Today",
                  content: "Refunded to the card",
                },
              ]
            : []),
          ...(reached >= 3
            ? [
                {
                  id: "d",
                  icon: <CircleCheck />,
                  tone: "success" as const,
                  time: "Yesterday",
                  content: "Delivered",
                },
              ]
            : []),
          ...(reached >= 2
            ? [{ id: "s", icon: <Truck />, time: "2 days ago", content: "Handed to the courier" }]
            : []),
          ...(reached >= 1 || order.status === "refunded"
            ? [
                {
                  id: "p",
                  icon: <CreditCard />,
                  time: format.date(order.placed),
                  content: "Payment captured",
                },
              ]
            : []),
          {
            id: "o",
            icon: <PackageCheck />,
            tone: "brand" as const,
            time: format.date(order.placed),
            content: "Order placed",
          },
        ]}
      />
    </div>
  );
}
