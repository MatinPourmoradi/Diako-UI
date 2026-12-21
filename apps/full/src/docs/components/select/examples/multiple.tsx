import { Chip, FormField, Select } from "diakokit";
import { useState } from "react";

const TEAMS = [
  { value: "design", label: "Design" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "data", label: "Data" },
  { value: "support", label: "Support" },
];

export default function Multiple() {
  const [teams, setTeams] = useState(["design", "frontend"]);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FormField label="Teams">
        <Select multiple options={TEAMS} values={teams} onValuesChange={setTeams} placeholder="Pick teams" />
      </FormField>
      <div className="flex flex-wrap gap-2">
        {teams.map((team) => (
          <Chip
            key={team}
            size="sm"
            onRemove={() => setTeams((list) => list.filter((item) => item !== team))}
          >
            {TEAMS.find((option) => option.value === team)?.label ?? team}
          </Chip>
        ))}
      </div>
    </div>
  );
}
