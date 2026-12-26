import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  Chip,
  CodeBlock,
  Comment,
  DescriptionList,
  EmptyState,
  Gauge,
  Kbd,
  List,
  ListItem,
  PricingCard,
  ProfileHeader,
  Progress,
  ProgressRing,
  RankList,
  Skeleton,
  Slider,
  Sparkline,
  StatCard,
  StatusDot,
  Switch,
  UserCell,
} from "diakokit";
import { FileText, Heart, Inbox, Mail, MapPin, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Frame } from "../../home/demos/frame.tsx";

export function Lamp() {
  const [liked, setLiked] = useState(false);
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Card
        title="Desk lamp"
        description="Warm light, three levels"
        footer={
          <Button
            size="sm"
            variant={liked ? "brand" : "soft"}
            leadingIcon={<Heart />}
            onClick={() => setLiked(!liked)}
          >
            {liked ? "Saved" : "Save"}
          </Button>
        }
      >
        <p className="text-stat">$48</p>
      </Card>
    </div>
  );
}

const WEEKS = [
  { value: 18_240, delta: "+12%", direction: "up" },
  { value: 16_905, delta: "−7%", direction: "down" },
  { value: 21_380, delta: "+26%", direction: "up" },
] as const;

export function Sales() {
  const [week, setWeek] = useState(0);
  const now = WEEKS[week % WEEKS.length] ?? WEEKS[0];
  return (
    <div className="flex flex-1 items-center justify-between gap-4">
      <StatCard
        className="border-0 bg-transparent p-0 shadow-none"
        label="Sales this week"
        value={now.value}
        format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
        delta={{ value: now.delta, direction: now.direction, "aria-label": `${now.direction} ${now.delta}` }}
      />
      <Button size="sm" variant="soft" onClick={() => setWeek(week + 1)}>
        Next week
      </Button>
    </div>
  );
}

const STAGES = [
  { label: "Draft", tone: "neutral" },
  { label: "In review", tone: "warning" },
  { label: "Approved", tone: "success" },
  { label: "Live", tone: "brand" },
] as const;

export function Stage() {
  const [index, setIndex] = useState(0);
  const stage = STAGES[index % STAGES.length] ?? STAGES[0];
  return (
    <button
      type="button"
      className="flex flex-1 items-center justify-between gap-4 text-start outline-none focus-visible:shadow-focus"
      onClick={() => setIndex(index + 1)}
    >
      <span className="text-label-lg">Landing page</span>
      <Badge key={index} className="animate-badge-pop" tone={stage.tone}>
        {stage.label}
      </Badge>
    </button>
  );
}

const TOPICS = ["Design", "Code", "Music", "Travel", "Food", "Film"];

export function Topics() {
  const [on, setOn] = useState(["Code"]);
  return (
    <div className="flex flex-1 flex-wrap content-center items-center justify-center gap-2">
      {TOPICS.map((topic) => (
        <Chip
          key={topic}
          selected={on.includes(topic)}
          onClick={() =>
            setOn((list) => (list.includes(topic) ? list.filter((item) => item !== topic) : [...list, topic]))
          }
        >
          {topic}
        </Chip>
      ))}
    </div>
  );
}

const TEAM = ["Iris Chen", "Daniel Kim", "Leila Rahimi", "Sam Ortiz", "Noor Haddad", "Mia Rossi"];
const FACES = ["brand", "success", "warning", "info", "danger", "inverse"] as const;

export function Team() {
  const [count, setCount] = useState(3);
  return (
    <div className="flex flex-1 items-center justify-between gap-4">
      <AvatarGroup size="lg">
        {TEAM.slice(0, count).map((name, index) => (
          <Avatar key={name} name={name} tone={FACES[index]} className="animate-rise-in" />
        ))}
      </AvatarGroup>
      <Button
        size="sm"
        variant="soft"
        leadingIcon={<Plus />}
        disabled={count === TEAM.length}
        onClick={() => setCount(count + 1)}
      >
        Add
      </Button>
    </div>
  );
}

export function Backup() {
  const [value, setValue] = useState(36);
  return (
    <div className="flex flex-1 items-center gap-5">
      <Progress className="flex-1" size="lg" label="Backup" showValue value={value} />
      <Button
        size="sm"
        variant="soft"
        onClick={() => setValue(value >= 100 ? 12 : Math.min(100, value + 32))}
      >
        More
      </Button>
    </div>
  );
}

