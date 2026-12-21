import { Avatar, Chip } from "diakokit";
import { useState } from "react";

const PEOPLE = ["Sara Ahmadi", "Leo Park", "Mina Rahimi"];

export default function WithAvatar() {
  const [people, setPeople] = useState(PEOPLE);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Chip size="sm" avatar={<Avatar name="Sara Ahmadi" />}>
          Small
        </Chip>
        <Chip avatar={<Avatar name="Leo Park" tone="brand" />}>Medium</Chip>
        <Chip size="lg" avatar={<Avatar name="Mina Rahimi" tone="inverse" />}>
          Large
        </Chip>
      </div>
      <div className="flex flex-wrap gap-2">
        {people.map((person) => (
          <Chip
            key={person}
            avatar={<Avatar name={person} />}
            onRemove={() => setPeople((list) => list.filter((item) => item !== person))}
          >
            {person}
          </Chip>
        ))}
      </div>
    </div>
  );
}
