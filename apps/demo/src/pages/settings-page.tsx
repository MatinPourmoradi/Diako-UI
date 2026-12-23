import {
  Alert,
  Anchor,
  Button,
  Card,
  ErrorState,
  FormActions,
  FormField,
  FormSection,
  Input,
  Link,
  Modal,
  OTPInput,
  PageHeader,
  PasswordInput,
  Radio,
  RadioGroup,
  SegmentedControl,
  Select,
  SideTabs,
  Spinner,
  Switch,
  useToast,
  type PasswordStrength,
} from "diakokit";
import { Bell, CreditCard, Plug, Shield, Store } from "lucide-react";
import { useState } from "react";
import { usePreferences } from "../hooks/use-preferences.ts";

type Section = "store" | "security" | "notifications" | "payments";

const strengthOf = (p: string): PasswordStrength =>
  Math.min(
    4,
    [p.length >= 8, /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length,
  ) as PasswordStrength;

export function SettingsPage() {
  const [section, setSection] = useState<Section>("store");
  return (
    <>
      <PageHeader title="Settings" description="Your store, your account and how we reach you." />
      <div className="grid gap-(--gap-bento) md:grid-cols-[14rem_1fr]">
        <SideTabs
          aria-label="Settings sections"
          sticky
          value={section}
          onValueChange={(v) => setSection(v as Section)}
          items={[
            { value: "store", label: "Store", icon: <Store /> },
            { value: "security", label: "Security", icon: <Shield /> },
            { value: "notifications", label: "Notifications", icon: <Bell /> },
            { value: "payments", label: "Payments", icon: <CreditCard /> },
          ]}
        />
        <div className="min-w-0 nests nests-tile rounded-tile bg-surface p-(--pad-tile) sm:p-6">
          {section === "store" && <StoreSettings />}
          {section === "security" && <SecuritySettings />}
          {section === "notifications" && <NotificationSettings />}
          {section === "payments" && <PaymentSettings />}
        </div>
      </div>
    </>
  );
}

function StoreSettings() {
  const toast = useToast();
  const [preferences, update] = usePreferences();
  const [name, setName] = useState("Northwind");
  const [currency, setCurrency] = useState("usd");
  const [dirty, setDirty] = useState(false);

  return (
    <form
      className="grid gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        setDirty(false);
        toast.show({ title: "Store settings saved", status: "success" });
      }}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_12rem]">
        <div className="grid gap-6">
          <FormSection title="Store" description="Shown on receipts and emails.">
            <span id="store-name" />
            <FormField label="Store name" required>
              <Input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setDirty(true);
                }}
              />
            </FormField>
            <FormField label="Currency">
              <Select
                value={currency}
                onValueChange={(v) => {
                  setCurrency(v);
                  setDirty(true);
                }}
                options={[
                  { value: "usd", label: "US dollar ($)" },
                  { value: "eur", label: "Euro (€)" },
                  { value: "irr", label: "Iranian rial (﷼)" },
                ]}
              />
            </FormField>
          </FormSection>
          <FormSection title="Look" description="For you and your team in this panel.">
            <span id="look" />
            <FormField label="Theme">
              <SegmentedControl
                aria-label="Theme"
                value={preferences.theme}
                onChange={(theme) => update({ theme })}
                options={[
                  { value: "light", label: "Light" },
                  { value: "dark", label: "Dark" },
                  { value: "system", label: "System" },
                ]}
              />
            </FormField>
            <RadioGroup
              legend="Language"
              value={preferences.locale}
              onValueChange={(v) => update({ locale: v as "en" | "fa" })}
            >
              <Radio value="en" label="English" />
              <Radio value="fa" label="فارسی" description="Right to left, Persian digits and calendar" />
            </RadioGroup>
          </FormSection>
        </div>
        <Anchor
          className="max-lg:hidden"
          title="On this page"
          items={[
            { id: "store-name", label: "Store" },
            { id: "look", label: "Look" },
          ]}
        />
      </div>
      <FormActions sticky={dirty}>
        <Button type="submit" disabled={!dirty}>
          Save
        </Button>
      </FormActions>
    </form>
  );
}

