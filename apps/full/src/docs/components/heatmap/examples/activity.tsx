import { Heatmap } from "diakokit";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, "0"));

// Busy on weekday working hours, quiet at night and on weekends.
const values = days.map((_, d) =>
  hours.map((_, h) => {
    const work = h >= 9 && h <= 18 ? 40 - Math.abs(h - 13) * 5 : h >= 7 && h <= 22 ? 8 : 0;
    const weekend = d >= 5 ? 0.3 : 1;
    return Math.max(0, Math.round(work * weekend + ((d * 7 + h * 3) % 5)));
  }),
);

export default function Activity() {
  return (
    <Heatmap
      className="w-full max-w-2xl"
      aria-label="Sign-ins by weekday and hour: busiest on weekdays around 1 pm, quiet at night and on weekends"
      rows={days}
      columns={hours}
      values={values}
      formatValue={(v) => `${v} sign-ins`}
    />
  );
}
