import { Avatar, AvatarGroup } from "@halo/ui";

const TEAM = ["Sara Ahmadi", "Mina Karimi", "Reza Tehrani", "Ali Rad", "Neda Pour", "Omid Zand"];

export default function Group() {
  return (
    <AvatarGroup max={4} size="sm" aria-label="Assignees" overflowLabel={(n) => `${n} more assignees`}>
      {TEAM.map((name) => (
        <Avatar key={name} name={name} />
      ))}
    </AvatarGroup>
  );
}
