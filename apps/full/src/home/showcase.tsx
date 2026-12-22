import {
  Avatar,
  AvatarGroup,
  Button,
  Calendar,
  KanbanBoard,
  KanbanCard,
  LineChart,
  NotificationPanel,
  Rating,
  RingStack,
  SegmentedControl,
  Slider,
  Switch,
  useReveal,
  useToast,
  WaveBars,
  type DateRange,
  type KanbanColumn,
  type NotificationPanelItem,
} from "diakokit";
import { AlertTriangle, AtSign, Package } from "lucide-react";
import { useRef, useState } from "react";
import { ShowcaseTile } from "./showcase-tile.tsx";

const REVENUE = {
  week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    now: [4200, 5100, 4700, 6300, 7200, 8100, 7600],
    before: [3900, 4200, 4500, 5200, 5600, 6400, 6100],
  },
  year: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    now: [31000, 34500, 33800, 41200, 46800, 45100, 52300, 58900, 57200, 64800, 71500, 79200],
    before: [28400, 29100, 31500, 33000, 36800, 38200, 41900, 43500, 46100, 48700, 52600, 57300],
  },
};
type Period = keyof typeof REVENUE;
const PERIODS: { value: Period; label: string }[] = [
  { value: "week", label: "Week" },
  { value: "year", label: "Year" },
];
const dollars = (value: number) => `$${value.toLocaleString("en-US")}`;

function Revenue() {
  const [period, setPeriod] = useState<Period>("year");
  const { labels, now, before } = REVENUE[period];
  return (
    <ShowcaseTile
      title="Revenue"
      component={{ name: "LineChart", slug: "line-chart" }}
      className="md:col-span-2 xl:col-span-7"
      end={<SegmentedControl aria-label="Period" options={PERIODS} value={period} onChange={setPeriod} />}
    >
      <LineChart
        smooth
        height={260}
        aria-label="Revenue compared with the period before"
        labels={labels}
        formatValue={dollars}
        series={[
          { id: "now", label: "This period", data: now },
          { id: "before", label: "Period before", data: before, dashed: true },
        ]}
      />
    </ShowcaseTile>
  );
}

const SIGN_INS = [
  0.32, 0.45, 0.4, 0.62, 0.55, 0.7, 0.48, 0.36, 0.58, 0.8, 0.92, 0.74, 0.66, 0.5, 0.42, 0.6, 0.78, 0.85, 0.7,
];

function Traffic() {
  return (
    <ShowcaseTile
      tone="ink"
      title="Sign-ins this month"
      component={{ name: "WaveBars", slug: "wave-bars" }}
      className="min-h-64 xl:col-span-5"
    >
      <WaveBars
        data={SIGN_INS}
        highlight={{ from: 9, to: 11 }}
        formatValue={(value, index) => `Day ${index + 1}: ${Math.round(value * 400)} sign-ins`}
        aria-label="Daily sign-ins, highest on day 11"
      />
    </ShowcaseTile>
  );
}

interface Task {
  id: string;
  title: string;
  tag: { label: string; tone: "brand" | "warning" | "neutral" };
  due: string;
  owner: string;
}

