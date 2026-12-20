import { BarChart } from "diakokit";

export default function Single() {
  return (
    <BarChart
      className="w-full max-w-xl"
      aria-label="Orders per month, January to June: highest in June at 1,284"
      categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
      series={[{ id: "orders", label: "Orders", data: [820, 932, 901, 1034, 1190, 1284] }]}
    />
  );
}