function SecuritySettings() {
  const toast = useToast();
  const [password, setPassword] = useState("");
  const [twoStep, setTwoStep] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [code, setCode] = useState("");
  const [invalid, setInvalid] = useState(false);

  return (
    <div className="grid gap-6">
      <FormSection title="Password" description="At least 8 characters. A sentence is easier to remember.">
        <FormField label="New password" hint="Try mixing words, numbers and a symbol.">
          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            strength={password ? strengthOf(password) : undefined}
          />
        </FormField>
        <div>
          <Button
            disabled={strengthOf(password) < 3}
            onClick={() => {
              setPassword("");
              toast.show({ title: "Password changed", status: "success" });
            }}
          >
            Change password
          </Button>
        </div>
      </FormSection>
      <FormSection title="Two-step sign-in" description="A code from your phone on every new device.">
        <Switch
          layout="row"
          label="Ask for a code"
          checked={twoStep}
          onCheckedChange={(on) => (on ? setVerifying(true) : setTwoStep(false))}
        />
        {twoStep && (
          <Alert tone="success" title="Two-step sign-in is on">
            Codes go to +98 912 ••• 4821.
          </Alert>
        )}
      </FormSection>

      <Modal
        open={verifying}
        onOpenChange={setVerifying}
        size="sm"
        title="Enter the code"
        description="We sent a 6-digit code to +98 912 ••• 4821. (In this demo: 123456.)"
      >
        <OTPInput
          length={6}
          value={code}
          invalid={invalid}
          onValueChange={(v) => {
            setCode(v);
            setInvalid(false);
          }}
          onComplete={(v) => {
            if (v === "123456") {
              setTwoStep(true);
              setVerifying(false);
              setCode("");
              toast.show({ title: "Two-step sign-in is on", status: "success" });
            } else setInvalid(true);
          }}
        />
        {invalid && (
          <p className="text-caption text-danger">That code is not right. Check it and try again.</p>
        )}
      </Modal>
    </div>
  );
}

function NotificationSettings() {
  const [prefs, setPrefs] = useState({ orders: true, stock: true, reviews: false, digest: true });
  const set = (key: keyof typeof prefs) => (on: boolean) => setPrefs((p) => ({ ...p, [key]: on }));
  return (
    <FormSection title="Tell me about" description="By email and in the bell at the top.">
      <Switch layout="row" label="New orders" checked={prefs.orders} onCheckedChange={set("orders")} />
      <Switch
        layout="row"
        label="Low stock"
        description="When fewer than 5 are left."
        checked={prefs.stock}
        onCheckedChange={set("stock")}
      />
      <Switch layout="row" label="New reviews" checked={prefs.reviews} onCheckedChange={set("reviews")} />
      <Switch
        layout="row"
        label="Weekly summary"
        description="Mondays at 9:00."
        checked={prefs.digest}
        onCheckedChange={set("digest")}
      />
    </FormSection>
  );
}

function PaymentSettings() {
  const [state, setState] = useState<"failed" | "retrying" | "ok">("failed");
  if (state === "ok")
    return (
      <Card title="Payments connected" description="Payouts every Monday to IBAN •••• 4410.">
        <Link href="#" onClick={(e) => e.preventDefault()}>
          View payout history
        </Link>
      </Card>
    );
  return (
    <ErrorState
      code="offline"
      title="We could not reach your payment provider"
      description="Your shop still takes orders; payouts wait until the connection is back."
      actions={
        <Button
          leadingIcon={state === "retrying" ? <Spinner size="sm" /> : <Plug />}
          disabled={state === "retrying"}
          onClick={() => {
            setState("retrying");
            setTimeout(() => setState("ok"), 1500);
          }}
        >
          {state === "retrying" ? "Connecting…" : "Try again"}
        </Button>
      }
    />
  );
}
