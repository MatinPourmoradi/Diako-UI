import {
  Button,
  ButtonGroup,
  Calendar,
  Card,
  Coachmark,
  CodeBlock,
  FormField,
  Grid,
  GridItem,
  Input,
  Modal,
  PageHeader,
  Progress,
  Select,
  TopNav,
  useToast,
  type DateRange,
} from "diakokit";
import { Mail, MessageCircle, Plus, Smartphone } from "lucide-react";
import { useRef, useState } from "react";
import { useFormat } from "../lib/format.ts";
import { useWords, type Words } from "../lib/words.ts";

const SNIPPET = `<script src="https://cdn.northwind.shop/buy-button.js" defer></script>
<northwind-buy product="P-203" theme="auto"></northwind-buy>`;

interface Campaign {
  id: string;
  name: Words;
  channel: "email" | "sms" | "push";
  sent: number;
}

const CHANNEL: Record<Campaign["channel"], Words> = {
  email: ["EMAIL", "ایمیل"],
  sms: ["SMS", "پیامک"],
  push: ["PUSH", "اعلان"],
};

/** People on the mailing list. */
const AUDIENCE = 4_200;

export function MarketingPage() {
  const { t } = useWords();
  const format = useFormat();
  const toast = useToast();
  const newRef = useRef<HTMLButtonElement>(null);
  const [hint, setHint] = useState(() => localStorage.getItem("demo-campaign-hint") === null);
  const [modal, setModal] = useState(false);
  const [range, setRange] = useState<DateRange>({ from: "2027-01-01", to: "2027-01-07" });
  const [channel, setChannel] = useState<Campaign["channel"]>("email");
  const [name, setName] = useState("");
  const [audience, setAudience] = useState("all");
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    { id: "1", name: ["Winter sale teaser", "خبر حراج زمستانی"], channel: "email", sent: 100 },
    {
      id: "2",
      name: ["Back in stock: Trail runners", "دوباره موجود شد: کفش کوه‌پیمایی"],
      channel: "push",
      sent: 64,
    },
    { id: "3", name: ["Gift guide", "راهنمای خرید هدیه"], channel: "sms", sent: 12 },
  ]);

  const dismissHint = () => {
    setHint(false);
    localStorage.setItem("demo-campaign-hint", "1");
  };

  const create = () => {
    if (!name.trim()) return;
    setCampaigns((list) => [{ id: String(list.length + 1), name: [name, name], channel, sent: 0 }, ...list]);
    setModal(false);
    setName("");
    toast.show({ title: t(`“${name}” scheduled`, `«${name}» زمان‌بندی شد`), status: "success" });
  };

  return (
    <>
      <PageHeader
        title={t("Marketing", "بازاریابی")}
        description={t(
          "Campaigns, the sale calendar and your shop on other sites.",
          "کمپین‌ها، تقویم حراج و فروشگاه شما در سایت‌های دیگر.",
        )}
        actions={
          <Button ref={newRef} leadingIcon={<Plus />} onClick={() => setModal(true)}>
            {t("New campaign", "کمپین تازه")}
          </Button>
        }
      />
      <Coachmark
        open={hint}
        target={newRef}
        title={t("Plan the winter sale", "برنامه‌ریزی حراج زمستانی")}
        description={t(
          "Create an email, SMS or push campaign and pick who gets it.",
          "یک کمپین ایمیل، پیامک یا اعلان بسازید و گیرنده‌ها را انتخاب کنید.",
        )}
        onNext={dismissHint}
        onSkip={dismissHint}
        nextLabel={t("Got it", "متوجه شدم")}
        side="bottom"
      />

      <Grid>
        <GridItem span={8}>
          <Card
            title={t("Campaigns", "کمپین‌ها")}
            description={t("How far each one has gone out", "هر کدام به چند نفر رسیده است")}
          >
            {/* Equal rows split the card's height, so the list fills it at any size. */}
            <ul className="m-0 grid flex-1 list-none auto-rows-fr divide-y divide-subtle p-0">
              {campaigns.map((c) => {
                const reached = Math.round((AUDIENCE * c.sent) / 100);
                return (
                  <li key={c.id} className="flex flex-col justify-center gap-2 py-3">
                    <Progress
                      label={`${t(...c.name)} · ${t(...CHANNEL[c.channel])}`}
                      value={c.sent}
                      showValue
                      tone={c.sent === 100 ? "success" : "brand"}
                    />
                    <p className="text-body-sm text-muted">
                      {format.count(reached)} {t("reached", "رسیده")} ·{" "}
                      {format.count(Math.round(reached * 0.38))} {t("opened", "بازشده")}
                    </p>
                  </li>
                );
              })}
            </ul>
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card
            title={t("Sale dates", "تاریخ حراج")}
            description={t("Pick the first and last day", "روز اول و آخر را انتخاب کنید")}
          >
            <Calendar mode="range" value={range} onValueChange={(v) => setRange(v as DateRange)} />
          </Card>
        </GridItem>

        <GridItem span={12}>
          <Card
            title={t("Storefront header", "سربرگ فروشگاه")}
            description={t(
              "A preview of the menu shoppers see on your site",
              "پیش‌نمایش منویی که خریداران در سایت شما می‌بینند",
            )}
          >
            <div className="overflow-hidden rounded-item bg-page p-3">
              <TopNav
                aria-label={t("Storefront", "فروشگاه")}
                brand={<span className="text-label">Northwind</span>}
                items={[
                  { href: "#new", label: t("New in", "تازه‌ها"), active: true },
                  { href: "#apparel", label: t("Apparel", "پوشاک") },
                  { href: "#home", label: t("Home", "خانه") },
                  { href: "#sale", label: t("Sale", "حراج") },
                ]}
                end={<Button size="sm">{t("Cart (2)", "سبد خرید (۲)")}</Button>}
              />
            </div>
          </Card>
        </GridItem>

        <GridItem span={12}>
          <CodeBlock
            title={t("Sell on your own website", "در سایت خودتان بفروشید")}
            language="html"
            code={SNIPPET}
            copyable
            wrap
          />
        </GridItem>
      </Grid>

      <Modal
        open={modal}
        onOpenChange={setModal}
        title={t("New campaign", "کمپین تازه")}
        description={t("It goes out on the first day of the sale.", "در روز اول حراج فرستاده می‌شود.")}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModal(false)}>
              {t("Cancel", "انصراف")}
            </Button>
            <Button onClick={create} disabled={!name.trim()}>
              {t("Schedule", "زمان‌بندی")}
            </Button>
          </>
        }
      >
        <FormField label={t("Name", "نام")} required>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("Winter sale, day one", "حراج زمستانی، روز اول")}
          />
        </FormField>
        <FormField label={t("Channel", "کانال")}>
          <ButtonGroup aria-label={t("Channel", "کانال")}>
            <Button
              variant={channel === "email" ? "primary" : "secondary"}
              leadingIcon={<Mail />}
              onClick={() => setChannel("email")}
            >
              {t("Email", "ایمیل")}
            </Button>
            <Button
              variant={channel === "sms" ? "primary" : "secondary"}
              leadingIcon={<MessageCircle />}
              onClick={() => setChannel("sms")}
            >
              {t("SMS", "پیامک")}
            </Button>
            <Button
              variant={channel === "push" ? "primary" : "secondary"}
              leadingIcon={<Smartphone />}
              onClick={() => setChannel("push")}
            >
              {t("Push", "اعلان")}
            </Button>
          </ButtonGroup>
        </FormField>
        <FormField label={t("Who gets it", "گیرنده‌ها")}>
          <Select
            value={audience}
            onValueChange={setAudience}
            options={[
              { value: "all", label: t("Everyone (48)", "همه (۴۸)") },
              { value: "vip", label: t("VIP customers (9)", "مشتریان ویژه (۹)") },
              { value: "lapsed", label: t("No order in 60 days (14)", "بدون سفارش در ۶۰ روز گذشته (۱۴)") },
            ]}
          />
        </FormField>
      </Modal>
    </>
  );
}
