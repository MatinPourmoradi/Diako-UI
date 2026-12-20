import {
  Banner,
  BarChart,
  Button,
  Card,
  ChartCard,
  Gauge,
  Grid,
  GridItem,
  Heatmap,
  List,
  ListItem,
  OnboardingChecklist,
  ProgressRing,
  SectionHeader,
  Sparkline,
  Tooltip,
} from "halokit";
import { Info, Rocket } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { CATEGORIES, TODAY, orders, ordersInRange, revenueOf } from "../data/shop.ts";
import { useFormat } from "../lib/format.ts";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY = 86_400_000;
const MONTHLY_GOAL = 24_000;

/** The setup banner and checklist a new store owner sees first. */
export function SetupSection() {
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(false);
  const [steps, setSteps] = useState([
    { id: "store", title: "Name your store", done: true },
    { id: "product", title: "Add your first product", done: true },
    {
      id: "payments",
      title: "Connect payments",
      description: "Get paid out every week.",
      done: false,
    },
    { id: "domain", title: "Use your own domain", description: "shop.northwind.com", done: false },
  ]);
  const finish = (id: string) =>
    setSteps((list) => list.map((s) => (s.id === id ? { ...s, done: true } : s)));

  return (
    <>
      <Banner tone="brand" icon={<Rocket />} dismissKey="demo-launch-banner">
        Winter sale starts on 1 January. Schedule your discounts on the Marketing page.
      </Banner>
      {!hidden && (
        <OnboardingChecklist
          title="Finish setting up your store"
          onDismiss={() => setHidden(true)}
          steps={steps.map((s) =>
            s.done
              ? s
              : {
                  ...s,
                  action: {
                    label: s.id === "payments" ? "Connect" : "Set up",
                    onClick: () => (s.id === "payments" ? navigate("/settings") : finish(s.id)),
                  },
                },
          )}
        />
      )}
    </>
  );
}

/** Deeper charts under the KPI row: when people order, how the month is going, trends per category. */
export function MoreInsights() {
  const format = useFormat();
  const { current } = ordersInRange(28);

  // Orders per weekday, this period against the one before.
  const { previous } = ordersInRange(28);
  const perWeekday = (list: typeof current) =>
    WEEKDAYS.map((_, d) => list.filter((o) => (o.placed.getDay() + 6) % 7 === d).length);

  // Weekday × time of day.
  const SLOTS = ["0–6", "6–10", "10–14", "14–18", "18–22", "22–24"];
  const slotOf = (h: number) => (h < 6 ? 0 : h < 10 ? 1 : h < 14 ? 2 : h < 18 ? 3 : h < 22 ? 4 : 5);
  const heat = SLOTS.map((_, slot) =>
    WEEKDAYS.map(
      (_, d) =>
        current.filter((o) => (o.placed.getDay() + 6) % 7 === d && slotOf(o.placed.getHours()) === slot)
          .length,
    ),
  );

  // This month against the goal.
  const monthStart = new Date(TODAY.getFullYear(), TODAY.getMonth(), 1).getTime();
  const monthRevenue = revenueOf(orders.filter((o) => o.placed.getTime() >= monthStart));
  const shipped = current.filter((o) => o.status === "delivered" || o.status === "shipped").length;
  const onTime = Math.round((shipped / Math.max(1, current.length)) * 100);

  // Twelve weeks of revenue per category, for the sparklines.
  const weekly = (category: string) =>
    Array.from({ length: 12 }, (_, w) => {
      const end = TODAY.getTime() - (11 - w) * 7 * DAY;
      return revenueOf(
        orders.filter(
          (o) =>
            o.product.category === category &&
            o.placed.getTime() <= end &&
            o.placed.getTime() > end - 7 * DAY,
        ),
      );
    });

  // Daily orders and revenue for the last 30 days, for the ChartCard.
  const daily = Array.from({ length: 30 }, (_, i) => {
    const day = new Date(TODAY.getTime() - (29 - i) * DAY);
    const list = orders.filter((o) => o.placed.toDateString() === day.toDateString());
    return { day, count: list.length, revenue: revenueOf(list) };
  });
  const [focused, setFocused] = useState("revenue");

  return (
    <>
      <SectionHeader
        title="When and how people buy"
        description="The last four weeks."
        actions={
          <Tooltip content="Times are in the store's time zone (Tehran).">
            <Button variant="ghost" size="sm" leadingIcon={<Info />}>
              Time zone
            </Button>
          </Tooltip>
        }
      />
      <Grid>
        <GridItem span={6}>
          <Card title="Orders by weekday" description="Against the four weeks before">
            <BarChart
              aria-label="Orders per weekday"
              height={330}
              categories={WEEKDAYS}
              series={[
                { id: "now", label: "Last 4 weeks", data: perWeekday(current) },
                { id: "before", label: "4 weeks before", data: perWeekday(previous) },
              ]}
            />
          </Card>
        </GridItem>
        <GridItem span={6}>
          <Card title="Busy hours" description="Orders by weekday and time of day">
            <Heatmap
              aria-label="Orders by weekday and time of day"
              rows={SLOTS}
              columns={WEEKDAYS}
              values={heat}
            />
          </Card>
        </GridItem>

        <GridItem span={4}>
          <Card title="December goal">
            <div className="grid flex-1 place-items-center">
              <Gauge
                value={monthRevenue}
                max={MONTHLY_GOAL}
                label={`of ${format.money(MONTHLY_GOAL)}`}
                formatValue={(v) => format.money(v)}
              />
            </div>
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card title="Shipped on time" description="Orders sent within two days">
            <div className="grid flex-1 place-items-center">
              <ProgressRing
                value={onTime}
                size="lg"
                tone="success"
                label={`${onTime}%`}
                aria-label="Shipped on time"
              />
            </div>
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card title="Categories" description="Revenue, last 12 weeks">
            <List aria-label="Revenue trend per category">
              {CATEGORIES.map((category) => {
                const data = weekly(category);
                const rising = (data.at(-1) ?? 0) >= (data.at(-5) ?? 0);
                return (
                  <ListItem
                    key={category}
                    title={category}
                    description={format.money(data.reduce((a, b) => a + b, 0))}
                    end={<Sparkline data={data} tone={rising ? "positive" : "negative"} />}
                  />
                );
              })}
            </List>
          </Card>
        </GridItem>

        <GridItem span={12}>
          <Card>
            <ChartCard
              aria-label="Orders and revenue, last 30 days"
              focusedSeriesId={focused}
              onFocusedSeriesChange={setFocused}
              variant="line-bars"
              headline={{ value: format.money(revenueOf(current)), caption: "Revenue, last 4 weeks" }}
              series={[
                {
                  id: "revenue",
                  label: "Revenue",
                  data: daily.map((d) => ({ x: d.day, y: d.revenue })),
                },
                {
                  id: "orders",
                  label: "Orders",
                  data: daily.map((d) => ({ x: d.day, y: d.count })),
                },
              ]}
              formatValue={(v) => (focused === "revenue" ? format.money(v) : format.count(v))}
              formatX={(x) => format.date(new Date(x))}
            />
          </Card>
        </GridItem>
      </Grid>
    </>
  );
}
