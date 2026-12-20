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

const SNIPPET = `<script src="https://cdn.northwind.shop/buy-button.js" defer></script>
<northwind-buy product="P-203" theme="auto"></northwind-buy>`;

interface Campaign {
  id: string;
  name: string;
  channel: "email" | "sms" | "push";
  sent: number;
}

/** People on the mailing list. */
const AUDIENCE = 4_200;

export function MarketingPage() {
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
    { id: "1", name: "Winter sale teaser", channel: "email", sent: 100 },
    { id: "2", name: "Back in stock: Trail runners", channel: "push", sent: 64 },
    { id: "3", name: "Gift guide", channel: "sms", sent: 12 },
  ]);

  const dismissHint = () => {
    setHint(false);
    localStorage.setItem("demo-campaign-hint", "1");
  };

  const create = () => {
    if (!name.trim()) return;
    setCampaigns((list) => [{ id: String(list.length + 1), name, channel, sent: 0 }, ...list]);
    setModal(false);
    setName("");
    toast.show({ title: `“${name}” scheduled`, status: "success" });
  };

  return (
    <>
      <PageHeader
        title="Marketing"
        description="Campaigns, the sale calendar and your shop on other sites."
        actions={
          <Button ref={newRef} leadingIcon={<Plus />} onClick={() => setModal(true)}>
            New campaign
          </Button>
        }
      />
      <Coachmark
        open={hint}
        target={newRef}
        title="Plan the winter sale"
        description="Create an email, SMS or push campaign and pick who gets it."
        onNext={dismissHint}
        onSkip={dismissHint}
        nextLabel="Got it"
        side="bottom"
      />

      <Grid>
        <GridItem span={8}>
          <Card title="Campaigns" description="How far each one has gone out">
            {/* Equal rows split the card's height, so the list fills it at any size. */}
            <ul className="m-0 grid flex-1 list-none auto-rows-fr divide-y divide-subtle p-0">
              {campaigns.map((c) => {
                const reached = Math.round((AUDIENCE * c.sent) / 100);
                return (
                  <li key={c.id} className="flex flex-col justify-center gap-2 py-3">
                    <Progress
                      label={`${c.name} · ${c.channel.toUpperCase()}`}
                      value={c.sent}
                      showValue
                      tone={c.sent === 100 ? "success" : "brand"}
                    />
                    <p className="text-body-sm text-muted">
                      {format.count(reached)} reached · {format.count(Math.round(reached * 0.38))} opened
                    </p>
                  </li>
                );
              })}
            </ul>
          </Card>
        </GridItem>
        <GridItem span={4}>
          <Card title="Sale dates" description="Pick the first and last day">
            <Calendar mode="range" value={range} onValueChange={(v) => setRange(v as DateRange)} />
          </Card>
        </GridItem>

        <GridItem span={12}>
          <Card title="Storefront header" description="A preview of the menu shoppers see on your site">
            <div className="overflow-hidden rounded-item bg-page p-3">
              <TopNav
                aria-label="Storefront"
                brand={<span className="text-label">Northwind</span>}
                items={[
                  { href: "#new", label: "New in", active: true },
                  { href: "#apparel", label: "Apparel" },
                  { href: "#home", label: "Home" },
                  { href: "#sale", label: "Sale" },
                ]}
                end={<Button size="sm">Cart (2)</Button>}
              />
            </div>
          </Card>
        </GridItem>

        <GridItem span={12}>
          <CodeBlock title="Sell on your own website" language="html" code={SNIPPET} copyable wrap />
        </GridItem>
      </Grid>

      <Modal
        open={modal}
        onOpenChange={setModal}
        title="New campaign"
        description="It goes out on the first day of the sale."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModal(false)}>
              Cancel
            </Button>
            <Button onClick={create} disabled={!name.trim()}>
              Schedule
            </Button>
          </>
        }
      >
        <FormField label="Name" required>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Winter sale, day one" />
        </FormField>
        <FormField label="Channel">
          <ButtonGroup aria-label="Channel">
            <Button
              variant={channel === "email" ? "primary" : "secondary"}
              leadingIcon={<Mail />}
              onClick={() => setChannel("email")}
            >
              Email
            </Button>
            <Button
              variant={channel === "sms" ? "primary" : "secondary"}
              leadingIcon={<MessageCircle />}
              onClick={() => setChannel("sms")}
            >
              SMS
            </Button>
            <Button
              variant={channel === "push" ? "primary" : "secondary"}
              leadingIcon={<Smartphone />}
              onClick={() => setChannel("push")}
            >
              Push
            </Button>
          </ButtonGroup>
        </FormField>
        <FormField label="Who gets it">
          <Select
            value={audience}
            onValueChange={setAudience}
            options={[
              { value: "all", label: "Everyone (48)" },
              { value: "vip", label: "VIP customers (9)" },
              { value: "lapsed", label: "No order in 60 days (14)" },
            ]}
          />
        </FormField>
      </Modal>
    </>
  );
}
