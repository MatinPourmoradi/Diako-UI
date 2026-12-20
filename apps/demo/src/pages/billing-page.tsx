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

type Plan = "starter" | "growth" | "scale";
const PLANS: { id: Plan; name: string; price: number; description: string; features: string[] }[] = [
  {
    id: "starter",
    name: "Starter",
    price: 19,
    description: "For a first shop.",
    features: ["100 products", "1 staff account", "Email support"],
  },
  {
    id: "growth",
    name: "Growth",
    price: 49,
    description: "For a shop that sells every day.",
    features: ["Unlimited products", "5 staff accounts", "Subscriptions", "Abandoned-cart emails"],
  },
  {
    id: "scale",
    name: "Scale",
    price: 149,
    description: "For several shops and a team.",
    features: ["Everything in Growth", "3 stores", "Priority support", "API access"],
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
  const format = useFormat();
  const toast = useToast();
  const [plan, setPlan] = useState<Plan>("starter");
  const [switching, setSwitching] = useState<Plan | null>(null);
  const target = PLANS.find((p) => p.id === switching);

  const columns: DataTableColumn<Invoice>[] = [
    { id: "id", header: "Invoice", primary: true, cell: (i) => i.id },
    { id: "date", header: "Date", cell: (i) => format.date(i.date), muted: true },
    { id: "amount", header: "Amount", align: "end", cell: (i) => format.money(i.amount, 2) },
    {
      id: "status",
      header: "Status",
      cell: (i) => (
        <Badge variant="soft" tone={i.paid ? "success" : "warning"} dot>
          {i.paid ? "Paid" : "Due Jan 1"}
        </Badge>
      ),
    },
    {
      id: "pdf",
      header: <span className="sr-only">Download</span>,
      align: "end",
      cell: (i) => (
        <Button
          variant="ghost"
          size="sm"
          leadingIcon={<Download />}
          onClick={() => toast.show({ title: `${i.id}.pdf downloaded` })}
        >
          PDF
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Plan & billing" description="Your plan, what you use of it, and past invoices." />

      <Grid>
        <GridItem span={6}>
          <Card title="This month's use" description="Starter plan limits">
            <div className="grid gap-5">
              <Progress label="Products" value={14} showValue />
              <Progress label="Staff accounts" value={100} showValue tone="danger" />
              <Progress label="Storage" value={38} showValue />
            </div>
          </Card>
        </GridItem>
        <GridItem span={6}>
          <Card title="Questions">
            <Accordion
              type="single"
              items={[
                {
                  id: "change",
                  title: "Can I change plans later?",
                  content: "Yes. You pay the difference for the rest of the month.",
                },
                {
                  id: "cancel",
                  title: "What happens if I cancel?",
                  content: "Your shop stays online until the end of the paid month.",
                },
                {
                  id: "tax",
                  title: "Are prices with VAT?",
                  content: "Prices are without VAT; it is added on the invoice.",
                },
              ]}
            />
          </Card>
        </GridItem>
      </Grid>

      <SectionHeader title="Plans" description="Billed monthly. Cancel any time." />
      <Grid>
        {PLANS.map((p) => (
          <GridItem key={p.id} span={4}>
            <PricingCard
              name={p.name}
              price={format.money(p.price)}
              period="/ month"
              description={p.description}
              features={p.features}
              featured={p.id === "growth"}
              badge={
                p.id === "growth" ? (
                  <Badge tone="brand" icon={<Sparkles />}>
                    Popular
                  </Badge>
                ) : undefined
              }
              current={p.id === plan}
              currentLabel="Your plan"
              cta={{
                label: p.id === plan ? "Current plan" : `Switch to ${p.name}`,
                disabled: p.id === plan,
                onClick: () => setSwitching(p.id),
              }}
            />
          </GridItem>
        ))}
      </Grid>

      <SectionHeader title="Invoices" count={INVOICES.length} />
      <DataTable
        aria-label="Invoices"
        columns={columns}
        rows={INVOICES}
        getRowId={(i) => i.id}
        stackOnMobile
      />

      <ConfirmDialog
        open={target !== undefined}
        onOpenChange={(open) => !open && setSwitching(null)}
        tone="brand"
        title={`Switch to ${target?.name ?? ""}?`}
        description={
          target &&
          `From today you pay ${format.money(target.price)} a month. The rest of this month is charged pro rata.`
        }
        confirmLabel="Switch plan"
        onConfirm={async () => {
          await new Promise((resolve) => setTimeout(resolve, 800));
          if (switching) setPlan(switching);
          toast.show({ title: `You are on ${target?.name ?? ""} now`, status: "success" });
          setSwitching(null);
        }}
      />
    </>
  );
}
