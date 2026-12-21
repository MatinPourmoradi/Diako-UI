import { Chip, Input } from "diakokit";
import { useState } from "react";

export default function AddTags() {
  const [tags, setTags] = useState(["react", "tailwind"]);
  const [draft, setDraft] = useState("");
  const add = () => {
    const tag = draft.trim();
    if (tag && !tags.includes(tag)) setTags((list) => [...list, tag]);
    setDraft("");
  };
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input
        aria-label="New tag"
        placeholder="Add a tag and press Enter"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") add();
        }}
      />
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Chip key={tag} size="sm" onRemove={() => setTags((list) => list.filter((item) => item !== tag))}>
            {tag}
          </Chip>
        ))}
      </div>
    </div>
  );
}
