import { Button, Modal, type ModalProps } from "diakokit";
import { useState } from "react";

type Size = NonNullable<ModalProps["size"]>;

const SIZES: { size: Size; width: string }[] = [
  { size: "sm", width: "400px" },
  { size: "md", width: "480px" },
  { size: "lg", width: "640px" },
  { size: "xl", width: "800px" },
  { size: "2xl", width: "1024px" },
  { size: "full", width: "the viewport" },
];

export default function Sizes() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<Size>("md");
  const current = SIZES.find((item) => item.size === size);

  return (
    <div className="flex flex-wrap gap-2">
      {SIZES.map((item) => (
        <Button
          key={item.size}
          variant="secondary"
          onClick={() => {
            setSize(item.size);
            setOpen(true);
          }}
        >
          {item.size}
        </Button>
      ))}
      <Modal
        open={open}
        onOpenChange={setOpen}
        size={size}
        title={`Size ${size}`}
        footer={<Button onClick={() => setOpen(false)}>Done</Button>}
      >
        <p className="text-secondary">
          {current?.width === "the viewport"
            ? "Fills the viewport, keeping a 24px margin. Good for editors and previews."
            : `Up to ${current?.width} wide. On smaller screens it keeps a 24px margin.`}
        </p>
      </Modal>
    </div>
  );
}
