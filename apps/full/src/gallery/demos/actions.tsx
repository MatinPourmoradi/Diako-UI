import {
  Anchor,
  Badge,
  Breadcrumb,
  Button,
  CommandPalette,
  CommandPaletteTrigger,
  CopyButton,
  FilterBar,
  IconButton,
  Link,
  Pagination,
  SegmentedControl,
  SideTabs,
  Stepper,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
} from "diakokit";
import {
  Bell,
  Bold,
  Calendar,
  Check,
  CreditCard,
  Heart,
  House,
  Italic,
  LayoutGrid,
  List,
  Rocket,
  Shield,
  Star,
  Underline,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Frame } from "../../home/demos/frame.tsx";

export function Deploy() {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  useEffect(() => {
    if (state !== "busy") return;
    const timer = setTimeout(() => setState("done"), 1200);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <div className="flex flex-1 flex-wrap items-center justify-center gap-3">
      <Button
        size="lg"
        variant="brand"
        loading={state === "busy"}
        leadingIcon={state === "done" ? <Check /> : <Rocket />}
        onClick={() => setState("busy")}
      >
        {state === "done" ? "Deployed" : "Deploy"}
      </Button>
      <Button size="lg" variant="soft" onClick={() => setState("idle")}>
        Cancel
      </Button>
    </div>
  );
}

const ICONS = [
  { id: "like", icon: <Heart />, label: "Like" },
  { id: "star", icon: <Star />, label: "Star" },
  { id: "bell", icon: <Bell />, label: "Follow" },
];

export function Icons() {
  const [on, setOn] = useState<string[]>([]);
  return (
    <div className="flex flex-1 items-center justify-center gap-3">
      {ICONS.map(({ id, icon, label }) => (
        <IconButton
          key={id}
          size="lg"
          tooltip={false}
          icon={icon}
          aria-label={label}
          aria-pressed={on.includes(id)}
          variant={on.includes(id) ? "brand" : "soft"}
          onClick={() =>
            setOn((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]))
          }
        />
      ))}
    </div>
  );
}

const VIEWS = [
  { value: "grid", label: "Grid", icon: <LayoutGrid /> },
  { value: "list", label: "List", icon: <List /> },
  { value: "calendar", label: "Dates", icon: <Calendar /> },
] as const;

export function Views() {
  const [view, setView] = useState<(typeof VIEWS)[number]["value"]>("grid");
  return (
    <div className="flex flex-1 items-center">
      <SegmentedControl aria-label="View" fullWidth options={VIEWS} value={view} onChange={setView} />
    </div>
  );
}

export function Format() {
  const [marks, setMarks] = useState<string[]>(["bold"]);
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4">
      <p
        className="text-h2"
        style={{
          fontWeight: marks.includes("bold") ? 700 : 400,
          fontStyle: marks.includes("italic") ? "italic" : undefined,
          textDecoration: marks.includes("underline") ? "underline" : undefined,
        }}
      >
        Make it yours
      </p>
      <ToggleButtonGroup multiple aria-label="Text style" value={marks} onValueChange={setMarks}>
        <ToggleButton value="bold" aria-label="Bold">
          <Bold />
        </ToggleButton>
        <ToggleButton value="italic" aria-label="Italic">
          <Italic />
        </ToggleButton>
        <ToggleButton value="underline" aria-label="Underline">
          <Underline />
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
  );
}

export function Copy() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <CopyButton showValue value="npm i diakokit" label="Copy command" />
    </div>
  );
}

export function Sections() {
  return (
    <Tabs defaultValue="overview" fullWidth className="flex-1">
      <TabList aria-label="Order">
        <Tab value="overview">Overview</Tab>
        <Tab value="items" badge={<Badge size="sm">4</Badge>}>
          Items
        </Tab>
        <Tab value="history">History</Tab>
      </TabList>
      <TabPanel value="overview">
        <p className="text-body text-secondary">Paid, packed and waiting for the courier.</p>
      </TabPanel>
      <TabPanel value="items">
        <p className="text-body text-secondary">Two lamps, a desk and a very good chair.</p>
      </TabPanel>
      <TabPanel value="history">
        <p className="text-body text-secondary">Iris placed the order on Monday at 09:14.</p>
      </TabPanel>
    </Tabs>
  );
}

const TRAIL = ["Home", "Stores", "Berlin", "Orders"];

export function Trail() {
  const [depth, setDepth] = useState(TRAIL.length);
  return (
    <div
      className="flex flex-1 flex-col items-start justify-center gap-4"
      onClickCapture={(event) => {
        const link = event.target instanceof Element ? event.target.closest("a") : null;
        if (!link) return;
        event.preventDefault();
        setDepth(Number(link.getAttribute("href")?.slice(1)) + 1);
      }}
    >
      <Breadcrumb items={TRAIL.slice(0, depth).map((label, index) => ({ label, href: `#${index}` }))} />
      <Button size="sm" variant="soft" disabled={depth === TRAIL.length} onClick={() => setDepth(depth + 1)}>
        {depth === TRAIL.length ? "You are here" : `Open ${TRAIL[depth]}`}
      </Button>
    </div>
  );
}

