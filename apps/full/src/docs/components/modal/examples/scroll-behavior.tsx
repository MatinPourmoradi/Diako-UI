import { Button, Modal, type ModalProps } from "diakokit";
import { useState } from "react";

type Scroll = NonNullable<ModalProps["scrollBehavior"]>;

const CLAUSES = Array.from({ length: 14 }, (_, index) => index + 1);

export default function ScrollBehavior() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState<Scroll>("inside");
  const show = (next: Scroll) => {
    setScroll(next);
    setOpen(true);
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="secondary" onClick={() => show("inside")}>
        Scroll inside
      </Button>
      <Button variant="secondary" onClick={() => show("outside")}>
        Scroll outside
      </Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        size="lg"
        scrollBehavior={scroll}
        title="Terms of service"
        description={
          scroll === "inside"
            ? "The body scrolls; the header and footer stay in view."
            : "The whole dialog scrolls with the page behind it."
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Decline
            </Button>
            <Button onClick={() => setOpen(false)}>Accept</Button>
          </>
        }
      >
        {CLAUSES.map((clause) => (
          <p key={clause} className="text-secondary">
            {clause}. Your workspace data stays yours. We process it only to run the service, keep it secure
            and meet our legal duties, and we delete it within 30 days of closing your account.
          </p>
        ))}
      </Modal>
    </div>
  );
}
