import { Combobox } from "diakokit";

const OPTIONS = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];

export default function States() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Combobox aria-label="Small" size="sm" options={OPTIONS} value="a" onValueChange={() => {}} />
      <Combobox
        aria-label="Large"
        size="lg"
        options={OPTIONS}
        value={null}
        onValueChange={() => {}}
        placeholder="Large"
      />
      <Combobox
        aria-label="Invalid"
        invalid
        options={OPTIONS}
        value={null}
        onValueChange={() => {}}
        placeholder="Required"
      />
      <Combobox aria-label="Disabled" disabled options={OPTIONS} value="b" onValueChange={() => {}} />
    </div>
  );
}
