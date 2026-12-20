import { Avatar, Badge, List, ListItem } from "diakokit";

const members = [
  { name: "Sara Ahmadi", email: "sara@northwind.io", role: "Owner" },
  { name: "Daniel Kim", email: "daniel@northwind.io", role: "Admin" },
  { name: "Leila Rahimi", email: "leila@northwind.io", role: "Member" },
];

export default function Members() {
  return (
    <List aria-label="Members" className="w-full max-w-lg">
      {members.map((m) => (
        <ListItem
          key={m.email}
          leading={<Avatar name={m.name} size="sm" />}
          title={m.name}
          description={<span dir="ltr">{m.email}</span>}
          end={<Badge tone={m.role === "Owner" ? "brand" : "neutral"}>{m.role}</Badge>}
        />
      ))}
    </List>
  );
}
