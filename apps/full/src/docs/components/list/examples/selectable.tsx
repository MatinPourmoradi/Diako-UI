import { Avatar, List, ListItem } from "diakokit";
import { useState } from "react";

const PEOPLE = [
  { id: "sara", name: "Sara Ahmadi", role: "Design" },
  { id: "leo", name: "Leo Park", role: "Engineering" },
  { id: "mina", name: "Mina Rahimi", role: "Support" },
];

export default function Selectable() {
  const [picked, setPicked] = useState("leo");
  return (
    <List variant="card" interactive aria-label="Assignee" className="w-full max-w-sm">
      {PEOPLE.map((person) => (
        <ListItem
          key={person.id}
          leading={<Avatar name={person.name} size="sm" />}
          title={person.name}
          description={person.role}
          selected={picked === person.id}
          onClick={() => setPicked(person.id)}
        />
      ))}
    </List>
  );
}
