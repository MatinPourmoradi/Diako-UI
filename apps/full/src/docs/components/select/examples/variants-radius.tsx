import { Select } from "diakokit";

const OPTIONS = [
  { value: "day", label: "Daily" },
  { value: "week", label: "Weekly" },
];

export default function VariantsRadius() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
      <Select aria-label="Outline" options={OPTIONS} defaultValue="day" />
      <Select aria-label="Soft" variant="soft" options={OPTIONS} defaultValue="day" />
      <Select aria-label="Underline" variant="underline" options={OPTIONS} defaultValue="day" />
      <Select aria-label="Radius md" radius="md" options={OPTIONS} defaultValue="week" />
      <Select aria-label="Radius sm" radius="sm" options={OPTIONS} defaultValue="week" />
      <Select aria-label="Radius none" radius="none" options={OPTIONS} defaultValue="week" />
    </div>
  );
}