const BOARD: KanbanColumn<Task>[] = [
  {
    id: "todo",
    title: "To do",
    cards: [
      {
        id: "t1",
        title: "New pricing page",
        tag: { label: "Design", tone: "brand" },
        due: "Friday",
        owner: "Ava Chen",
      },
      {
        id: "t2",
        title: "Export orders to CSV",
        tag: { label: "Feature", tone: "neutral" },
        due: "Monday",
        owner: "Daniel Kim",
      },
    ],
  },
  {
    id: "doing",
    title: "In progress",
    cards: [
      {
        id: "t3",
        title: "Refund flow",
        tag: { label: "Urgent", tone: "warning" },
        due: "Today",
        owner: "Leila Rahimi",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      {
        id: "t4",
        title: "Two-step sign-in",
        tag: { label: "Security", tone: "neutral" },
        due: "Shipped",
        owner: "Sam Ortiz",
      },
    ],
  },
];

function Board() {
  const [columns, setColumns] = useState(BOARD);
  const move = (cardId: string, to: string, index: number) =>
    setColumns((all) => {
      const card = all.flatMap((column) => column.cards).find((item) => item.id === cardId);
      if (!card) return all;
      return all.map((column) => {
        const cards = column.cards.filter((item) => item.id !== cardId);
        if (column.id === to) cards.splice(index, 0, card);
        return { ...column, cards };
      });
    });
  return (
    <ShowcaseTile
      title="Drag a card"
      component={{ name: "KanbanBoard", slug: "kanban-board" }}
      className="md:col-span-2 xl:col-span-8"
    >
      <KanbanBoard
        aria-label="Example board"
        className="w-full"
        columns={columns}
        getCardLabel={(task) => task.title}
        onMove={move}
        renderCard={(task) => (
          <KanbanCard
            title={task.title}
            tag={task.tag}
            meta={task.due}
            assignee={<Avatar name={task.owner} size="xs" />}
          />
        )}
      />
    </ShowcaseTile>
  );
}

const INBOX: NotificationPanelItem[] = [
  {
    id: "1",
    icon: <AtSign />,
    tone: "brand",
    content: "Ava mentioned you in “New pricing page”.",
    time: "2 min ago",
    read: false,
  },
  {
    id: "2",
    icon: <AlertTriangle />,
    tone: "danger",
    content: "A payment of $240 failed.",
    time: "1 hour ago",
    read: false,
  },
  { id: "3", icon: <Package />, content: "Order #1042 was delivered.", time: "Yesterday", read: true },
];

function Inbox() {
  const [items, setItems] = useState(INBOX);
  return (
    <ShowcaseTile
      component={{ name: "NotificationPanel", slug: "notification-panel" }}
      className="md:col-span-2 xl:col-span-4"
    >
      <NotificationPanel
        items={items}
        onItemClick={(id) =>
          setItems((all) => all.map((item) => (item.id === id ? { ...item, read: true } : item)))
        }
        onMarkAllRead={() => setItems((all) => all.map((item) => ({ ...item, read: true })))}
      />
    </ShowcaseTile>
  );
}

const pad = (value: number) => String(value).padStart(2, "0");
const TODAY = new Date();
const THIS_MONTH = `${TODAY.getFullYear()}-${pad(TODAY.getMonth() + 1)}`;

function Booking() {
  const [range, setRange] = useState<string | DateRange>({
    from: `${THIS_MONTH}-09`,
    to: `${THIS_MONTH}-17`,
  });
  return (
    <ShowcaseTile
      title="Pick your dates"
      component={{ name: "Calendar", slug: "date-range-picker" }}
      className="xl:col-span-4"
    >
      <Calendar mode="range" value={range} onValueChange={setRange} />
    </ShowcaseTile>
  );
}

function Controls() {
  const toast = useToast();
  const [volume, setVolume] = useState<number | [number, number]>(64);
  const [stars, setStars] = useState(4);
  return (
    <ShowcaseTile
      title="Every control you need"
      component={{ name: "Slider", slug: "slider" }}
      className="xl:col-span-4"
    >
      <Switch layout="row" defaultChecked label="Email reports" description="Every Monday morning" />
      <Switch layout="row" tone="success" label="Auto-approve refunds" description="Up to $50" />
      <Slider
        label="Notification volume"
        aria-label="Notification volume"
        value={volume}
        onValueChange={setVolume}
      />
      <Rating label="How does it feel?" value={stars} onValueChange={setStars} />
      <Button block onClick={() => toast.show({ title: "Preferences saved", status: "success" })}>
        Save changes
      </Button>
    </ShowcaseTile>
  );
}

function Goals() {
  return (
    <ShowcaseTile
      title="Team goals"
      component={{ name: "RingStack", slug: "ring-stack" }}
      className="md:col-span-2 xl:col-span-4"
      end={
        <AvatarGroup size="sm" max={3}>
          <Avatar name="Ava Chen" />
          <Avatar name="Daniel Kim" />
          <Avatar name="Leila Rahimi" />
          <Avatar name="Sam Ortiz" />
        </AvatarGroup>
      }
    >
      <RingStack
        aria-label="Sales 92%, support 78%, hiring 64%"
        center={
          <>
            <b className="text-stat-sm text-primary">78%</b>
            on track
          </>
        }
        rings={[
          { label: "Sales", value: 92, display: "92%" },
          { label: "Support", value: 78, display: "78%" },
          { label: "Hiring", value: 64, display: "64%" },
        ]}
      />
    </ShowcaseTile>
  );
}

/** The wall under the hero: real components, all working, laid out the way a panel would use them. */
export function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return (
    <section aria-label="Live components">
      <div
        ref={ref}
        data-reveal="pending"
        className="grid grid-cols-1 gap-(--gap-bento) md:grid-cols-2 xl:grid-cols-12"
      >
        <Revenue />
        <Traffic />
        <Board />
        <Inbox />
        <Booking />
        <Controls />
        <Goals />
      </div>
    </section>
  );
}
