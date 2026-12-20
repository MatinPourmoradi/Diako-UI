import { Input } from "diakokit";

export default function States() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input aria-label="Invalid" defaultValue="not-an-email" invalid />
      <Input aria-label="Disabled" defaultValue="Disabled" disabled />
      <Input aria-label="Read-only" defaultValue="ws-0042" readOnly />
      {/* Emails, URLs and codes stay left-to-right, even in a Persian form. */}
      <div dir="rtl" lang="fa">
        <Input aria-label="ایمیل" dir="ltr" type="email" placeholder="name@company.com" />
      </div>
    </div>
  );
}
