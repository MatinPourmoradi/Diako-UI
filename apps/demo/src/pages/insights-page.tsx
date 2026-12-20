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

const DAY = 86_400_000;
const TIPS = [
  {
    title: "Bundle the slow movers",
    text: "Linen throw and Desk lamp sell well together. Offer them as a set.",
  },
  { title: "Restock before the sale", text: "Steel watch and Trail runners will run out in about a week." },
  { title: "Thank your regulars", text: "Twelve customers ordered three times or more this quarter." },
];

export function InsightsPage() {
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
  const currentTip = TIPS[tip] ?? { title: "", text: "" };

  return (
    <div className="relative grid gap-(--gap-bento)">
      <HeroBand
        date={TODAY}
        calendar={locale === "fa" ? "persian" : "gregory"}
        greeting="Good afternoon, Sara"
        cta={
          <CtaButton magnetic onClick={() => navigate("/marketing")}>
            Plan the winter sale
          </CtaButton>
        }
        prompt={{ placeholder: "Ask about your sales…", shortcut: ["Ctrl", "K"] }}
        typeOnce
      />

      <BentoGrid reveal>
        <BentoItem colSpan={4}>
          <StatTile
            icon={<ShoppingCart />}
            label="Revenue"
            figure={{
              value: revenue,
              format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
              animate: true,
            }}
            period={{
              value: period,
              onChange: setPeriod,
              "aria-label": "Period",
              options: [
                { value: "7", label: "7 days" },
                { value: "30", label: "30 days" },
                { value: "90", label: "90 days" },
              ],
            }}
            footer={`${format.count(current.length)} orders`}
          />
        </BentoItem>
        <BentoItem colSpan={4}>
          <Tile tone="brand" align="center">
            <TileHead icon={<BarChart3 />} title="Monthly goal" />
            <OrbitGauge value={share} display={`${share}%`} label={`of ${format.money(goal)}`} />
          </Tile>
        </BentoItem>
        <BentoItem colSpan={4}>
          <Tile tone="ink">
            <TileHead icon={<Users />} title="Returning customers" />
            <Figure value={returning} size="xl" animate className="mt-auto" />
            <TileLabel>ordered three times or more</TileLabel>
          </Tile>
        </BentoItem>

        <BentoItem colSpan={8}>
          <Tile>
            <TileHead
              icon={<LineIcon />}
              title="Orders, last 14 days"
              end={
                <FloatingRail
                  orientation="horizontal"
                  aria-label="Chart"
                  value={panel}
                  onValueChange={setPanel}
                  items={[
                    { id: "revenue", icon: <LineIcon />, label: "Orders per day" },
                    { id: "visits", icon: <Globe />, label: "Visits per day" },
                  ]}
                />
              }
            />
            <WaveBars
              aria-label={panel === "revenue" ? "Orders per day" : "Visits per day"}
              data={panel === "revenue" ? daily : daily.map((d) => d * 9 + 20)}
              formatValue={(v, i) => `${14 - i} days ago: ${v}`}
              highlight={{ from: 11, to: 13 }}
            />
          </Tile>
        </BentoItem>
        <BentoItem colSpan={4} rowSpan={2}>
          <Tile tone="quiet">
            <TileHead title="Where orders come from" />
            <SlideToggle
              aria-label="Channel"
              options={[
                { value: "web", label: "Web" },
                { value: "mobile", label: "Mobile" },
              ]}
              value={channel}
              onValueChange={setChannel}
            />
            <RingStack
              aria-label="Orders by source"
              center={<Smartphone />}
              rings={[
                { label: "Direct", value: 100 - mobileShare, display: `${100 - mobileShare}%` },
                { label: "Social", value: mobileShare, display: `${mobileShare}%` },
                { label: "Email", value: 22, display: "22%" },
              ]}
            />
          </Tile>
        </BentoItem>

        <BentoItem colSpan={4}>
          <SplitTile>
            <Tile>
              <TileHead title="Today" />
              <DateDisc date={TODAY} calendar={locale === "fa" ? "persian" : "gregory"} />
            </Tile>
            <Tile tone="accent">
              <TileHead title="Parcels left" />
              <DotMatrix aria-label="9 of 24 parcels packed" total={24} filled={9} current={9} columns={8} />
            </Tile>
          </SplitTile>
        </BentoItem>
        <BentoItem colSpan={4}>
          <Tile>
            <TileHead
              title={currentTip.title}
              end={
                <RingButton
                  aria-label="Open the tip"
                  icon={<ArrowUpRight />}
                  onClick={() => navigate("/products")}
                />
              }
            />
            <p className="text-body text-secondary">{currentTip.text}</p>
            <DashPager count={TIPS.length} index={tip} onIndexChange={setTip} aria-label="Tips" />
          </Tile>
        </BentoItem>

        <BentoItem colSpan={8}>
          <Tile>
            <TileHead title="Road to the winter sale" />
            <MilestoneTrack
              aria-label="Sale milestones"
              items={[
                { id: "plan", label: "Plan offers", date: "Dec 10", position: 10, state: "past" },
                { id: "stock", label: "Restock", date: "Dec 20", position: 45, state: "current" },
                { id: "emails", label: "Send emails", date: "Dec 28", position: 75, state: "next" },
                { id: "start", label: "Sale starts", date: "Jan 1", position: 95, state: "next" },
              ]}
            />
          </Tile>
        </BentoItem>
        <BentoItem colSpan={4}>
          <Tile tone="ghost">
            <TileHead icon={<Heart />} title="How useful is this page?" />
            <ScaleRating
              aria-label="How useful is this page?"
              value={score}
              onValueChange={(v) => {
                setScore(v);
                toast.show({ title: "Thanks for the feedback" });
              }}
              labels={["Not at all", "A little", "Somewhat", "Very", "Extremely"]}
              minLabel="Not useful"
              maxLabel="Very useful"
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
            <TileHead icon={<Repeat />} title="Subscriptions" />
            <p className="text-body">
              Sell coffee, cosmetics or socks every month. Included in the Growth plan.
            </p>
          </NotchCard>
        </BentoItem>
        {promo && (
          <BentoItem colSpan={6}>
            <PromoTile
              tone="ink"
              title="Your shop on the phone"
              description="Shoppers on the app spend 30% more. Launch it in a day."
              cta={<CtaButton onClick={() => navigate("/marketing")}>See how</CtaButton>}
              onDismiss={() => setPromo(false)}
            />
          </BentoItem>
        )}
      </BentoGrid>
    </div>
  );
}
