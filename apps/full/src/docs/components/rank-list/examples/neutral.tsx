import { Button, RankList } from "diakokit";
import { useState } from "react";

const make = () =>
  ["Iran", "Germany", "Japan", "Brazil"]
    .map((label) => ({ label, share: Math.round(Math.random() * 90 + 10) }))
    .sort((a, b) => b.share - a.share)
    .map((item) => ({ ...item, value: `${item.share}%` }));

export default function Neutral() {
  const [items, setItems] = useState(make);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <RankList tone="neutral" aria-label="Visitors by country" items={items} />
      <Button size="sm" variant="secondary" className="self-start" onClick={() => setItems(make())}>
        Shuffle
      </Button>
    </div>
  );
}
