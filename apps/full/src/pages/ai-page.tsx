import { CopyButton, SegmentedControl, Tile } from "diakokit";
import { ArrowDown, KeyRound, Laptop, Tag } from "lucide-react";
import { useState } from "react";
import { CLIENTS } from "../ai/clients.ts";
import { Replay } from "../ai/replay.tsx";
import { ToolTiles } from "../ai/tool-tiles.tsx";
import { BentoSection } from "../components/bento-section.tsx";
import { CodeBlock } from "../components/code-block.tsx";
import { ManagerSwitch, YarnNote } from "../components/command-block.tsx";
import { DocPage } from "../components/doc-page.tsx";
import { useManager } from "../lib/package-manager.ts";

function Hero() {
  return (
    <header className="grid grid-cols-1 gap-(--gap-bento) lg:grid-cols-3">
      <Tile tone="brand" className="justify-between gap-12 p-8 max-sm:p-6 lg:col-span-2">
        <h1 className="text-display-md text-balance">MCP Server</h1>
        <div className="flex max-w-[30rem] flex-col gap-3">
          <p className="text-h3 text-balance">
            A small program your AI assistant asks when it needs to know something about Diako UI.
          </p>
          <p className="text-body-lg">
            Connect it once. From then on Claude, Cursor or Codex looks up the real components, props and
            rules while it writes, instead of guessing them.
          </p>
        </div>
      </Tile>
      <Tile
        tone="accent"
        interactive
        className="justify-between gap-12 p-8 max-sm:p-6"
        render={<a href="#connect" />}
      >
        <ArrowDown aria-hidden className="size-10 self-end" />
        <span className="flex flex-col gap-1">
          <span className="text-h2">Connect it</span>
          <span className="text-body">One line in Claude Code, a few in Cursor, VS Code or Codex.</span>
        </span>
      </Tile>
    </header>
  );
}

const TRY = "Build a customers page with diakokit: a title with an Add button, a search and a table.";

function Connect() {
  const [value, setValue] = useState(CLIENTS[0].value);
  const [manager] = useManager();
  const client = CLIENTS.find((c) => c.value === value) ?? CLIENTS[0];
  return (
    <BentoSection
      id="connect"
      title="Connect it"
      description="Choose the program you write code with. You need Node.js 20 or newer."
      end={
        <div className="max-w-full overflow-x-auto [scrollbar-width:none]">
          <SegmentedControl
            aria-label="Program"
            options={CLIENTS.map(({ value, label }) => ({ value, label }))}
            value={value}
            onChange={setValue}
          />
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-(--gap-bento) @min-[46rem]:grid-cols-2">
        <Tile className="gap-4">
          <h3 className="text-h4 text-primary">1. Add the server</h3>
          <p className="text-body text-secondary">{client.where}</p>
          <ManagerSwitch />
          <CodeBlock language="text" label={client.file} code={client.code(manager)} />
          <YarnNote />
        </Tile>
        <Tile className="gap-4">
          <div className="flex h-6 items-center justify-between gap-3">
            <h3 className="text-h4 text-primary">2. Ask for a page</h3>
            <CopyButton value={TRY} label="Copy request" />
          </div>
          <p className="text-body text-secondary">
            Start a new chat and say what you need. Name diakokit once, so it knows where to look.
          </p>
          <p className="mt-auto text-h3 text-balance text-primary">“{TRY}”</p>
        </Tile>
      </div>
    </BentoSection>
  );
}

const FACTS = [
  { icon: Laptop, title: "Stays on your computer", text: "It reads its own docs and never sees your files." },
  { icon: KeyRound, title: "No key, no account", text: "Free and open source, like the rest of the kit." },
  {
    icon: Tag,
    title: "Same version as the kit",
    text: "Version 1.2 of one describes version 1.2 of the other.",
  },
];

function Facts() {
  return (
    <BentoSection id="facts" title="Good to know">
      <div className="grid grid-cols-1 gap-(--gap-bento) @min-[46rem]:grid-cols-3">
        {FACTS.map(({ icon: Icon, title, text }) => (
          <Tile key={title} tone="quiet" className="gap-6">
            <Icon aria-hidden className="size-6 stroke-[1.5] text-muted" />
            <div className="flex flex-col gap-1">
              <h3 className="text-h4 text-primary">{title}</h3>
              <p className="text-body text-secondary">{text}</p>
            </div>
          </Tile>
        ))}
      </div>
    </BentoSection>
  );
}

/** The MCP server for AI assistants: a replay of one at work, how to connect it and what it answers. */
export function AiPage() {
  return (
    <DocPage header={<Hero />}>
      <Replay />
      <Connect />
      <ToolTiles />
      <Facts />
    </DocPage>
  );
}
