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
  useLocale,
} from "diakokit";
import { Info, Rocket } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { CATEGORIES, TODAY, orders, ordersInRange, revenueOf } from "../data/shop.ts";
import { useFormat } from "../lib/format.ts";
import { useWords, type Words } from "../lib/words.ts";

/** By Date.getDay(). */
const WEEKDAYS: Words[] = [
  ["Sun", "یکشنبه"],
  ["Mon", "دوشنبه"],
  ["Tue", "سه‌شنبه"],
  ["Wed", "چهارشنبه"],
  ["Thu", "پنجشنبه"],
  ["Fri", "جمعه"],
  ["Sat", "شنبه"],
];
const DAY = 86_400_000;
const MONTHLY_GOAL = 24_000;

/** The setup banner and checklist a new store owner sees first. */
export function SetupSection() {
  const { t } = useWords();
  const format = useFormat();
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(false);
  const [done, setDone] = useState(["store", "product"]);
  const steps = [
    { id: "store", title: t("Name your store", "برای فروشگاه نام بگذارید") },
    { id: "product", title: t("Add your first product", "اولین محصول را اضافه کنید") },
    {
      id: "payments",
      title: t("Connect payments", "پرداخت را وصل کنید"),
      description: t("Get paid out every week.", "هر هفته پول خود را دریافت کنید."),
    },
    {
      id: "domain",
      title: t("Use your own domain", "از دامنهٔ خودتان استفاده کنید"),
      description: "shop.northwind.com",
    },
  ];

  return (
    <>
      <Banner tone="brand" icon={<Rocket />} dismissKey="demo-launch-banner">
        {t(
          "Winter sale starts on 1 January. Schedule your discounts on the Marketing page.",
          `حراج زمستانی از ${format.date(new Date(2027, 0, 1))} شروع می‌شود. تخفیف‌ها را در صفحهٔ بازاریابی زمان‌بندی کنید.`,
        )}
      </Banner>
      {!hidden && (
        <OnboardingChecklist
          title={t("Finish setting up your store", "راه‌اندازی فروشگاه را تمام کنید")}
          onDismiss={() => setHidden(true)}
          steps={steps.map((s) =>
            done.includes(s.id)
              ? { ...s, done: true }
              : {
                  ...s,
                  done: false,
                  action: {
                    label: s.id === "payments" ? t("Connect", "اتصال") : t("Set up", "تنظیم"),
                    onClick: () =>
                      s.id === "payments" ? navigate("/settings") : setDone((list) => [...list, s.id]),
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
  const { t, term } = useWords();
  const format = useFormat();
  const locale = useLocale();
  const { current } = ordersInRange(28);
  // The week starts on Monday in English and on Saturday in Persian.
  const week = Array.from({ length: 7 }, (_, i) => (i + (locale === "fa" ? 6 : 1)) % 7);
  const weekdays = week.map((d) => t(...(WEEKDAYS[d] ?? ["", ""])));

  // Orders per weekday, this period against the one before.
  const { previous } = ordersInRange(28);
  const perWeekday = (list: typeof current) =>
    week.map((d) => list.filter((o) => o.placed.getDay() === d).length);

  // Weekday × time of day.
  const slots = ["0–6", "6–10", "10–14", "14–18", "18–22", "22–24"].map((slot) =>
    t(slot, format.digits(slot.replace("–", " تا "))),
  );
  const slotOf = (h: number) => (h < 6 ? 0 : h < 10 ? 1 : h < 14 ? 2 : h < 18 ? 3 : h < 22 ? 4 : 5);
  const heat = slots.map((_, slot) =>
    week.map(
      (d) => current.filter((o) => o.placed.getDay() === d && slotOf(o.placed.getHours()) === slot).length,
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
        title={t("When and how people buy", "مردم کی و چطور خرید می‌کنند")}
        description={t("The last four weeks.", "چهار هفتهٔ گذشته.")}
        actions={
          <Tooltip
            content={t(
              "Times are in the store's time zone (Tehran).",
              "ساعت‌ها به وقت محل فروشگاه (تهران) هستند.",
            )}
          >
            <Button variant="ghost" size="sm" leadingIcon={<Info />}>
              {t("Time zone", "منطقهٔ زمانی")}
            </Button>
          </Tooltip>
        }
      />
      <Grid>
        <GridItem span={6}>
          <Card
            title={t("Orders by weekday", "سفارش‌ها در روزهای هفته")}
            description={t("Against the four weeks before", "در مقایسه با چهار هفتهٔ پیش از آن")}
          >
            <BarChart
              aria-label={t("Orders per weekday", "تعداد سفارش در هر روز هفته")}
              height={330}
              categories={weekdays}
              series={[
                { id: "now", label: t("Last 4 weeks", "۴ هفتهٔ گذشته"), data: perWeekday(current) },
                { id: "before", label: t("4 weeks before", "۴ هفتهٔ پیش از آن"), data: perWeekday(previous) },
              ]}
            />
          </Card>
        </GridItem>
        <GridItem span={6}>
          <Card
            title={t("Busy hours", "ساعت‌های شلوغ")}
            description={t("Orders by weekday and time of day", "سفارش‌ها بر اساس روز هفته و ساعت")}
          >
            <Heatmap
              aria-label={t("Orders by weekday and time of day", "سفارش‌ها بر اساس روز هفته و ساعت")}
              rows={slots}
              columns={weekdays}
              values={heat}
            />
          </Card>
        </GridItem>

        <GridItem span={4}>
          <Card title={t("December goal", "هدف این ماه")}>
            <Gauge
              value={monthRevenue}
              max={MONTHLY_GOAL}
              label={t(`of ${format.money(MONTHLY_GOAL)}`, `از ${format.money(MONTHLY_GOAL)}`)}
              formatValue={(v) => format.money(v)}
            />
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card
            title={t("Shipped on time", "ارسال به‌موقع")}
            description={t("Orders sent within two days", "سفارش‌هایی که تا دو روز ارسال شدند")}
          >
            <ProgressRing
              value={onTime}
              size="fill"
              tone="success"
              label={format.percent(onTime)}
              aria-label={t("Shipped on time", "ارسال به‌موقع")}
            />
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card
            title={t("Categories", "دسته‌ها")}
            description={t("Revenue, last 12 weeks", "درآمد ۱۲ هفتهٔ گذشته")}
          >
            <List aria-label={t("Revenue trend per category", "روند درآمد هر دسته")}>
              {CATEGORIES.map((category) => {
                const data = weekly(category);
                const rising = (data.at(-1) ?? 0) >= (data.at(-5) ?? 0);
                return (
                  <ListItem
                    key={category}
                    title={term(category)}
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
              aria-label={t("Orders and revenue, last 30 days", "سفارش‌ها و درآمد ۳۰ روز گذشته")}
              focusedSeriesId={focused}
              onFocusedSeriesChange={setFocused}
              variant="line-bars"
              headline={{
                value: format.money(revenueOf(current)),
                caption: t("Revenue, last 4 weeks", "درآمد ۴ هفتهٔ گذشته"),
              }}
              series={[
                {
                  id: "revenue",
                  label: t("Revenue", "درآمد"),
                  data: daily.map((d) => ({ x: d.day, y: d.revenue })),
                },
                {
                  id: "orders",
                  label: t("Orders", "سفارش‌ها"),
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
