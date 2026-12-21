import { Heatmap } from "diakokit";

const HOURS = ["9", "11", "13", "15", "17"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const VALUES = [
  [2, 5, 8, 4, 1],
  [3, 6, 9, 5, 2],
  [1, 4, 40, 6, 3],
  [2, 7, 8, 5, 2],
  [0, 3, 5, 2, 1],
];

export default function Max() {
  return (
    <Heatmap
      aria-label="Orders by hour"
      rows={DAYS}
      columns={HOURS}
      values={VALUES}
      max={10}
      formatValue={(v) => `${v} orders`}
      lessLabel="Quiet"
      moreLabel="Busy"
    />
  );
}