export function Nothing() {
  const [items, setItems] = useState(0);
  return (
    <div className="flex flex-1 flex-col justify-center">
      {items === 0 ? (
        <EmptyState
          icon={<Inbox />}
          title="No orders yet"
          description="The first one shows up right here."
          actions={<Button onClick={() => setItems(1)}>Add an order</Button>}
        />
      ) : (
        <List interactive aria-label="Orders" className="animate-rise-in">
          <ListItem
            leading={<Avatar name="Iris Chen" />}
            title="Order #1042"
            description="Iris Chen, just now"
            end="$240"
            onClick={() => setItems(0)}
          />
        </List>
      )}
    </div>
  );
}

export function Loading() {
  const [ready, setReady] = useState(false);
  return (
    <button
      type="button"
      aria-label="Load the person"
      className="flex flex-1 items-center gap-4 text-start outline-none focus-visible:shadow-focus"
      onClick={() => setReady(!ready)}
    >
      {ready ? (
        <span className="flex animate-fade-in">
          <UserCell name="Leila Rahimi" meta="Joined last spring" />
        </span>
      ) : (
        <>
          <Skeleton shape="circle" width={40} height={40} />
          <span className="grid flex-1 gap-2">
            <Skeleton shape="line" width="55%" />
            <Skeleton shape="line" width="80%" />
          </span>
        </>
      )}
    </button>
  );
}

export function People() {
  const [selected, setSelected] = useState("Iris Chen");
  return (
    <Frame title="Assign to">
      <List interactive aria-label="People" className="-mx-3">
        {TEAM.slice(0, 4).map((name, index) => (
          <ListItem
            key={name}
            leading={<Avatar name={name} tone={FACES[index]} />}
            title={name}
            description={["Design", "Support", "Finance", "Sales"][index]}
            selected={selected === name}
            onClick={() => setSelected(name)}
          />
        ))}
      </List>
    </Frame>
  );
}

const FACTS = [
  { label: "Order", value: "#1042" },
  { label: "Placed", value: "Monday, 09:14" },
  { label: "Ships to", value: "Toronto" },
];

export function Facts() {
  const [paid, setPaid] = useState(false);
  return (
    <Frame
      title="Details"
      end={
        <Button size="sm" variant="soft" onClick={() => setPaid(!paid)}>
          {paid ? "Refund" : "Take payment"}
        </Button>
      }
    >
      <DescriptionList
        items={[
          ...FACTS,
          {
            label: "Status",
            value: <Badge tone={paid ? "success" : "warning"}>{paid ? "Paid" : "Pending"}</Badge>,
          },
        ]}
      />
    </Frame>
  );
}

const KEYS = [
  ["Mod", "K"],
  ["Shift", "?"],
  ["Mod", "Enter"],
];

export function Shortcuts() {
  const [turn, setTurn] = useState(0);
  const now = turn % KEYS.length;
  return (
    <button
      type="button"
      className="flex flex-1 items-center justify-between gap-3 text-start outline-none focus-visible:shadow-focus"
      onClick={() => setTurn(turn + 1)}
    >
      <span className="text-label-lg">{["Search", "Shortcuts", "Send"][now]}</span>
      <span key={now} className="animate-badge-pop [zoom:1.6]">
        <Kbd keys={KEYS[now] ?? []} />
      </span>
    </button>
  );
}

const CODE = `import { Button } from "diakokit/button";

export function Save() {
  return <Button magnetic>Save</Button>;
}`;

export function Snippet() {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <CodeBlock language="tsx" title="save.tsx" code={CODE} />
    </div>
  );
}

export function Person() {
  const [turn, setTurn] = useState(0);
  const name = TEAM[turn % TEAM.length] ?? "Iris Chen";
  return (
    <button
      type="button"
      className="flex flex-1 items-center text-start outline-none focus-visible:shadow-focus"
      onClick={() => setTurn(turn + 1)}
    >
      <span key={turn} className="flex animate-rise-in [zoom:1.25]">
        <UserCell name={name} meta="Online now" status="online" />
      </span>
    </button>
  );
}

export function Thread() {
  const [answered, setAnswered] = useState(false);
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Comment
        author={{ name: "Iris Chen" }}
        time="2 min ago"
        actions={
          <Button size="sm" variant="ghost" onClick={() => setAnswered(!answered)}>
            Reply
          </Button>
        }
        replies={
          answered ? (
            <Comment author={{ name: "Sam Ortiz" }} time="Just now" className="animate-rise-in">
              On it, thank you.
            </Comment>
          ) : undefined
        }
      >
        Can we ship the lamp in white too?
      </Comment>
    </div>
  );
}

const FEATURES = ["Unlimited projects", "Priority support", "Usage reports"];

