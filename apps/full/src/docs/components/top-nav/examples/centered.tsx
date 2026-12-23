import { Button, TopNav } from "diakokit";

export default function Centered() {
  return (
    <div className="w-full overflow-hidden rounded-tile border border-border">
      <TopNav
        align="center"
        brand={<span className="text-label text-primary">Northwind</span>}
        items={[
          { href: "#", label: "Product", active: true },
          { href: "#", label: "Pricing" },
          { href: "#", label: "Docs" },
        ]}
        end={<Button size="sm">Sign up</Button>}
      />
    </div>
  );
}
