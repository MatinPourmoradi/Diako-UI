import { Breadcrumb } from "diakokit";

export default function Basics() {
  return (
    <div className="flex flex-col gap-4">
      <Breadcrumb
        items={[
          { label: "Dashboard", href: "#" },
          { label: "Customers", href: "#" },
          { label: "Sara Ahmadi" },
        ]}
      />
      <Breadcrumb
        aria-label="Breadcrumb, long path"
        items={[
          { label: "Dashboard", href: "#" },
          { label: "Settings", href: "#" },
          { label: "Workspace", href: "#" },
          { label: "Billing", href: "#" },
          { label: "Invoices", href: "#" },
          { label: "INV-2041" },
        ]}
      />
    </div>
  );
}
