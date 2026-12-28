import {
  Accordion,
  Badge,
  Button,
  Card,
  ConfirmDialog,
  DataTable,
  Grid,
  GridItem,
  PageHeader,
  PricingCard,
  Progress,
  SectionHeader,
  useToast,
  type DataTableColumn,
} from "diakokit";
import { Download, Sparkles } from "lucide-react";
import { useState } from "react";
import { useFormat } from "../lib/format.ts";
import { useWords, type Words } from "../lib/words.ts";

type Plan = "starter" | "growth" | "scale";
const PLANS: { id: Plan; name: Words; price: number; description: Words; features: Words[] }[] = [
  {
    id: "starter",
    name: ["Starter", "شروع"],
    price: 19,
    description: ["For a first shop.", "برای اولین فروشگاه."],
    features: [
      ["100 products", "۱۰۰ محصول"],
      ["1 staff account", "۱ حساب کارمند"],
      ["Email support", "پشتیبانی با ایمیل"],
    ],
  },
  {
    id: "growth",
    name: ["Growth", "رشد"],
    price: 49,
    description: ["For a shop that sells every day.", "برای فروشگاهی که هر روز می‌فروشد."],
    features: [
      ["Unlimited products", "محصول نامحدود"],
      ["5 staff accounts", "۵ حساب کارمند"],
      ["Subscriptions", "اشتراک ماهانه"],
      ["Abandoned-cart emails", "ایمیل سبدهای رهاشده"],
    ],
  },
  {
    id: "scale",
    name: ["Scale", "گسترش"],
    price: 149,
    description: ["For several shops and a team.", "برای چند فروشگاه و یک تیم."],
    features: [
      ["Everything in Growth", "همهٔ امکانات طرح رشد"],
      ["3 stores", "۳ فروشگاه"],
      ["Priority support", "پشتیبانی سریع‌تر"],
      ["API access", "دسترسی به API"],
    ],
  },
];

interface Invoice {
  id: string;
  date: Date;
  amount: number;
  paid: boolean;
}
const INVOICES: Invoice[] = Array.from({ length: 6 }, (_, i) => ({
  id: `INV-2026-${12 - i}`,
  date: new Date(2026, 11 - i, 1),
  amount: 19,
  paid: i > 0,
}));

