import {
  BentoGrid,
  BentoItem,
  CtaButton,
  DashPager,
  DateDisc,
  DotMatrix,
  Figure,
  FloatingRail,
  HeroBand,
  MilestoneTrack,
  NotchCard,
  OrbitGauge,
  PromoTile,
  RingButton,
  RingStack,
  ScaleRating,
  SlideToggle,
  SplitTile,
  StatTile,
  Tile,
  TileHead,
  TileLabel,
  WaveBars,
  useToast,
} from "diakokit";
import {
  ArrowUpRight,
  BarChart3,
  Globe,
  Heart,
  LineChart as LineIcon,
  Repeat,
  ShoppingCart,
  Smartphone,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { TODAY, customers, orders, ordersInRange, revenueOf } from "../data/shop.ts";
import { usePreferences } from "../hooks/use-preferences.ts";
import { useFormat } from "../lib/format.ts";
import { useWords, type Words } from "../lib/words.ts";

const DAY = 86_400_000;
const TIPS: { title: Words; text: Words }[] = [
  {
    title: ["Bundle the slow movers", "کم‌فروش‌ها را با هم بفروشید"],
    text: [
      "Linen throw and Desk lamp sell well together. Offer them as a set.",
      "شال مبل کتان و چراغ مطالعه با هم خوب فروش می‌روند. آن‌ها را یک بسته کنید.",
    ],
  },
  {
    title: ["Restock before the sale", "پیش از حراج انبار را پر کنید"],
    text: [
      "Steel watch and Trail runners will run out in about a week.",
      "ساعت استیل و کفش کوه‌پیمایی تا حدود یک هفتهٔ دیگر تمام می‌شوند.",
    ],
  },
  {
    title: ["Thank your regulars", "از مشتریان ثابت تشکر کنید"],
    text: [
      "Twelve customers ordered three times or more this quarter.",
      "دوازده مشتری در این فصل سه بار یا بیشتر سفارش داده‌اند.",
    ],
  },
];

export function InsightsPage() {
  const { t } = useWords();
  const format = useFormat();
  const toast = useToast();
  const navigate = useNavigate();
  const [{ locale }] = usePreferences();
  const [period, setPeriod] = useState("30");
  const [channel, setChannel] = useState<"web" | "mobile">("web");
  const [panel, setPanel] = useState("revenue");
  const [tip, setTip] = useState(0);
  const [score, setScore] = useState<number | undefined>();
  const [promo, setPromo] = useState(true);

  const days = Number(period);
  const { current } = ordersInRange(days);
  const revenue = revenueOf(current);
  const returning = customers.filter((c) => orders.filter((o) => o.customer.id === c.id).length > 2).length;
  const daily = Array.from({ length: 14 }, (_, i) => {
    const day = new Date(TODAY.getTime() - (13 - i) * DAY).toDateString();
    return orders.filter((o) => o.placed.toDateString() === day).length;
  });
  const goal = 24_000;
  const share = Math.min(100, Math.round((revenue / goal) * 100));
  const mobileShare = channel === "mobile" ? 64 : 36;
  const currentTip = TIPS[tip];

  return (
    <div className="relative grid gap-(--gap-bento)">
      <HeroBand
        date={TODAY}
        calendar={locale === "fa" ? "persian" : "gregory"}
        greeting={t("Good afternoon, Sara", "عصر بخیر، سارا")}
        cta={
          <CtaButton magnetic onClick={() => navigate("/marketing")}>
            {t("Plan the winter sale", "برنامه‌ریزی حراج زمستانی")}
          </CtaButton>
        }
        prompt={{ placeholder: t("Ask about your sales…", "دربارهٔ فروش خود بپرسید…"), shortcut: ["/"] }}
        typeOnce
      />

      <BentoGrid reveal>
        <BentoItem colSpan={4}>
          <StatTile
            icon={<ShoppingCart />}
            label={t("Revenue", "درآمد")}
            figure={{
              value: revenue,
              format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
              animate: true,
            }}
            period={{
              value: period,
              onChange: setPeriod,
              "aria-label": t("Period", "بازهٔ زمانی"),
              options: ["7", "30", "90"].map((value) => ({
                value,
                label: t(`${value} days`, `${format.count(Number(value))} روز`),
              })),
            }}
            footer={t(`${format.count(current.length)} orders`, `${format.count(current.length)} سفارش`)}
          />
        </BentoItem>
        <BentoItem colSpan={4}>
          <Tile tone="brand" align="center">
            <TileHead icon={<BarChart3 />} title={t("Monthly goal", "هدف ماهانه")} />
            <OrbitGauge
              value={share}
              display={format.percent(share)}
              label={t(`of ${format.money(goal)}`, `از ${format.money(goal)}`)}
            />
          </Tile>
        </BentoItem>
        <BentoItem colSpan={4}>
          <Tile tone="ink">
            <TileHead icon={<Users />} title={t("Returning customers", "مشتریان وفادار")} />
            <Figure value={returning} size="xl" animate className="mt-auto" />
            <TileLabel>{t("ordered three times or more", "سه بار یا بیشتر سفارش داده‌اند")}</TileLabel>
          </Tile>
        </BentoItem>

        <BentoItem colSpan={8}>
          <Tile>
            <TileHead
              icon={<LineIcon />}
              title={t("Orders, last 14 days", "سفارش‌های ۱۴ روز گذشته")}
              end={
                <FloatingRail
                  orientation="horizontal"
                  aria-label={t("Chart", "نمودار")}
                  value={panel}
                  onValueChange={setPanel}
                  items={[
                    { id: "revenue", icon: <LineIcon />, label: t("Orders per day", "سفارش در روز") },
                    { id: "visits", icon: <Globe />, label: t("Visits per day", "بازدید در روز") },
                  ]}
                />
              }
            />
            <WaveBars
              aria-label={
                panel === "revenue"
                  ? t("Orders per day", "سفارش در روز")
                  : t("Visits per day", "بازدید در روز")
              }
              data={panel === "revenue" ? daily : daily.map((d) => d * 9 + 20)}
              formatValue={(v, i) =>
                t(`${14 - i} days ago: ${v}`, `${format.count(14 - i)} روز پیش: ${format.count(v)}`)
              }
              highlight={{ from: 11, to: 13 }}
            />
          </Tile>
        </BentoItem>
        <BentoItem colSpan={4} rowSpan={2}>
          <Tile tone="quiet">
            <TileHead title={t("Where orders come from", "سفارش‌ها از کجا می‌آیند")} />
            <SlideToggle
              aria-label={t("Channel", "کانال")}
              options={[
                { value: "web", label: t("Web", "وب") },
                { value: "mobile", label: t("Mobile", "موبایل") },
              ]}
              value={channel}
              onValueChange={setChannel}
            />
            <RingStack
              aria-label={t("Orders by source", "سفارش‌ها بر اساس منبع")}
              center={<Smartphone />}
              rings={[
                {
                  label: t("Direct", "مستقیم"),
                  value: 100 - mobileShare,
                  display: format.percent(100 - mobileShare),
                },
                {
                  label: t("Social", "شبکه‌های اجتماعی"),
                  value: mobileShare,
                  display: format.percent(mobileShare),
                },
                { label: t("Email", "ایمیل"), value: 22, display: format.percent(22) },
              ]}
            />
          </Tile>
        </BentoItem>

        <BentoItem colSpan={4}>
          <SplitTile>
            <Tile>
              <TileHead title={t("Today", "امروز")} />
              <DateDisc date={TODAY} calendar={locale === "fa" ? "persian" : "gregory"} />
            </Tile>
            <Tile tone="accent">
              <TileHead title={t("Parcels left", "بسته‌های مانده")} />
              <DotMatrix
                aria-label={t("9 of 24 parcels packed", "۹ بسته از ۲۴ بسته آماده شده")}
                total={24}
                filled={9}
                current={9}
                columns={8}
              />
            </Tile>
          </SplitTile>
        </BentoItem>
        <BentoItem colSpan={4}>
          <Tile>
            <TileHead
              title={currentTip && t(...currentTip.title)}
              end={
                <RingButton
                  aria-label={t("Open the tip", "باز کردن نکته")}
                  icon={<ArrowUpRight className="rtl:-scale-x-100" />}
                  onClick={() => navigate("/products")}
                />
              }
            />
            <p className="text-body text-secondary">{currentTip && t(...currentTip.text)}</p>
            <DashPager
              count={TIPS.length}
              index={tip}
              onIndexChange={setTip}
              aria-label={t("Tips", "نکته‌ها")}
            />
          </Tile>
        </BentoItem>

        <BentoItem colSpan={8}>
          <Tile>
            <TileHead title={t("Road to the winter sale", "مسیر حراج زمستانی")} />
            <MilestoneTrack
              aria-label={t("Sale milestones", "مرحله‌های حراج")}
              items={[
                {
                  id: "plan",
                  label: t("Plan offers", "برنامهٔ تخفیف‌ها"),
                  date: format.date(new Date(2026, 11, 10)),
                  position: 10,
                  state: "past",
                },
                {
                  id: "stock",
                  label: t("Restock", "پر کردن انبار"),
                  date: format.date(TODAY),
                  position: 45,
                  state: "current",
                },
                {
                  id: "emails",
                  label: t("Send emails", "ارسال ایمیل‌ها"),
                  date: format.date(new Date(2026, 11, 28)),
                  position: 75,
                  state: "next",
                },
                {
                  id: "start",
                  label: t("Sale starts", "شروع حراج"),
                  date: format.date(new Date(2027, 0, 1)),
                  position: 95,
                  state: "next",
                },
              ]}
            />
          </Tile>
        </BentoItem>
        <BentoItem colSpan={4}>
          <Tile tone="ghost">
            <TileHead icon={<Heart />} title={t("How useful is this page?", "این صفحه چقدر مفید است؟")} />
            <ScaleRating
              aria-label={t("How useful is this page?", "این صفحه چقدر مفید است؟")}
              value={score}
              onValueChange={(v) => {
                setScore(v);
                toast.show({ title: t("Thanks for the feedback", "از نظر شما ممنونیم") });
              }}
              labels={[
                t("Not at all", "اصلاً"),
                t("A little", "کمی"),
                t("Somewhat", "تا حدی"),
                t("Very", "زیاد"),
                t("Extremely", "خیلی زیاد"),
              ]}
              minLabel={t("Not useful", "مفید نیست")}
              maxLabel={t("Very useful", "خیلی مفید")}
            />
          </Tile>
        </BentoItem>

        <BentoItem colSpan={6}>
          <NotchCard
            tone="brand"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate("/billing");
            }}
          >
            <TileHead icon={<Repeat />} title={t("Subscriptions", "اشتراک ماهانه")} />
            <p className="text-body">
              {t(
                "Sell coffee, cosmetics or socks every month. Included in the Growth plan.",
                "هر ماه قهوه، لوازم آرایشی یا جوراب بفروشید. در طرح رشد موجود است.",
              )}
            </p>
          </NotchCard>
        </BentoItem>
        {promo && (
          <BentoItem colSpan={6}>
            <PromoTile
              tone="ink"
              title={t("Your shop on the phone", "فروشگاه شما روی موبایل")}
              description={t(
                "Shoppers on the app spend 30% more. Launch it in a day.",
                "خریداران در اپلیکیشن ۳۰٪ بیشتر خرج می‌کنند. یک‌روزه راهش بیندازید.",
              )}
              cta={
                <CtaButton onClick={() => navigate("/marketing")}>{t("See how", "ببینید چطور")}</CtaButton>
              }
              onDismiss={() => setPromo(false)}
            />
          </BentoItem>
        )}
      </BentoGrid>
    </div>
  );
}
