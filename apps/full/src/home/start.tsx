import { CodeBlock, SegmentedControl } from "diakokit";
import { useState } from "react";
import { CREATE_COMMAND, INSTALL_COMMAND } from "../site.ts";

const PATHS = [
  { value: "new", label: "New panel" },
  { value: "existing", label: "Existing project" },
] as const;
type Path = (typeof PATHS)[number]["value"];

const STEPS: Record<Path, { title: string; text: string; code: string; language: string }[]> = {
  new: [
    {
      title: "Create it",
      text: "A sidebar, a topbar, a sign-in page and both themes are already in place.",
      code: `${CREATE_COMMAND}\ncd my-panel\nnpm install`,
      language: "bash",
    },
    { title: "Run it", text: "Open the address it prints.", code: "npm run dev", language: "bash" },
    {
      title: "Make it yours",
      text: "Add pages in src/pages and drop in components.",
      code: `import { Button } from "diakokit/button";\n\n<Button variant="brand">Upgrade</Button>`,
      language: "tsx",
    },
  ],
  existing: [
    {
      title: "Install it",
      text: "You need React 19 and Tailwind CSS v4.",
      code: INSTALL_COMMAND,
      language: "bash",
    },
    {
      title: "Load the styles",
      text: "In your main CSS file, in place of the Tailwind import.",
      code: `@import "diakokit/globals.css";`,
      language: "css",
    },
    {
      title: "Use a component",
      text: "Each one has its own entry point, so your bundle stays small.",
      code: `import { Button } from "diakokit/button";\n\n<Button variant="brand">Upgrade</Button>`,
      language: "tsx",
    },
  ],
};

export function Start() {
  const [path, setPath] = useState<Path>("new");
  return (
    <section id="start" aria-labelledby="start-title" className="flex flex-col items-center gap-8 py-20">
      <h2 id="start-title" className="text-center text-display-md text-balance text-primary">
        Running in a few minutes
      </h2>
      <SegmentedControl
        size="md"
        aria-label="How you want to start"
        options={[...PATHS]}
        value={path}
        onChange={setPath}
      />
      <ol key={path} className="grid w-full grid-cols-1 gap-(--gap-bento) lg:grid-cols-3">
        {STEPS[path].map(({ title, text, code, language }, index) => (
          <li
            key={title}
            className="flex min-w-0 animate-rise-in flex-col gap-3 rounded-tile bg-tile p-(--pad-tile)"
            style={{ animationDelay: `calc(${index} * var(--stagger-step))` }}
          >
            <h3 className="text-h3 text-primary">
              <span className="text-muted">{index + 1}</span> {title}
            </h3>
            <p className="flex-1 text-body text-secondary">{text}</p>
            <CodeBlock code={code} language={language} aria-label={title} />
          </li>
        ))}
      </ol>
    </section>
  );
}