export function BillingPage() {
  const { t } = useWords();
  const format = useFormat();
  const toast = useToast();
  const [plan, setPlan] = useState<Plan>("starter");
  const [switching, setSwitching] = useState<Plan | null>(null);
  const target = PLANS.find((p) => p.id === switching);

  const columns: DataTableColumn<Invoice>[] = [
    { id: "id", header: t("Invoice", "صورتحساب"), primary: true, cell: (i) => i.id },
    { id: "date", header: t("Date", "تاریخ"), cell: (i) => format.date(i.date), muted: true },
    { id: "amount", header: t("Amount", "مبلغ"), align: "end", cell: (i) => format.money(i.amount, 2) },
    {
      id: "status",
      header: t("Status", "وضعیت"),
      cell: (i) => (
        <Badge variant="soft" tone={i.paid ? "success" : "warning"} dot>
          {i.paid ? t("Paid", "پرداخت‌شده") : t("Due Jan 1", `مهلت: ${format.date(new Date(2027, 0, 1))}`)}
        </Badge>
      ),
    },
    {
      id: "pdf",
      header: <span className="sr-only">{t("Download", "دانلود")}</span>,
      align: "end",
      cell: (i) => (
        <Button
          variant="ghost"
          size="sm"
          leadingIcon={<Download />}
          onClick={() => toast.show({ title: t(`${i.id}.pdf downloaded`, `فایل ${i.id}.pdf دانلود شد`) })}
        >
          PDF
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title={t("Plan & billing", "طرح و صورتحساب")}
        description={t(
          "Your plan, what you use of it, and past invoices.",
          "طرح شما، میزان استفاده و صورتحساب‌های قبلی.",
        )}
      />

      <Grid>
        <GridItem span={6}>
          <Card
            title={t("This month's use", "مصرف این ماه")}
            description={t("Starter plan limits", "محدودیت‌های طرح شروع")}
          >
            <div className="grid gap-5">
              <Progress label={t("Products", "محصولات")} value={14} showValue />
              <Progress
                label={t("Staff accounts", "حساب‌های کارمندان")}
                value={100}
                showValue
                tone="danger"
              />
              <Progress label={t("Storage", "فضای ذخیره‌سازی")} value={38} showValue />
            </div>
          </Card>
        </GridItem>
        <GridItem span={6}>
          <Card title={t("Questions", "پرسش‌ها")}>
            <Accordion
              type="single"
              items={[
                {
                  id: "change",
                  title: t("Can I change plans later?", "می‌توانم بعداً طرح را عوض کنم؟"),
                  content: t(
                    "Yes. You pay the difference for the rest of the month.",
                    "بله. فقط تفاوت قیمت را برای باقی ماه می‌پردازید.",
                  ),
                },
                {
                  id: "cancel",
                  title: t("What happens if I cancel?", "اگر لغو کنم چه می‌شود؟"),
                  content: t(
                    "Your shop stays online until the end of the paid month.",
                    "فروشگاه تا پایان ماهی که پرداخت کرده‌اید باز می‌ماند.",
                  ),
                },
                {
                  id: "tax",
                  title: t("Are prices with VAT?", "قیمت‌ها با مالیات هستند؟"),
                  content: t(
                    "Prices are without VAT; it is added on the invoice.",
                    "قیمت‌ها بدون مالیات‌اند؛ مالیات در صورتحساب اضافه می‌شود.",
                  ),
                },
              ]}
            />
          </Card>
        </GridItem>
      </Grid>

      <SectionHeader
        title={t("Plans", "طرح‌ها")}
        description={t("Billed monthly. Cancel any time.", "پرداخت ماهانه. هر وقت خواستید لغو کنید.")}
      />
      <Grid>
        {PLANS.map((p) => (
          <GridItem key={p.id} span={4}>
            <PricingCard
              name={t(...p.name)}
              price={format.money(p.price)}
              period={t("/ month", "/ ماه")}
              description={t(...p.description)}
              features={p.features.map((f) => t(...f))}
              featured={p.id === "growth"}
              badge={
                p.id === "growth" ? (
                  <Badge tone="brand" icon={<Sparkles />}>
                    {t("Popular", "محبوب")}
                  </Badge>
                ) : undefined
              }
              current={p.id === plan}
              currentLabel={t("Your plan", "طرح شما")}
              cta={{
                label:
                  p.id === plan
                    ? t("Current plan", "طرح فعلی")
                    : t(`Switch to ${p.name[0]}`, `رفتن به طرح ${p.name[1]}`),
                disabled: p.id === plan,
                onClick: () => setSwitching(p.id),
              }}
            />
          </GridItem>
        ))}
      </Grid>

      <SectionHeader title={t("Invoices", "صورتحساب‌ها")} count={INVOICES.length} />
      <DataTable
        aria-label={t("Invoices", "صورتحساب‌ها")}
        columns={columns}
        rows={INVOICES}
        getRowId={(i) => i.id}
        stackOnMobile
      />

      <ConfirmDialog
        open={target !== undefined}
        onOpenChange={(open) => !open && setSwitching(null)}
        tone="brand"
        title={t(`Switch to ${target?.name[0] ?? ""}?`, `به طرح ${target?.name[1] ?? ""} می‌روید؟`)}
        description={
          target &&
          t(
            `From today you pay ${format.money(target.price)} a month. The rest of this month is charged pro rata.`,
            `از امروز ماهی ${format.money(target.price)} می‌پردازید. باقی این ماه به نسبت روزها حساب می‌شود.`,
          )
        }
        confirmLabel={t("Switch plan", "تغییر طرح")}
        onConfirm={async () => {
          await new Promise((resolve) => setTimeout(resolve, 800));
          if (switching) setPlan(switching);
          toast.show({
            title: t(`You are on ${target?.name[0] ?? ""} now`, `حالا طرح شما ${target?.name[1] ?? ""} است`),
            status: "success",
          });
          setSwitching(null);
        }}
      />
    </>
  );
}
