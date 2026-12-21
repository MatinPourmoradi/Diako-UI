import { Badge, UserCell } from "diakokit";

const MEMBERS = [
  { name: "Sara Ahmadi", email: "sara@northwind.io", role: "Owner", status: "online" },
  { name: "Leo Park", email: "leo@northwind.io", role: "Admin", status: "away" },
  { name: "Mina Rahimi", email: "mina@northwind.io", role: "Member", status: "offline" },
] as const;

export default function Members() {
  return (
    <ul className="flex w-full max-w-md flex-col divide-y divide-subtle">
      {MEMBERS.map((member) => (
        <li key={member.email} className="flex items-center justify-between gap-3 py-3">
          <UserCell name={member.name} meta={member.email} metaLtr status={member.status} />
          <Badge variant="soft" tone={member.role === "Owner" ? "brand" : "neutral"}>
            {member.role}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
