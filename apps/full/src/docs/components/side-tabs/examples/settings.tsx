import { SideTabs } from "diakokit";
import { useState } from "react";

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

const sections = [
  {
    value: "profile",
    label: "Profile",
    icon: icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20a8 8 0 0 1 16 0"),
    text: "Name, photo and language.",
  },
  {
    value: "security",
    label: "Security",
    icon: icon("M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"),
    text: "Password, two-factor and sessions.",
  },
  {
    value: "notifications",
    label: "Notifications",
    icon: icon("M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4"),
    text: "Email and push preferences.",
  },
  {
    value: "billing",
    label: "Billing",
    icon: icon("M3 7h18v10H3zM3 11h18"),
    text: "Plan, invoices and payment method.",
  },
  {
    value: "api",
    label: "API tokens",
    icon: icon("M8 9l-4 3 4 3M16 9l4 3-4 3"),
    text: "Personal tokens for scripts.",
  },
];

export default function Settings() {
  const [section, setSection] = useState("security");
  const current = sections.find((s) => s.value === section);

  return (
    <div className="grid w-full gap-6 md:grid-cols-[auto_minmax(0,1fr)]">
      <SideTabs
        aria-label="Settings"
        items={sections}
        value={section}
        onValueChange={setSection}
        sticky={false}
      />
      <section className="grid content-start gap-1">
        <h3 className="m-0 text-h4 text-primary">{current?.label}</h3>
        <p className="m-0 text-body-sm text-secondary">{current?.text}</p>
      </section>
    </div>
  );
}
