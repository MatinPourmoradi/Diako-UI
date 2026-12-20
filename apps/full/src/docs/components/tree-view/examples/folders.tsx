import { TreeView, type TreeNode } from "diakokit";
import { useState } from "react";

const folder = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round">
    <path d="M3 6h6l2 2h10v11H3z" />
  </svg>
);
const file = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round">
    <path d="M6 3h8l4 4v14H6zM14 3v4h4" />
  </svg>
);

const nodes: TreeNode[] = [
  {
    id: "design",
    label: "Design",
    icon: folder,
    meta: 24,
    children: [
      {
        id: "brand",
        label: "Brand",
        icon: folder,
        meta: 8,
        children: [
          { id: "logo", label: "logo.svg", icon: file },
          { id: "palette", label: "palette.pdf", icon: file },
        ],
      },
      {
        id: "product",
        label: "Product",
        icon: folder,
        meta: 16,
        children: [{ id: "flows", label: "flows.fig", icon: file }],
      },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    icon: folder,
    meta: 3,
    children: [{ id: "q4", label: "q4-report.xlsx", icon: file }],
  },
  { id: "readme", label: "README.md", icon: file },
];

export default function Folders() {
  const [selected, setSelected] = useState("brand");
  return (
    <TreeView
      aria-label="Files"
      className="w-full max-w-xs"
      nodes={nodes}
      defaultExpandedIds={["design", "brand"]}
      selectedId={selected}
      onSelect={setSelected}
    />
  );
}
