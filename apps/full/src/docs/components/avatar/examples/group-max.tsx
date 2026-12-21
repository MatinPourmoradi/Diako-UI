import { Avatar, AvatarGroup, Button } from "diakokit";
import { useState } from "react";

const PEOPLE = [
  "Sara Ahmadi",
  "Leo Park",
  "Mina Rahimi",
  "Omid Karimi",
  "Ana Silva",
  "Kai Tanaka",
  "Noor Haddad",
];

export default function GroupMax() {
  const [count, setCount] = useState(5);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <AvatarGroup max={3} overflowLabel={(hidden) => `${hidden} more people`}>
        {PEOPLE.slice(0, count).map((person) => (
          <Avatar key={person} name={person} />
        ))}
      </AvatarGroup>
      <Button
        size="sm"
        variant="secondary"
        disabled={count >= PEOPLE.length}
        onClick={() => setCount((n) => n + 1)}
      >
        Add person
      </Button>
      <Button size="sm" variant="ghost" disabled={count <= 1} onClick={() => setCount((n) => n - 1)}>
        Remove
      </Button>
    </div>
  );
}
