import { Badge, CopyButton, DescriptionList } from "diakokit";

export default function LtrValues() {
  return (
    <DescriptionList
      className="w-full max-w-lg"
      items={[
        { label: "Order", value: "#1042" },
        {
          label: "Status",
          value: (
            <Badge tone="success" variant="soft">
              Paid
            </Badge>
          ),
        },
        { label: "Customer email", value: "sara@northwind.io", ltr: true },
        { label: "Transaction ID", value: <CopyButton value="txn_3NqJk2LkdIwHu7ix" showValue />, ltr: true },
      ]}
    />
  );
}
