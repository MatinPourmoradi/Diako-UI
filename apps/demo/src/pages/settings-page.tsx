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
import { useFormat } from "../lib/format.ts";
import { usePreferences } from "../hooks/use-preferences.ts";
import { useWords } from "../lib/words.ts";

/** Isolated left to right, so the parts keep their order in a Persian sentence. */
const PHONE = "\u2066+98 912 ••• 4821\u2069";

type Section = "store" | "security" | "notifications" | "payments";

const strengthOf = (p: string): PasswordStrength =>
  Math.min(
    4,
    [p.length >= 8, /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length,
  ) as PasswordStrength;

export function SettingsPage() {
  const { t } = useWords();
  const [section, setSection] = useState<Section>("store");
  return (
    <>
      <PageHeader
        title={t("Settings", "تنظیمات")}
        description={t(
          "Your store, your account and how we reach you.",
          "فروشگاه، حساب شما و راه‌های خبر دادن به شما.",
        )}
      />
      <div className="grid gap-(--gap-bento) md:grid-cols-[14rem_1fr]">
        <SideTabs
          aria-label={t("Settings sections", "بخش‌های تنظیمات")}
          sticky
          value={section}
          onValueChange={(v) => setSection(v as Section)}
          items={[
            { value: "store", label: t("Store", "فروشگاه"), icon: <Store /> },
            { value: "security", label: t("Security", "امنیت"), icon: <Shield /> },
            { value: "notifications", label: t("Notifications", "اعلان‌ها"), icon: <Bell /> },
            { value: "payments", label: t("Payments", "پرداخت‌ها"), icon: <CreditCard /> },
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
  const { t } = useWords();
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
        toast.show({ title: t("Store settings saved", "تنظیمات فروشگاه ذخیره شد"), status: "success" });
      }}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_12rem]">
        <div className="grid gap-6">
          <FormSection
            title={t("Store", "فروشگاه")}
            description={t("Shown on receipts and emails.", "در رسیدها و ایمیل‌ها دیده می‌شود.")}
          >
            <span id="store-name" />
            <FormField label={t("Store name", "نام فروشگاه")} required>
              <Input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setDirty(true);
                }}
              />
            </FormField>
            <FormField label={t("Currency", "واحد پول")}>
              <Select
                value={currency}
                onValueChange={(v) => {
                  setCurrency(v);
                  setDirty(true);
                }}
                options={[
                  { value: "usd", label: t("US dollar ($)", "دلار آمریکا ($)") },
                  { value: "eur", label: t("Euro (€)", "یورو (€)") },
                  { value: "irr", label: t("Iranian rial (﷼)", "ریال ایران (﷼)") },
                ]}
              />
            </FormField>
          </FormSection>
          <FormSection
            title={t("Look", "ظاهر")}
            description={t("For you and your team in this panel.", "برای شما و تیمتان در این پنل.")}
          >
            <span id="look" />
            <FormField label={t("Theme", "تم")}>
              <SegmentedControl
                aria-label={t("Theme", "تم")}
                value={preferences.theme}
                onChange={(theme) => update({ theme })}
                options={[
                  { value: "light", label: t("Light", "روشن") },
                  { value: "dark", label: t("Dark", "تیره") },
                  { value: "system", label: t("System", "مثل دستگاه") },
                ]}
              />
            </FormField>
            <RadioGroup
              legend={t("Language", "زبان")}
              value={preferences.locale}
              onValueChange={(v) => update({ locale: v as "en" | "fa" })}
            >
              <Radio value="en" label="English" />
              <Radio
                value="fa"
                label="فارسی"
                description={t(
                  "Right to left, Persian digits and calendar",
                  "راست به چپ، با رقم‌ها و تقویم فارسی",
                )}
              />
            </RadioGroup>
          </FormSection>
        </div>
        <Anchor
          className="max-lg:hidden"
          title={t("On this page", "در این صفحه")}
          items={[
            { id: "store-name", label: t("Store", "فروشگاه") },
            { id: "look", label: t("Look", "ظاهر") },
          ]}
        />
      </div>
      <FormActions sticky={dirty}>
        <Button type="submit" disabled={!dirty}>
          {t("Save", "ذخیره")}
        </Button>
      </FormActions>
    </form>
  );
}

