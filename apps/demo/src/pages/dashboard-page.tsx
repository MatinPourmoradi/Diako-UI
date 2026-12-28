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
} from "diakokit";
import { useState } from "react";
import { Link } from "react-router";
import { MoreInsights, SetupSection } from "../components/dashboard-extras.tsx";
import { OrderStatusBadge } from "../components/order-status.tsx";
import { ordersInRange, revenueOf, revenueSeries, type Order } from "../data/shop.ts";
import { useFormat } from "../lib/format.ts";
import { useWords } from "../lib/words.ts";

type Range = "7" | "30" | "90";
/** StatCard counts numbers (not preformatted strings) from the old value to the new one. */
const USD = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;
const RANGES: Range[] = ["7", "30", "90"];

export function DashboardPage() {
  const { t, term } = useWords();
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
    return {
      ...change,
      "aria-label": t(
        `${change.value} compared with the previous ${days} days`,
        `${change.value} نسبت به ${format.count(days)} روز پیش از آن`,
      ),
    };
  };

  const lastDays = t(`Last ${days} days`, `${format.count(days)} روز گذشته`);
  const series = revenueSeries(days);

  const byCategory = [...Map.groupBy(current, (o) => o.product.category)].map(([category, list]) => ({
    id: category,
    label: term(category),
    value: revenueOf(list),
  }));

  const byProduct = [...Map.groupBy(current, (o) => o.product.name)]
    .map(([name, list]) => ({ name: term(name), revenue: revenueOf(list) }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);
  const best = byProduct[0]?.revenue ?? 1;

  const columns: DataTableColumn<Order>[] = [
    { id: "id", header: t("Order", "سفارش"), cell: (o) => format.digits(o.id), primary: true },
    {
      id: "customer",
      header: t("Customer", "مشتری"),
      cell: (o) => <UserCell name={term(o.customer.name)} meta={term(o.customer.city)} size="sm" />,
    },
    { id: "status", header: t("Status", "وضعیت"), cell: (o) => <OrderStatusBadge status={o.status} /> },
    { id: "date", header: t("Date", "تاریخ"), cell: (o) => format.date(o.placed), muted: true },
    { id: "total", header: t("Total", "مبلغ"), cell: (o) => format.money(o.total), align: "end" },
  ];

  return (
    <>
      <PageHeader
        title={t("Overview", "نمای کلی")}
        description={t(
          "How the store is doing, compared with the period before.",
          "وضعیت فروشگاه در مقایسه با دورهٔ قبل.",
        )}
        actions={
          <SegmentedControl
            aria-label={t("Period", "بازهٔ زمانی")}
            options={RANGES.map((value) => ({
              value,
              label: t(`${value} days`, `${format.count(Number(value))} روز`),
            }))}
            value={range}
            onChange={(value) => setRange(value)}
          />
        }
      />
      <SetupSection />
      <Grid>
        <GridItem span={3} mobileSpan={6}>
          <StatCard
            label={t("Revenue", "درآمد")}
            value={revenue}
            format={USD}
            delta={delta(revenue, revenueOf(previous))}
            meta={lastDays}
          />
        </GridItem>
        <GridItem span={3} mobileSpan={6}>
          <StatCard
            label={t("Orders", "سفارش‌ها")}
            value={current.length}
            delta={delta(current.length, previous.length)}
            meta={lastDays}
          />
        </GridItem>
        <GridItem span={3} mobileSpan={6}>
          <StatCard
            label={t("Average order", "میانگین سفارش")}
            value={Math.round(average)}
            format={USD}
            delta={delta(average, previousAverage)}
            meta={t("Refunds left out", "بدون سفارش‌های برگشتی")}
          />
        </GridItem>
        <GridItem span={3} mobileSpan={6}>
          <StatCard
            label={t("Customers", "مشتریان")}
            value={customers}
            delta={delta(customers, previousCustomers)}
            meta={t("Who ordered at least once", "با دست‌کم یک سفارش")}
          />
        </GridItem>

        <GridItem span={8}>
          <Card
            title={t("Revenue", "درآمد")}
            description={days > 30 ? t("Per week", "هفتگی") : t("Per day", "روزانه")}
          >
            <LineChart
              aria-label={t(`Revenue over the last ${days} days`, `درآمد ${format.count(days)} روز گذشته`)}
              height={300}
              labels={series.labels.map(format.date)}
              series={[{ id: "revenue", label: t("Revenue", "درآمد"), data: series.values }]}
              formatValue={(v) => format.money(v)}
              smooth
            />
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card title={t("Sales by category", "فروش هر دسته")}>
            <DonutChart
              aria-label={t("Revenue by category", "درآمد هر دسته")}
              parts={byCategory}
              total={format.money(revenue)}
              totalLabel={t("Revenue", "درآمد")}
              formatValue={(v) => format.money(v)}
            />
          </Card>
        </GridItem>

        <GridItem span={8}>
          <Card
            title={t("Latest orders", "آخرین سفارش‌ها")}
            actions={
              <Button variant="ghost" size="sm" render={<Link to="/orders" />}>
                {t("All orders", "همهٔ سفارش‌ها")}
              </Button>
            }
          >
            <DataTable
              aria-label={t("Latest orders", "آخرین سفارش‌ها")}
              columns={columns}
              rows={current.slice(0, 6)}
              getRowId={(o) => o.id}
              stackOnMobile
            />
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card title={t("Best sellers", "پرفروش‌ها")}>
            <RankList
              aria-label={t("Best-selling products by revenue", "پرفروش‌ترین محصولات بر اساس درآمد")}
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