export function Pages() {
  const [page, setPage] = useState(2);
  return (
    <div className="flex flex-1 items-center justify-center">
      <Pagination page={page} pageCount={12} onPageChange={setPage} />
    </div>
  );
}

const SIDE = [
  { value: "profile", label: "Profile", icon: <UserRound /> },
  { value: "security", label: "Security", icon: <Shield /> },
  { value: "alerts", label: "Alerts", icon: <Bell /> },
  { value: "billing", label: "Billing", icon: <CreditCard /> },
];

export function Side() {
  const [value, setValue] = useState("profile");
  return (
    <div className="flex flex-1 flex-col justify-center">
      <SideTabs aria-label="Settings" items={SIDE} value={value} onValueChange={setValue} />
    </div>
  );
}

const FILTERS = [
  { id: "status", field: "Status", value: "Paid" },
  { id: "city", field: "City", value: "Berlin" },
  { id: "total", field: "Total", value: "over $100" },
];

export function Filters() {
  const [filters, setFilters] = useState(FILTERS);
  return (
    <Frame title="Orders" end={<Badge tone="brand">{8 + (3 - filters.length) * 34} found</Badge>}>
      <FilterBar
        filters={filters}
        onRemove={(id) => setFilters((list) => list.filter((item) => item.id !== id))}
        onClear={() => setFilters([])}
        onAdd={() => setFilters(FILTERS)}
      />
    </Frame>
  );
}

const STEPS = [
  { id: "cart", title: "Cart" },
  { id: "address", title: "Address" },
  { id: "payment", title: "Payment" },
  { id: "done", title: "Done" },
];

export function Checkout() {
  const [index, setIndex] = useState(0);
  return (
    <Frame
      title="Checkout"
      end={
        <Button size="sm" onClick={() => setIndex((index + 1) % STEPS.length)}>
          Next
        </Button>
      }
    >
      <Stepper aria-label="Checkout" steps={STEPS} current={STEPS[index]?.id} />
    </Frame>
  );
}

const nothing = () => undefined;
const COMMANDS = [
  {
    label: "Go to",
    items: [
      { id: "home", label: "Home", icon: <House />, onSelect: nothing },
      { id: "billing", label: "Billing", icon: <CreditCard />, onSelect: nothing },
      { id: "security", label: "Security", icon: <Shield />, onSelect: nothing },
      { id: "profile", label: "Profile", icon: <UserRound />, onSelect: nothing },
    ],
  },
];

export function Command() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <CommandPaletteTrigger onClick={() => setOpen(true)} />
      <CommandPalette open={open} onOpenChange={setOpen} hotkey={false} groups={COMMANDS} hints={null} />
    </div>
  );
}

export function Links() {
  const [read, setRead] = useState(false);
  return (
    <p
      className="flex flex-1 flex-col justify-center text-body-lg text-secondary"
      onClickCapture={(event) => {
        event.preventDefault();
        setRead(!read);
      }}
    >
      <span>
        {read ? "Good choice. " : "By signing up you agree to "}
        <Link href="#terms">{read ? "Read it again" : "our terms"}</Link>.
      </span>
    </p>
  );
}

const CHAPTERS = [
  { id: "wall-profile", label: "Profile" },
  { id: "wall-security", label: "Security" },
  { id: "wall-sessions", label: "Sessions", level: 2 },
  { id: "wall-billing", label: "Billing" },
] as const;

export function Contents() {
  const [page, setPage] = useState<HTMLDivElement | null>(null);
  return (
    <div
      className="flex max-h-96 min-h-0 flex-1 gap-6"
      onClickCapture={(event) => {
        // Following the link would scroll the whole site; here only the small page moves.
        const link = event.target instanceof Element ? event.target.closest("a") : null;
        if (!link || !page) return;
        event.preventDefault();
        event.stopPropagation();
        const target = page.querySelector<HTMLElement>(`[id="${link.hash.slice(1)}"]`);
        page.scrollTo({ top: (target?.offsetTop ?? 0) - 16, behavior: "smooth" });
      }}
    >
      <Anchor title="Settings" items={[...CHAPTERS]} container={page} offset={24} className="w-36 shrink-0" />
      <div ref={setPage} className="relative min-w-0 flex-1 overflow-y-auto rounded-card bg-sunken p-4">
        {CHAPTERS.map(({ id, label }) => (
          <section key={id} id={id} tabIndex={-1} className="min-h-56">
            <h3 className="text-h4">{label}</h3>
            <p className="text-body text-secondary">Everything about {label.toLowerCase()} lives here.</p>
          </section>
        ))}
      </div>
    </div>
  );
}
