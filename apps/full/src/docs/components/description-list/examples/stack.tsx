import { DescriptionList } from "diakokit";

export default function Stack() {
  return (
    <DescriptionList
      layout="stack"
      className="w-full max-w-xs"
      items={[
        { label: "Invoice", value: "INV-20481", ltr: true },
        { label: "Customer", value: "Northwind Traders" },
        { label: "Amount", value: "$1,240.00" },
        { label: "Due", value: "January 5, 2027" },
      ]}
    />
  );
}
