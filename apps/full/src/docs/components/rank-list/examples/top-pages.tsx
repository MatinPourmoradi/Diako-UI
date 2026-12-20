import { RankList } from "diakokit";

const pages = [
  { label: "/pricing", visits: 12400 },
  { label: "/docs/getting-started", visits: 9800 },
  { label: "/blog/diako-2", visits: 6100 },
  { label: "/changelog", visits: 3900 },
  { label: "/careers", visits: 1700 },
];
const max = Math.max(...pages.map((p) => p.visits));

export default function TopPages() {
  const items = pages.map((p) => ({
    label: <span dir="ltr">{p.label}</span>,
    value: `${(p.visits / 1000).toFixed(1)}k`,
    share: (p.visits / max) * 100,
  }));

  return (
    <div className="grid w-full max-w-2xl gap-8 sm:grid-cols-2">
      <RankList aria-label="Top pages" items={items} />
      <RankList aria-label="Top pages (neutral)" tone="neutral" items={items} />
    </div>
  );
}
