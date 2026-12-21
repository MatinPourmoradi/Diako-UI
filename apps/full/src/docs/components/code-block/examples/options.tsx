import { CodeBlock } from "diakokit";

const LONG = `const url = "https://api.northwind.io/v2/reports/quarterly?region=north&include=revenue,costs,margin&format=csv";`;
const LINES = Array.from({ length: 12 }, (_, index) => `line ${index + 1}: ok`).join("\n");

export default function Options() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <CodeBlock code={LONG} wrap title="Wrapped" />
      <CodeBlock code={LINES} language="text" maxLines={5} title="build.log" />
    </div>
  );
}
