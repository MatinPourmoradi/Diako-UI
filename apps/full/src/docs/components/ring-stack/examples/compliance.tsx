import { RingStack } from "@halo/ui";

export default function Compliance() {
  // Point at a legend row: the other rings dim.
  return (
    <RingStack
      aria-label="Protected 92%, compliant 78%, patched 64%"
      center={
        <>
          <b className="text-stat-sm text-primary">1,240</b>
          devices
        </>
      }
      rings={[
        { label: "Protected", value: 92, display: "92%" },
        { label: "Compliant", value: 78, display: "78%" },
        { label: "Patched", value: 64, display: "64%" },
      ]}
    />
  );
}
