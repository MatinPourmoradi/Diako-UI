import { SideTabs } from "diakokit";
import { Bell, CreditCard, Shield, User } from "lucide-react";
import { useState } from "react";

const ITEMS = [
  { value: "profile", label: "Profile", icon: <User /> },
  { value: "security", label: "Security", icon: <Shield /> },
  { value: "notifications", label: "Notifications", icon: <Bell /> },
  { value: "billing", label: "Billing", icon: <CreditCard />, disabled: true },
];

export default function Icons() {
  const [section, setSection] = useState("profile");
  return (
    <div className="grid w-full max-w-2xl grid-cols-[12rem_1fr] gap-6">
      <SideTabs
        aria-label="Account"
        items={ITEMS}
        value={section}
        onValueChange={setSection}
        sticky={false}
      />
      <p className="text-body text-secondary">Showing the {section} section.</p>
    </div>
  );
}
