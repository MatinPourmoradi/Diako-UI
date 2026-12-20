import { BottomSheet, BottomSheetItem, Button } from "diakokit";
import { Copy, Pencil, Share2, Trash2 } from "lucide-react";
import { useState } from "react";

export default function RowActions() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button variant="soft" onClick={() => setOpen(true)}>
        Order actions
      </Button>
      <BottomSheet open={open} onOpenChange={setOpen} title="Order #1042">
        <BottomSheetItem icon={<Pencil />} onClick={close}>
          Edit
        </BottomSheetItem>
        <BottomSheetItem icon={<Copy />} onClick={close}>
          Duplicate
        </BottomSheetItem>
        <BottomSheetItem icon={<Share2 />} onClick={close}>
          Share
        </BottomSheetItem>
        <BottomSheetItem icon={<Trash2 />} tone="danger" onClick={close}>
          Delete
        </BottomSheetItem>
      </BottomSheet>
    </>
  );
}
