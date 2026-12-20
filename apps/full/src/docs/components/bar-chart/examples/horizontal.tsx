import { BarChart } from "diakokit";

export default function Horizontal() {
  return (
    <BarChart
      orientation="horizontal"
      className="w-full max-w-xl"
      aria-label="Open requests by department"
      categories={["Engineering", "Customer support", "Design", "Finance and legal", "Marketing"]}
      series={[{ id: "open", label: "Open requests", data: [42, 31, 18, 12, 9] }]}
      focusedIndex={0}
    />
  );
}