export function Price() {
  const [yearly, setYearly] = useState(false);
  return (
    <div className="flex flex-1 flex-col justify-center gap-5">
      <Switch layout="row" label="Pay yearly" checked={yearly} onCheckedChange={setYearly} />
      <PricingCard
        name="Team"
        price={yearly ? "$19" : "$24"}
        period="a month"
        features={FEATURES}
        featured={yearly}
        badge={yearly ? "Save 20%" : undefined}
        cta={{ label: "Choose Team" }}
      />
    </div>
  );
}

const HEALTH = [
  { label: "All systems normal", tone: "success" },
  { label: "Slow in Europe", tone: "warning" },
  { label: "Payments are down", tone: "danger" },
] as const;

export function Health() {
  const [index, setIndex] = useState(0);
  const now = HEALTH[index % HEALTH.length] ?? HEALTH[0];
  return (
    <button
      type="button"
      className="flex flex-1 items-center justify-center outline-none [zoom:1.3] focus-visible:shadow-focus"
      onClick={() => setIndex(index + 1)}
    >
      <StatusDot key={index} pulse tone={now.tone}>
        {now.label}
      </StatusDot>
    </button>
  );
}

export function Rings() {
  const [value, setValue] = useState(24);
  useEffect(() => {
    const timer = setTimeout(() => setValue(68), 350);
    return () => clearTimeout(timer);
  }, []);
  return (
    <button
      type="button"
      aria-label="Fill the ring"
      className="grid flex-1 place-items-center outline-none focus-visible:shadow-focus"
      onClick={() => setValue(value >= 100 ? 24 : 100)}
    >
      <ProgressRing size="lg" value={value} label={`${value}%`} aria-label="Storage used" />
    </button>
  );
}

const RANKS = [
  { label: "Desk lamp", value: "1,240", share: 100 },
  { label: "Oak shelf", value: "980", share: 79 },
  { label: "Wool rug", value: "610", share: 49 },
  { label: "Side table", value: "420", share: 34 },
];

export function Best() {
  const [turned, setTurned] = useState(false);
  return (
    <Frame
      title="Best sellers"
      end={
        <Button size="sm" variant="soft" onClick={() => setTurned(!turned)}>
          {turned ? "This week" : "Last week"}
        </Button>
      }
    >
      <RankList
        aria-label="Best sellers"
        items={
          turned ? RANKS.map((item, index) => ({ ...item, share: [58, 100, 82, 21][index] ?? 0 })) : RANKS
        }
      />
    </Frame>
  );
}

export function Profile() {
  const [following, setFollowing] = useState(false);
  return (
    <div className="flex flex-1 flex-col justify-center">
      <ProfileHeader
        className="bg-transparent p-0"
        name="Leila Rahimi"
        avatarTone="brand"
        status={<StatusDot tone="success">Online</StatusDot>}
        meta={[
          { icon: <MapPin />, label: "Berlin" },
          { icon: <Mail />, label: "leila@example.com", ltr: true },
        ]}
        actions={
          <Button variant={following ? "soft" : "primary"} onClick={() => setFollowing(!following)}>
            {following ? "Following" : "Follow"}
          </Button>
        }
      />
    </div>
  );
}

const TRENDS = [
  [4, 6, 5, 8, 7, 9, 12, 11, 14, 16],
  [15, 13, 14, 11, 12, 9, 8, 9, 6, 5],
  [6, 9, 7, 11, 8, 12, 9, 13, 11, 15],
];

export function Trend() {
  const [turn, setTurn] = useState(0);
  const down = turn % TRENDS.length === 1;
  return (
    <button
      type="button"
      className="flex flex-1 items-center justify-between gap-5 text-start outline-none focus-visible:shadow-focus"
      onClick={() => setTurn(turn + 1)}
    >
      <span className="flex items-center gap-2 text-label-lg">
        <FileText aria-hidden className="size-(--icon-md) stroke-[1.5]" />
        Visits
      </span>
      <Sparkline
        key={turn}
        size="lg"
        className="animate-fade-in"
        aria-label={down ? "Going down" : "Going up"}
        data={TRENDS[turn % TRENDS.length] ?? []}
        tone={down ? "negative" : "positive"}
      />
    </button>
  );
}

export function Load() {
  const [value, setValue] = useState<number | [number, number]>(55);
  const load = typeof value === "number" ? value : value[0];
  return (
    <div className="mx-auto flex w-full max-w-64 flex-col items-center gap-6">
      <Gauge
        value={load}
        label="Server load"
        thresholds={{ warning: 70, danger: 90 }}
        formatValue={(now) => `${now}%`}
      />
      <Slider aria-label="Server load" value={value} onValueChange={setValue} className="w-full" />
    </div>
  );
}
