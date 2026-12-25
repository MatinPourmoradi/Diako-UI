import { Badge, Switch, Tile } from "diakokit";
import type { ReactNode } from "react";
import { BentoSection } from "../components/bento-section.tsx";
import { catalogItems } from "../docs/catalog.ts";
import { createCommand } from "../lib/package-manager.ts";

const chip = "rounded-full bg-sunken px-3 py-1.5 text-label-sm text-primary";
const COLOURS = ["bg-brand", "bg-accent", "bg-inverse", "bg-warning", "bg-danger"];

interface Tool {
  name: string;
  text: string;
  tone?: "accent" | "brand";
  wide?: boolean;
  picture: ReactNode;
}

const TOOLS: Tool[] = [
  {
    name: "list_components",
    text: `Finds the right part among ${catalogItems.length}, by name or by need.`,
    wide: true,
    picture: (
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-inverse px-4 py-2 text-label text-on-inverse">“date range”</span>
        {["DateRangePicker", "DatePicker", "Slider"].map((name) => (
          <span key={name} className={chip}>
            {name}
          </span>
        ))}
      </div>
    ),
  },
  {
    name: "get_tokens",
    text: "Colours, type and sizes, each with what it is for.",
    picture: (
      <div className="flex">
        {COLOURS.map((colour) => (
          <span
            key={colour}
            className={`-me-3 size-12 rounded-full border-3 border-tile transition-[margin] duration-(--duration-slow) ease-spring group-hover/tool:-me-1 ${colour}`}
          />
        ))}
      </div>
    ),
  },
  {
    name: "get_design_rules",
    text: "How a good page is put together, down to the corners.",
    tone: "brand",
    picture: (
      <div className="flex h-16 items-start overflow-hidden">
        <span className="h-28 w-40 rounded-[2.75rem] border-2 border-current p-3">
          <span className="block h-full rounded-[2rem] border-2 border-current p-3 opacity-70">
            <span className="block h-full rounded-[1.25rem] border-2 border-current" />
          </span>
        </span>
      </div>
    ),
  },
  {
    name: "get_components",
    text: "The import, every prop with its type, what to avoid and an example.",
    wide: true,
    picture: (
      <dl
        dir="ltr"
        className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-2 font-mono text-code"
      >
        <dt className="text-primary">tone</dt>
        <dd className="flex flex-wrap gap-1.5">
          <Badge tone="success">success</Badge>
          <Badge tone="warning">warning</Badge>
          <Badge tone="danger">danger</Badge>
        </dd>
        <dt className="text-primary">onClick</dt>
        <dd className="truncate text-muted">() =&gt; void</dd>
      </dl>
    ),
  },
  {
    name: "get_examples",
    text: "Working code to start from, like this one.",
    picture: <Switch label="Notify me" defaultChecked />,
  },
  {
    name: "get_setup",
    text: "From an empty folder to a running panel.",
    tone: "accent",
    wide: true,
    picture: (
      <code dir="ltr" className="block truncate font-mono text-body-lg">
        {createCommand("npm")}
      </code>
    ),
  },
];

/** The six things an assistant can ask for, each shown as what comes back. */
export function ToolTiles() {
  return (
    <BentoSection
      id="tools"
      title="What it can look up"
      description="Six questions. The answers come from the same source as this site, so the two always agree."
    >
      <div className="grid grid-cols-1 gap-(--gap-bento) @min-[34rem]:grid-cols-2 @min-[46rem]:grid-cols-3">
        {TOOLS.map(({ name, text, tone, wide, picture }) => (
          <Tile
            key={name}
            tone={tone}
            className={`group/tool min-h-52 justify-between gap-8 ${wide ? "@min-[34rem]:col-span-2" : ""}`}
          >
            {picture}
            <div className="flex flex-col gap-1">
              <h3 dir="ltr" className="self-start font-mono text-code opacity-70">
                {name}
              </h3>
              <p className="text-h4">{text}</p>
            </div>
          </Tile>
        ))}
      </div>
    </BentoSection>
  );
}
