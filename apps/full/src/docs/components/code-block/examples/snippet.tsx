import { CodeBlock } from "diakokit";

const code = `import { Button } from "diakokit";

// Retries three times before giving up.
export async function save(id: string) {
  const res = await fetch(\`/api/items/\${id}\`, { method: "PUT" });
  return res.ok ? "saved" : null;
}`;

export default function Snippet() {
  return <CodeBlock title="save.ts" code={code} className="w-full max-w-xl" />;
}
