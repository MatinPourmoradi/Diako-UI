import { CtaButton } from "diakokit";

export default function Magnetic() {
  return (
    <div className="flex flex-wrap items-center gap-12 p-8">
      <CtaButton magnetic tone="brand">
        Magnetic
      </CtaButton>
      <CtaButton tone="brand">Still</CtaButton>
    </div>
  );
}
