import {
  AuthCard,
  Badge,
  BottomNav,
  Breadcrumb,
  Button,
  Divider,
  FormField,
  Grid,
  GridItem,
  Input,
  PageHeader,
  PasswordInput,
  SectionHeader,
  SegmentedControl,
  Tile,
  TopNav,
} from "diakokit";
import { Bell, Home, Search, User } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { Frame } from "../../home/demos/frame.tsx";

/** Links in a demo lead nowhere; this reads which one was pressed instead. */
const pressed = (event: MouseEvent<HTMLElement>) => {
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (link) event.preventDefault();
  return link?.getAttribute("href")?.slice(1);
};

export function Header() {
  const [saved, setSaved] = useState(false);
  return (
    <div
      className="flex flex-1 flex-col justify-center"
      onClickCapture={(event) => {
        pressed(event);
      }}
    >
      <PageHeader
        plain
        breadcrumb={<Breadcrumb items={[{ label: "Orders", href: "#orders" }, { label: "#1042" }]} />}
        title="Order #1042"
        description="Iris Chen, placed on Monday"
        actions={
          <Button variant={saved ? "soft" : "primary"} onClick={() => setSaved(!saved)}>
            {saved ? "Shipped" : "Mark as shipped"}
          </Button>
        }
      />
    </div>
  );
}

const PAGES = ["Product", "Pricing", "Docs"];

export function Nav() {
  const [page, setPage] = useState("Product");
  return (
    <div
      className="flex flex-1 flex-col justify-center"
      onClickCapture={(event) => {
        const next = pressed(event);
        if (next) setPage(next);
      }}
    >
      <TopNav
        className="bg-sunken"
        brand={<span className="text-label">Northwind</span>}
        items={PAGES.map((label) => ({ href: `#${label}`, label, active: label === page }))}
        end={<Button size="sm">Sign up</Button>}
      />
    </div>
  );
}

const SPANS = { two: [6, 6, 6, 6], sidebar: [8, 4, 4, 8], three: [4, 4, 4, 12] } as const;
const SPAN_OPTIONS = [
  { value: "two", label: "Halves" },
  { value: "sidebar", label: "Mixed" },
  { value: "three", label: "Thirds" },
] as const;

export function Columns() {
  const [name, setName] = useState<keyof typeof SPANS>("two");
  return (
    <div className="flex flex-1 flex-col gap-4">
      <Grid className="flex-1 auto-rows-fr">
        {SPANS[name].map((span, index) => (
          <GridItem key={index} span={span} className="flex">
            <Tile tone={index === 0 ? "ink" : "quiet"} className="flex-1 animate-rise-in" key={name} />
          </GridItem>
        ))}
      </Grid>
      <SegmentedControl
        aria-label="Columns"
        size="sm"
        fullWidth
        options={SPAN_OPTIONS}
        value={name}
        onChange={setName}
      />
    </div>
  );
}

export function Or() {
  const [way, setWay] = useState("Google");
  return (
    <div className="flex flex-1 flex-col justify-center gap-3">
      <Button block variant={way === "Google" ? "primary" : "soft"} onClick={() => setWay("Google")}>
        Continue with Google
      </Button>
      <Divider label="or" />
      <Button block variant={way === "email" ? "primary" : "soft"} onClick={() => setWay("email")}>
        Continue with email
      </Button>
    </div>
  );
}

export function Section() {
  const [count, setCount] = useState(3);
  return (
    <Frame title="People" end={<Badge>{count} seats</Badge>}>
      <SectionHeader
        title="Members"
        count={count}
        description="Who can open this panel"
        actions={
          <Button size="sm" onClick={() => setCount(count + 1)}>
            Invite
          </Button>
        }
      />
    </Frame>
  );
}

export function SignIn() {
  return (
    <div className="flex min-h-0 flex-1 items-center justify-center rounded-card bg-canvas p-4">
      <AuthCard title="Welcome back" description="Sign in to your panel." className="w-full max-w-90">
        <FormField label="Email">
          <Input placeholder="name@company.com" autoComplete="off" />
        </FormField>
        <FormField label="Password">
          <PasswordInput autoComplete="off" />
        </FormField>
        <Button block>Sign in</Button>
      </AuthCard>
    </div>
  );
}

const TABS = [
  { id: "home", label: "Home", icon: <Home /> },
  { id: "search", label: "Search", icon: <Search /> },
  { id: "alerts", label: "Alerts", icon: <Bell />, dot: true },
  { id: "me", label: "Profile", icon: <User /> },
];

export function Tabbar() {
  const [page, setPage] = useState("home");
  return (
    <div
      className="flex min-h-40 flex-1 flex-col justify-end overflow-hidden rounded-card bg-canvas"
      onClickCapture={(event) => {
        const next = pressed(event);
        if (next) setPage(next);
      }}
    >
      <p key={page} className="wall-content m-auto text-h2">
        {TABS.find(({ id }) => id === page)?.label}
      </p>
      <BottomNav
        items={TABS.map(({ id, dot, ...tab }) => ({
          ...tab,
          href: `#${id}`,
          active: id === page,
          dot: dot && id !== page,
        }))}
      />
    </div>
  );
}
