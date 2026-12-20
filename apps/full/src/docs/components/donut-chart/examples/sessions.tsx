import { DonutChart } from "diakokit";

export default function Sessions() {
  return (
    <DonutChart
      className="w-full max-w-md"
      aria-label="Sessions by device: desktop 58%, mobile 34%, tablet 8%"
      total="12,480"
      totalLabel="Sessions"
      parts={[
        { id: "desktop", label: "Desktop", value: 7238 },
        { id: "mobile", label: "Mobile", value: 4243 },
        { id: "tablet", label: "Tablet", value: 999 },
      ]}
    />
  );
}
