import { CodeBlock } from "diakokit";

const logs = Array.from(
  { length: 14 },
  (_, i) =>
    `2026-12-18 09:${String(10 + i).padStart(2, "0")}:04  ${i % 5 === 4 ? "WARN " : "INFO "} worker-${i % 3} processed batch ${1200 + i} in ${80 + i * 7}ms (queue depth ${40 - i})`,
).join("\n");

export default function Logs() {
  return (
    <CodeBlock title="worker.log" language="text" wrap maxLines={8} code={logs} className="w-full max-w-xl" />
  );
}
