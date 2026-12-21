import { Breadcrumb, Button } from "diakokit";
import { useState } from "react";

const PATH = ["Home", "Workspaces", "Northwind", "Projects", "2026", "Q1", "Launch plan"];

export default function MaxItems() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-start gap-4">
      <Breadcrumb
        key={run}
        maxItems={4}
        items={PATH.map((label, index) => (index < PATH.length - 1 ? { label, href: "#" } : { label }))}
      />
      <Button size="sm" variant="ghost" onClick={() => setRun((n) => n + 1)}>
        Collapse again
      </Button>
    </div>
  );
}