function SecuritySettings() {
  const { t } = useWords();
  const format = useFormat();
  const toast = useToast();
  const [password, setPassword] = useState("");
  const [twoStep, setTwoStep] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [code, setCode] = useState("");
  const [invalid, setInvalid] = useState(false);

  return (
    <div className="grid gap-6">
      <FormSection
        title={t("Password", "رمز عبور")}
        description={t(
          "At least 8 characters. A sentence is easier to remember.",
          "دست‌کم ۸ نویسه. یک جمله راحت‌تر به یاد می‌ماند.",
        )}
      >
        <FormField
          label={t("New password", "رمز عبور تازه")}
          hint={t("Try mixing words, numbers and a symbol.", "ترکیبی از کلمه، عدد و نشانه بنویسید.")}
        >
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
              toast.show({ title: t("Password changed", "رمز عبور عوض شد"), status: "success" });
            }}
          >
            {t("Change password", "تغییر رمز عبور")}
          </Button>
        </div>
      </FormSection>
      <FormSection
        title={t("Two-step sign-in", "ورود دو مرحله‌ای")}
        description={t(
          "A code from your phone on every new device.",
          "برای هر دستگاه تازه، کدی از موبایل شما.",
        )}
      >
        <Switch
          layout="row"
          label={t("Ask for a code", "درخواست کد")}
          checked={twoStep}
          onCheckedChange={(on) => (on ? setVerifying(true) : setTwoStep(false))}
        />
        {twoStep && (
          <Alert tone="success" title={t("Two-step sign-in is on", "ورود دو مرحله‌ای روشن است")}>
            {t(`Codes go to ${PHONE}.`, `کدها به ${format.digits(PHONE)} فرستاده می‌شوند.`)}
          </Alert>
        )}
      </FormSection>

      <Modal
        open={verifying}
        onOpenChange={setVerifying}
        size="sm"
        title={t("Enter the code", "کد را وارد کنید")}
        description={t(
          `We sent a 6-digit code to ${PHONE}. (In this demo: 123456.)`,
          `یک کد ۶ رقمی به ${format.digits(PHONE)} فرستادیم. (در این نمایش: ۱۲۳۴۵۶)`,
        )}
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
              toast.show({
                title: t("Two-step sign-in is on", "ورود دو مرحله‌ای روشن است"),
                status: "success",
              });
            } else setInvalid(true);
          }}
        />
        {invalid && (
          <p className="text-caption text-danger">
            {t(
              "That code is not right. Check it and try again.",
              "این کد درست نیست. بررسی کنید و دوباره بنویسید.",
            )}
          </p>
        )}
      </Modal>
    </div>
  );
}

function NotificationSettings() {
  const { t } = useWords();
  const [prefs, setPrefs] = useState({ orders: true, stock: true, reviews: false, digest: true });
  const set = (key: keyof typeof prefs) => (on: boolean) => setPrefs((p) => ({ ...p, [key]: on }));
  return (
    <FormSection
      title={t("Tell me about", "به من خبر بده")}
      description={t("By email and in the bell at the top.", "با ایمیل و در زنگ بالای صفحه.")}
    >
      <Switch
        layout="row"
        label={t("New orders", "سفارش‌های تازه")}
        checked={prefs.orders}
        onCheckedChange={set("orders")}
      />
      <Switch
        layout="row"
        label={t("Low stock", "موجودی کم")}
        description={t("When fewer than 5 are left.", "وقتی کمتر از ۵ عدد مانده باشد.")}
        checked={prefs.stock}
        onCheckedChange={set("stock")}
      />
      <Switch
        layout="row"
        label={t("New reviews", "نظرهای تازه")}
        checked={prefs.reviews}
        onCheckedChange={set("reviews")}
      />
      <Switch
        layout="row"
        label={t("Weekly summary", "خلاصهٔ هفتگی")}
        description={t("Mondays at 9:00.", "دوشنبه‌ها ساعت ۹:۰۰.")}
        checked={prefs.digest}
        onCheckedChange={set("digest")}
      />
    </FormSection>
  );
}

function PaymentSettings() {
  const { t } = useWords();
  const [state, setState] = useState<"failed" | "retrying" | "ok">("failed");
  if (state === "ok")
    return (
      <Card
        title={t("Payments connected", "پرداخت وصل است")}
        description={t("Payouts every Monday to IBAN •••• 4410.", "واریز هر دوشنبه به شبای •••• ۴۴۱۰.")}
      >
        <Link href="#" onClick={(e) => e.preventDefault()}>
          {t("View payout history", "دیدن تاریخچهٔ واریزها")}
        </Link>
      </Card>
    );
  return (
    <ErrorState
      code="offline"
      title={t("We could not reach your payment provider", "به سرویس پرداخت وصل نشدیم")}
      description={t(
        "Your shop still takes orders; payouts wait until the connection is back.",
        "فروشگاه همچنان سفارش می‌گیرد؛ واریزها تا برقراری دوبارهٔ اتصال صبر می‌کنند.",
      )}
      actions={
        <Button
          leadingIcon={state === "retrying" ? <Spinner size="sm" /> : <Plug />}
          disabled={state === "retrying"}
          onClick={() => {
            setState("retrying");
            setTimeout(() => setState("ok"), 1500);
          }}
        >
          {state === "retrying" ? t("Connecting…", "در حال اتصال…") : t("Try again", "تلاش دوباره")}
        </Button>
      }
    />
  );
}
