import {
  Button,
  Card,
  DataTable,
  DonutChart,
  Grid,
  GridItem,
  LineChart,
  PageHeader,
  RankList,
  SegmentedControl,
  StatCard,
  UserCell,
  type DataTableColumn,
} from "halokit";
import { useState } from "react";
import { Link } from "react-router";
import { MoreInsights, SetupSection } from "../components/dashboard-extras.tsx";
import { OrderStatusBadge } from "../components/order-status.tsx";
import { ordersInRange, revenueOf, revenueSeries, type Order } from "../data/shop.ts";
import { useFormat } from "../lib/format.ts";

type Range = "7" | "30" | "90";
/** StatCard counts numbers (not preformatted strings) from the old value to the new one. */
const USD = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;
const RANGES: { value: Range; label: string }[] = [
  { value: "7", label: "7 days" },
  { value: "30", label: "30 days" },
  { value: "90", label: "90 days" },
];

export function DashboardPage() {
  const [range, setRange] = useState<Range>("30");
  const format = useFormat();
  const days = Number(range);
  const { current, previous } = ordersInRange(days);

  const revenue = revenueOf(current);
  const customers = new Set(current.map((o) => o.customer.id)).size;
  const previousCustomers = new Set(previous.map((o) => o.customer.id)).size;
  const average = current.length ? revenue / current.length : 0;
  const previousAverage = previous.length ? revenueOf(previous) / previous.length : 0;

  const delta = (now: number, before: number) => {
    const change = format.change(now, before);
    return { ...change, "aria-label": `${change.value} compared with the previous ${days} days` };
  };

  const series = revenueSeries(days);

  const byCategory = [...Map.groupBy(current, (o) => o.product.category)].map(([category, list]) => ({
    id: category,
    label: category,
    value: revenueOf(list),
  }));

  const byProduct = [...Map.groupBy(current, (o) => o.product.name)]
    .map(([name, list]) => ({ name, revenue: revenueOf(list) }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);
  const best = byProduct[0]?.revenue ?? 1;

  const columns: DataTableColumn<Order>[] = [
    { id: "id", header: "Order", cell: (o) => o.id, primary: true },
    {
      id: "customer",
      header: "Customer",
      cell: (o) => <UserCell name={o.customer.name} meta={o.customer.city} size="sm" />,
    },
    { id: "status", header: "Status", cell: (o) => <OrderStatusBadge status={o.status} /> },
    { id: "date", header: "Date", cell: (o) => format.date(o.placed), muted: true },
    { id: "total", header: "Total", cell: (o) => format.money(o.total), align: "end" },
  ];

  return (
    <>
      <PageHeader
        title="Overview"
        description="How the store is doing, compared with the period before."
        actions={
          <SegmentedControl
            aria-label="Period"
            options={RANGES}
            value={range}
            onChange={(value) => setRange(value)}
          />
        }
      />
      <SetupSection />
      <Grid>
        <GridItem span={3} mobileSpan={6}>
          <StatCard
            label="Revenue"
            value={revenue}
            format={USD}
            delta={delta(revenue, revenueOf(previous))}
            meta={`Last ${days} days`}
          />
        </GridItem>
        <GridItem span={3} mobileSpan={6}>
          <StatCard
            label="Orders"
            value={current.length}
            delta={delta(current.length, previous.length)}
            meta={`Last ${days} days`}
          />
        </GridItem>
        <GridItem span={3} mobileSpan={6}>
          <StatCard
            label="Average order"
            value={Math.round(average)}
            format={USD}
            delta={delta(average, previousAverage)}
            meta="Refunds left out"
          />
        </GridItem>
        <GridItem span={3} mobileSpan={6}>
          <StatCard
            label="Customers"
            value={customers}
            delta={delta(customers, previousCustomers)}
            meta="Who ordered at least once"
          />
        </GridItem>

        <GridItem span={8}>
          <Card title="Revenue" description={days > 30 ? "Per week" : "Per day"}>
            <LineChart
              aria-label={`Revenue over the last ${days} days`}
              height={300}
              labels={series.labels.map(format.date)}
              series={[{ id: "revenue", label: "Revenue", data: series.values }]}
              formatValue={(v) => format.money(v)}
              smooth
            />
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card title="Sales by category">
            <div className="grid flex-1 place-items-center">
              <DonutChart
                aria-label="Revenue by category"
                parts={byCategory}
                total={format.money(revenue)}
                totalLabel="Revenue"
                formatValue={(v) => format.money(v)}
              />
            </div>
          </Card>
        </GridItem>

        <GridItem span={8}>
          <Card
            title="Latest orders"
            actions={
              <Button variant="ghost" size="sm" render={<Link to="/orders" />}>
                All orders
              </Button>
            }
          >
            <DataTable
              aria-label="Latest orders"
              columns={columns}
              rows={current.slice(0, 6)}
              getRowId={(o) => o.id}
              stackOnMobile
            />
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card title="Best sellers">
            <RankList
              aria-label="Best-selling products by revenue"
              items={byProduct.map((p) => ({
                label: p.name,
                value: format.money(p.revenue),
                share: Math.round((p.revenue / best) * 100),
              }))}
            />
          </Card>
        </GridItem>
      </Grid>
      <MoreInsights />
    </>
  );
}
