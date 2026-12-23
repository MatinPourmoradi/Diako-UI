import {
  Avatar,
  Badge,
  Button,
  Chip,
  Code,
  Input,
  Kbd,
  Progress,
  SegmentedControl,
  Skeleton,
  Switch,
  Tab,
  TabList,
  Tabs,
  Tile,
} from "diakokit";
import { ArrowUpRight, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { BentoSection } from "../components/bento-section.tsx";
import {
  BORDERS,
  BUTTONS,
  CHART_PARTS,
  INVERSE,
  PARTS,
  RAMPS,
  SCALE,
  SERIES,
  SURFACES,
  TEXT,
  TEXT_INVERSE,
  TONES,
  UNSORTED,
  type Colour,
} from "./colours.ts";
import { NamingContext, type Naming } from "./naming.ts";
import { ColourBlock, ColourRow, ColourRows, Copied, CopyColour } from "./swatch.tsx";

const NAMINGS = [
  { value: "class", label: "Tailwind class" },
  { value: "variable", label: "CSS variable" },
] as const;

const tileClass = "flex min-w-0 flex-col gap-4 nests nests-tile rounded-tile bg-tile p-(--pad-tile)";
const code = "font-mono text-code";

function Group({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${tileClass} ${className}`}>
      <h3 className="text-label text-primary">{title}</h3>
      {children}
    </div>
  );
}

const blocks = "grid grid-cols-2 gap-x-3 gap-y-4 @min-[34rem]:grid-cols-3";

function TextTile() {
  return (
    <Group title="Text" className="@min-[48rem]:col-span-2">
      <ul className="-mx-2 flex flex-1 flex-col justify-between gap-1">
        {TEXT.map((colour) => (
          <li key={colour.name}>
            <CopyColour
              colour={colour}
              className="flex w-full items-baseline justify-between gap-3 rounded-control px-2 py-1.5 hover:bg-hover"
            >
              {(name, copied) => (
                <>
                  <span className="text-h3" style={{ color: `var(--${colour.name})` }}>
                    Aa
                  </span>
                  <span dir="ltr" className={`${code} truncate text-secondary`}>
                    {copied ? "Copied" : name}
                  </span>
                </>
              )}
            </CopyColour>
          </li>
        ))}
        <li>
          <CopyColour
            colour={TEXT_INVERSE}
            className="flex w-full items-baseline justify-between gap-3 rounded-control bg-inverse px-3 py-1.5 text-on-inverse"
          >
            {(name, copied) => (
              <>
                <span className="text-h3">Aa</span>
                <span dir="ltr" className={`${code} truncate`}>
                  {copied ? "Copied" : name}
                </span>
              </>
            )}
          </CopyColour>
        </li>
      </ul>
    </Group>
  );
}

function BordersTile() {
  return (
    <Group title="Borders and focus" className="@min-[48rem]:col-span-6">
      <ul className="grid grid-cols-2 gap-3 @min-[34rem]:grid-cols-5">
        {BORDERS.map((colour) => (
          <li key={colour.name}>
            <CopyColour colour={colour} className="flex w-full flex-col gap-2 rounded-card text-start">
              {(name, copied) => (
                <>
                  <span
                    className="grid h-16 w-full place-items-center rounded-card border-2"
                    style={{ borderColor: `var(--${colour.name})` }}
                  >
                    {copied && <Copied />}
                  </span>
                  <span dir="ltr" className={`${code} w-full truncate px-1 text-secondary`}>
                    {name}
                  </span>
                </>
              )}
            </CopyColour>
          </li>
        ))}
      </ul>
    </Group>
  );
}

/** The tone itself as the tile, with its relatives in the lower half. */
function ToneTile({ title, fill, rest }: { title: string; fill: Colour; rest: Colour[] }) {
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-tile bg-tile">
      <CopyColour
        colour={fill}
        className="flex h-36 flex-col justify-between rounded-tile p-(--pad-tile) text-start"
        style={{ background: `var(--${fill.name})`, color: `var(--on-${fill.name})` }}
      >
        {(name, copied) => (
          <>
            <span role="heading" aria-level={3} className="text-h2">
              {title}
            </span>
            <span dir="ltr" className={`${code} truncate`}>
              {copied ? "Copied" : name}
            </span>
          </>
        )}
      </CopyColour>
      <div className="px-(--pad-tile) py-4">
        <ColourRows colours={rest} />
      </div>
    </div>
  );
}

const HEIGHTS = ["58%", "86%", "44%", "100%", "70%"];

function SeriesTile() {
  return (
    <Group title="Series" className="@min-[48rem]:col-span-3">
      <ul className="grid min-h-52 flex-1 grid-cols-5 items-end gap-3">
        {SERIES.map((colour, index) => (
          <li key={colour.name} className="flex h-full flex-col justify-end gap-2">
            <CopyColour
              colour={colour}
              className="grid w-full place-items-center rounded-card transition-transform duration-(--duration-base) ease-spring hover:-translate-y-1"
              style={{ background: `var(--${colour.name})`, height: HEIGHTS[index] }}
            >
              {(_, copied) => copied && <Copied />}
            </CopyColour>
            <span className={`${code} text-center text-secondary`}>{index + 1}</span>
          </li>
        ))}
      </ul>
    </Group>
  );
}

/** Steps that belong together, as one unbroken band. */
function Band({ steps, height }: { steps: { colour: Colour; label: string }[]; height: string }) {
  return (
    <ul className="flex">
      {steps.map(({ colour, label }) => (
        <li key={colour.name} className="group/step min-w-0 flex-1">
          <CopyColour
            colour={colour}
            className={`grid w-full place-items-center border-y border-subtle transition-transform duration-(--duration-fast) group-first/step:rounded-s-card group-first/step:border-s group-last/step:rounded-e-card group-last/step:border-e hover:relative hover:z-1 hover:scale-y-110 focus-visible:relative focus-visible:z-1 ${height}`}
            style={{ background: `var(--${colour.name})` }}
          >
            {(_, copied) => copied && <Copied />}
          </CopyColour>
          <span className={`${code} mt-2 block text-center text-muted max-sm:text-[9px]`}>{label}</span>
        </li>
      ))}
    </ul>
  );
}

function ButtonsTile() {
  return (
    <div className={tileClass}>
      <h3 className="text-label text-primary">Buttons</h3>
      <div className="grid grid-cols-1 gap-x-4 gap-y-6 @min-[24rem]:grid-cols-2 @min-[40rem]:grid-cols-3">
        {BUTTONS.map(({ variant, label, colours }) => (
          <div key={variant} className="flex min-w-0 flex-col items-start gap-3">
            <Button variant={variant} size="sm">
              {label}
            </Button>
            <div className="w-full">
              <ColourRows colours={colours} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PartTile({ title, sample, colours }: { title: string; sample?: ReactNode; colours: Colour[] }) {
  return (
    <div className={`${tileClass} mb-(--gap-bento) break-inside-avoid`}>
      <h3 className="text-label text-primary">{title}</h3>
      {sample && <div className="nests-none flex min-h-10 flex-wrap items-center gap-3">{sample}</div>}
      <ColourRows colours={colours} />
    </div>
  );
}

function SelectedSample() {
  const [value, setValue] = useState<"day" | "week">("week");
  return (
    <SegmentedControl
      aria-label="Sample range"
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
      ]}
      value={value}
      onChange={setValue}
    />
  );
}

function PartTiles() {
  return (
    <div className="-mb-(--gap-bento) columns-1 gap-(--gap-bento) @min-[36rem]:columns-2 @min-[54rem]:columns-3">
      <PartTile
        title="Fields"
        sample={<Input aria-label="Sample field" placeholder="Search" leadingIcon={<Search />} />}
        colours={PARTS.field}
      />
      <PartTile title="Selected" sample={<SelectedSample />} colours={PARTS.selected} />
      <PartTile
        title="Switch, slider, progress"
        sample={
          <>
            <Switch aria-label="Sample switch" defaultChecked />
            <div className="min-w-24 flex-1">
              <Progress aria-label="Sample progress" value={62} />
            </div>
          </>
        }
        colours={PARTS.control}
      />
      <PartTile
        title="Tabs"
        sample={
          <Tabs defaultValue="all">
            <TabList aria-label="Sample tabs">
              <Tab value="all">All</Tab>
              <Tab value="open">Open</Tab>
            </TabList>
          </Tabs>
        }
        colours={PARTS.tab}
      />
      <PartTile
        title="Sidebar and topbar"
        sample={
          <div className="flex w-full flex-col gap-1 rounded-[calc(min(var(--radius-control),1rem)+0.5rem)] bg-sidebar p-2 text-body-sm">
            <span className="rounded-control bg-sidebar-item-active px-3 py-1.5 text-on-sidebar-item-active">
              Dashboard
            </span>
            <span className="px-3 py-1.5 text-on-sidebar">Orders</span>
          </div>
        }
        colours={PARTS.sidebar}
      />
      <PartTile
        title="Tiles"
        sample={
          <Tile tone="ink" className="w-full gap-1 p-4">
            <span className="text-h3">Ink tile</span>
          </Tile>
        }
        colours={PARTS.tile}
      />
      <PartTile title="Cards" colours={PARTS.card} />
      <PartTile title="Tables" colours={PARTS.table} />
      <PartTile
        title="Menus, tooltips, toasts"
        sample={
          <>
            <span className="rounded-tooltip bg-tooltip px-3 py-1.5 text-label-sm text-on-tooltip">
              Tooltip
            </span>
            <span className="rounded-control bg-toast px-3 py-1.5 text-label-sm text-on-toast">Toast</span>
          </>
        }
        colours={PARTS.overlay}
      />
      <PartTile
        title="Badges and changes"
        sample={
          <>
            <Badge>Draft</Badge>
            <Chip size="sm">Filter</Chip>
            <span className="inline-flex items-center gap-1 rounded-badge bg-delta-up px-2 py-0.5 text-label-sm text-on-delta-up">
              <ArrowUpRight aria-hidden className="size-3.5" />
              12%
            </span>
          </>
        }
        colours={PARTS.badge}
      />
      <PartTile
        title="Avatar, keys, code"
        sample={
          <>
            <Avatar name="Sara Ahmadi" size="sm" />
            <Kbd keys={["Ctrl", "K"]} />
            <Code>npm run dev</Code>
          </>
        }
        colours={PARTS.detail}
      />
      <PartTile
        title="Loading"
        sample={
          <div className="flex w-full flex-col gap-2">
            <Skeleton width="80%" />
            <Skeleton width="55%" />
          </div>
        }
        colours={PARTS.loading}
      />
      {UNSORTED.length > 0 && <PartTile title="New" colours={UNSORTED} />}
    </div>
  );
}

/** Every colour of the kit, sorted by the question "what do I need a colour for?". */
export function ColourTiles() {
  const [naming, setNaming] = useState<Naming>("class");
  return (
    <NamingContext value={naming}>
      <BentoSection
        id="surfaces"
        title="Surfaces and text"
        description="What a page is made of. Click any colour to copy its name."
        end={
          <SegmentedControl
            aria-label="Name to show and copy"
            options={NAMINGS}
            value={naming}
            onChange={setNaming}
          />
        }
      >
        <div className="grid grid-cols-1 gap-(--gap-bento) @min-[48rem]:grid-cols-6">
          <Group title="Surfaces" className="@min-[48rem]:col-span-4">
            <div className={blocks}>
              {SURFACES.map((colour) => (
                <ColourBlock key={colour.name} colour={colour} />
              ))}
            </div>
            <div className="-mx-2 grid grid-cols-1 gap-x-3 @min-[34rem]:grid-cols-2">
              {INVERSE.map((colour) => (
                <ColourRow key={colour.name} colour={colour} />
              ))}
            </div>
          </Group>
          <TextTile />
          <BordersTile />
        </div>
      </BentoSection>

      <BentoSection
        id="tones"
        title="Brand and status"
        description="Six tones that carry meaning. The large field is the tone; below are the shades that go with it."
      >
        <div className="grid grid-cols-1 gap-(--gap-bento) @min-[30rem]:grid-cols-2 @min-[48rem]:grid-cols-3">
          {TONES.map((tone) => (
            <ToneTile key={tone.title} {...tone} />
          ))}
        </div>
      </BentoSection>

      <BentoSection
        id="charts"
        title="Charts"
        description="Five series that stay apart, and one scale for amounts."
      >
        <div className="grid grid-cols-1 gap-(--gap-bento) @min-[48rem]:grid-cols-6">
          <SeriesTile />
          <Group title="Scale and parts" className="@min-[48rem]:col-span-3">
            <Band
              height="h-14"
              steps={SCALE.map((colour, index) => ({ colour, label: String(index + 1) }))}
            />
            <ColourRows colours={CHART_PARTS} />
          </Group>
        </div>
      </BentoSection>

      <BentoSection
        id="parts"
        title="Component colours"
        description="Change one of these to restyle a single part everywhere, and leave the rest alone."
      >
        <ButtonsTile />
        <PartTiles />
      </BentoSection>

      <BentoSection
        id="palette"
        title="Palette"
        description="The raw shades everything above is picked from. Components never use them directly."
      >
        <div className="flex flex-col gap-6 nests nests-tile rounded-tile bg-tile p-(--pad-tile)">
          {RAMPS.map(({ hue, steps }) => (
            <div key={hue} className="flex flex-col gap-2">
              <h3 className="text-label text-primary capitalize">{hue}</h3>
              <Band
                height="h-16 max-sm:h-12"
                steps={steps.map((step) => ({ colour: step, label: String(step.step) }))}
              />
            </div>
          ))}
        </div>
      </BentoSection>
    </NamingContext>
  );
}
