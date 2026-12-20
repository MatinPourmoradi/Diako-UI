import { List, ListItem } from "diakokit";

const icon = (d: string) => (
  <span className="grid size-9 place-items-center rounded-item bg-sunken text-secondary">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      className="size-(--icon-md)"
    >
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export default function Links() {
  return (
    <List variant="card" aria-label="Settings" className="w-full max-w-lg">
      <ListItem
        href="#profile"
        leading={icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20a8 8 0 0 1 16 0")}
        title="Profile"
        description="Name, photo and language"
      />
      <ListItem
        href="#security"
        leading={icon("M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z")}
        title="Security"
        description="Password, two-factor and sessions"
        end="2 devices"
      />
      <ListItem
        href="#billing"
        leading={icon("M3 7h18v10H3zM3 11h18")}
        title="Billing"
        description="Plan, invoices and payment method"
      />
    </List>
  );
}
