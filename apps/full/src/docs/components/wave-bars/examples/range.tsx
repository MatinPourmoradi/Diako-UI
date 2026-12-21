import { WaveBars } from "diakokit";

const HOURS = [2, 1, 1, 0, 1, 3, 6, 9, 12, 14, 13, 11, 12, 13, 12, 10, 8, 6, 5, 4, 3, 3, 2, 2];

export default function Range() {
  return (
    <WaveBars
      aria-label="Requests by hour"
      data={HOURS}
      highlight={{ from: 9, to: 17 }}
      formatValue={(v, i) => `${i}:00 — ${v}k`}
    />
  );
}
