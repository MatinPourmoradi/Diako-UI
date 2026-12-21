import { CopyButton, useToast } from "diakokit";

const KEYS = [
  { name: "Production", value: "sk_live_51H8xQ2eZvKYlo2C" },
  { name: "Staging", value: "sk_test_4eC39HqLyjWDarjtT1" },
];

export default function ApiKeys() {
  const toast = useToast();
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      {KEYS.map((key) => (
        <div key={key.name} className="grid grid-cols-[6rem_1fr] items-center gap-3">
          <span className="text-label text-secondary">{key.name}</span>
          <CopyButton
            showValue
            value={key.value}
            onCopy={() => toast.show({ title: `${key.name} key copied` })}
          />
        </div>
      ))}
    </div>
  );
}
