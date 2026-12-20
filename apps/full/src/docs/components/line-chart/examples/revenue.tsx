import { LineChart } from "diakokit";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Revenue() {
  return (
    <LineChart
      className="w-full max-w-2xl"
      aria-label="Monthly revenue: this year rose from 42k to 88k dollars, above last year in every month"
      labels={months}
      formatValue={(v) => `$${v}k`}
      series={[
        { id: "this", label: "This year", data: [42, 47, 51, 49, 58, 63, 61, 70, 74, 79, 84, 88] },
        { id: "pro", label: "Pro plan", data: [18, 20, 22, 23, 27, 29, 30, 34, 36, 39, 41, 44] },
        {
          id: "last",
          label: "Last year",
          dashed: true,
          data: [35, 37, 40, 41, 44, 47, 46, 50, 53, 55, 58, null],
        },
      ]}
    />
  );
}
