import { Button, TreeView, type TreeNode } from "diakokit";
import { File, Folder } from "lucide-react";
import { useState } from "react";

const NODES: TreeNode[] = [
  {
    id: "src",
    label: "src",
    icon: <Folder />,
    children: [
      { id: "app", label: "app.tsx", icon: <File /> },
      {
        id: "lib",
        label: "lib",
        icon: <Folder />,
        children: [{ id: "format", label: "format.ts", icon: <File /> }],
      },
    ],
  },
  {
    id: "docs",
    label: "docs",
    icon: <Folder />,
    children: [{ id: "readme", label: "README.md", icon: <File />, meta: "2 kB" }],
  },
];
const BRANCHES = ["src", "lib", "docs"];

export default function Controlled() {
  const [expanded, setExpanded] = useState<string[]>(["src"]);
  const [selected, setSelected] = useState("app");
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setExpanded(BRANCHES)}>
          Expand all
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setExpanded([])}>
          Collapse all
        </Button>
      </div>
      <TreeView
        aria-label="Files"
        nodes={NODES}
        expandedIds={expanded}
        onExpandedChange={setExpanded}
        selectedId={selected}
        onSelect={setSelected}
      />
      <p className="text-body-sm text-muted">Selected: {selected}</p>
    </div>
  );
}
