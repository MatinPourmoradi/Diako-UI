import { FloatingRail, useToast } from "diakokit";
import { Copy, Download, Share2, Trash2 } from "lucide-react";

export default function Actions() {
  const toast = useToast();
  return (
    <div className="rounded-tile bg-canvas p-(--pad-tile)">
      <FloatingRail
        orientation="horizontal"
        aria-label="Report actions"
        onValueChange={(id) => toast.show({ title: `Action: ${id}` })}
        items={[
          { id: "copy", icon: <Copy />, label: "Copy" },
          { id: "download", icon: <Download />, label: "Download" },
          { id: "share", icon: <Share2 />, label: "Share" },
          "separator",
          { id: "delete", icon: <Trash2 />, label: "Delete" },
        ]}
      />
    </div>
  );
}
