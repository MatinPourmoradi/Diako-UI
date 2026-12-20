import { TreeView, type TreeNode } from "diakokit";
import { useState } from "react";

const nodes: TreeNode[] = [
  {
    id: "orders",
    label: "Orders",
    children: [
      { id: "orders.view", label: "View orders" },
      { id: "orders.refund", label: "Issue refunds" },
      { id: "orders.export", label: "Export" },
    ],
  },
  {
    id: "team",
    label: "Team",
    children: [
      { id: "team.invite", label: "Invite members" },
      { id: "team.roles", label: "Change roles" },
    ],
  },
];

export default function Permissions() {
  const [checked, setChecked] = useState(["orders.view", "orders.export"]);
  return (
    <TreeView
      aria-label="Permissions"
      className="w-full max-w-xs"
      nodes={nodes}
      defaultExpandedIds={["orders", "team"]}
      checkable
      checkedIds={checked}
      onCheckedChange={setChecked}
    />
  );
}
