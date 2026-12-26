import {
  Accordion,
  AccordionItem,
  Avatar,
  Badge,
  Button,
  DataTable,
  FileItem,
  FloatingRail,
  KanbanBoard,
  KanbanCard,
  NotificationPanel,
  OnboardingChecklist,
  UserCell,
  type DataTableColumn,
  type KanbanColumn,
  type NotificationPanelItem,
} from "diakokit";
import { AlertTriangle, AtSign, ChartPie, House, Inbox, Package, Settings, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { Frame } from "./frame.tsx";

interface Task {
  id: string;
  title: string;
  tag: { label: string; tone: "brand" | "warning" | "neutral" };
  due: string;
  owner: string;
}
const task = (
  id: string,
  title: string,
  label: string,
  tone: Task["tag"]["tone"],
  due: string,
  owner: string,
): Task => ({
  id,
  title,
  tag: { label, tone },
  due,
  owner,
});
const BOARD: KanbanColumn<Task>[] = [
  {
    id: "todo",
    title: "To do",
    cards: [
      task("t1", "New pricing page", "Design", "brand", "Friday", "Iris Chen"),
      task("t2", "Export orders to CSV", "Feature", "neutral", "Monday", "Daniel Kim"),
      task("t5", "Welcome email", "Content", "neutral", "Tuesday", "Noor Haddad"),
    ],
  },
  {
    id: "doing",
    title: "In progress",
    cards: [
      task("t3", "Refund flow", "Urgent", "warning", "Today", "Leila Rahimi"),
      task("t6", "Dark theme charts", "Design", "brand", "Thursday", "Iris Chen"),
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      task("t4", "Two-step sign-in", "Security", "neutral", "Shipped", "Sam Ortiz"),
      task("t7", "Faster search", "Feature", "neutral", "Shipped", "Daniel Kim"),
    ],
  },
];

export function Board() {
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
    <Frame title="This week">
      <KanbanBoard
        aria-label="Tasks this week"
        className="w-full sm:auto-cols-[minmax(0,1fr)]"
        columns={columns}
        getCardLabel={(item) => item.title}
        onMove={move}
        renderCard={(item) => (
          <KanbanCard
            title={item.title}
            tag={item.tag}
            meta={item.due}
            assignee={<Avatar name={item.owner} size="xs" />}
          />
        )}
      />
    </Frame>
  );
}

const NEWS: NotificationPanelItem[] = [
  {
    id: "1",
    icon: <AtSign />,
    tone: "brand",
    content: "Iris mentioned you in “Pricing page”.",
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
  { id: "3", icon: <Package />, content: "Order #1042 was delivered.", time: "Yesterday", read: false },
];

export function News() {
  const [items, setItems] = useState(NEWS);
  return (
    <div className="-m-2 flex flex-1 flex-col justify-center">
      <NotificationPanel
        items={items}
        onItemClick={(id) =>
          setItems((all) => all.map((item) => (item.id === id ? { ...item, read: true } : item)))
        }
        onMarkAllRead={() => setItems((all) => all.map((item) => ({ ...item, read: true })))}
      />
    </div>
  );
}

/** Uploads a sample; the bar runs on a timer because there is no server. */
export function Upload() {
  const [progress, setProgress] = useState<number>();
  const running = progress !== undefined && progress < 100;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setProgress((value) => Math.min(100, (value ?? 0) + 4)), 70);
    return () => clearInterval(timer);
  }, [running]);
  return (
    <Frame
      title="Files"
      end={
        <Button size="sm" variant="soft" disabled={running} onClick={() => setProgress(0)}>
          Upload a sample
        </Button>
      }
    >
      <FileItem name="brand-guide.pdf" size={2_400_000} state="done" />
      {progress !== undefined && (
        <div className="animate-rise-in">
          <FileItem
            name="launch-photo.png"
            size={5_100_000}
            state={running ? "uploading" : "done"}
            progress={progress}
          />
        </div>
      )}
    </Frame>
  );
}

const STEPS = [
  { id: "profile", title: "Add your photo" },
  { id: "invite", title: "Invite a teammate" },
  { id: "connect", title: "Connect your store" },
  { id: "launch", title: "Go live" },
];

export function Onboarding() {
  const [done, setDone] = useState(["profile"]);
  return (
    <div className="flex flex-1 flex-col justify-center *:border-0 *:bg-transparent *:p-0">
      <OnboardingChecklist
        title="Get started"
        steps={STEPS.map((step) => ({
          ...step,
          done: done.includes(step.id),
          action: { label: "Do it", onClick: () => setDone((list) => [...list, step.id]) },
        }))}
      />
    </div>
  );
}

interface Order {
  id: string;
  customer: string;
  city: string;
  status: "Paid" | "Pending" | "Refunded";
  total: number;
}
const ORDERS: Order[] = [
  { id: "1042", customer: "Iris Chen", city: "Toronto", status: "Paid", total: 240 },
  { id: "1043", customer: "Daniel Kim", city: "Seoul", status: "Pending", total: 86 },
  { id: "1044", customer: "Leila Rahimi", city: "Berlin", status: "Paid", total: 512 },
  { id: "1045", customer: "Sam Ortiz", city: "Lisbon", status: "Refunded", total: 129 },
  { id: "1046", customer: "Noor Haddad", city: "Dubai", status: "Paid", total: 348 },
  { id: "1047", customer: "Mia Rossi", city: "Milan", status: "Pending", total: 75 },
];
const TONE = { Paid: "success", Pending: "warning", Refunded: "neutral" } as const;
const ORDER_COLUMNS: DataTableColumn<Order>[] = [
  {
    id: "customer",
    header: "Customer",
    // A phone's tile has no room for the picture beside a whole name.
    cell: (order) => (
      <>
        <span className="phone:hidden">
          <UserCell size="sm" name={order.customer} meta={order.city} />
        </span>
        <span className="hidden phone:inline">{order.customer}</span>
      </>
    ),
    sortValue: (order) => order.customer,
    primary: true,
  },
  {
    id: "status",
    header: "Status",
    cell: (order) => <Badge tone={TONE[order.status]}>{order.status}</Badge>,
  },
  {
    id: "total",
    header: "Total",
    cell: (order) => `$${order.total}`,
    sortValue: (order) => order.total,
    align: "end",
  },
];

export function Orders() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <Frame
      title="Orders"
      end={selected.length > 0 ? <Badge tone="brand">{selected.length} selected</Badge> : undefined}
    >
      <DataTable
        aria-label="Orders"
        columns={ORDER_COLUMNS}
        rows={ORDERS}
        getRowId={(order) => order.id}
        rowLabel={(order) => order.customer}
        selectable
        selected={selected}
        onSelectedChange={setSelected}
      />
    </Frame>
  );
}

const PLACES = [
  { id: "home", icon: <House />, label: "Home" },
  { id: "inbox", icon: <Inbox />, label: "Inbox" },
  { id: "people", icon: <Users />, label: "People" },
  { id: "reports", icon: <ChartPie />, label: "Reports" },
  { id: "settings", icon: <Settings />, label: "Settings" },
];

export function Rail() {
  const [place, setPlace] = useState("home");
  return (
    <div className="grid flex-1 place-items-center">
      <FloatingRail
        orientation="horizontal"
        aria-label="Example navigation"
        items={PLACES}
        value={place}
        onValueChange={setPlace}
      />
    </div>
  );
}

export function Questions() {
  return (
    <Frame title="Questions">
      <Accordion defaultOpen={["price"]}>
        <AccordionItem value="price" title="Is it free?">
          Yes. The code is open source under the MIT licence.
        </AccordionItem>
        <AccordionItem value="theme" title="Can I change the look?">
          Every colour and corner is a design token, so one line repaints it all.
        </AccordionItem>
        <AccordionItem value="bundle" title="Will it make my app heavy?">
          Each component has its own entry point, so you only ship what you import.
        </AccordionItem>
        <AccordionItem value="react" title="What do I need?">
          React 19 and Tailwind CSS v4. Vite and Next.js both work.
        </AccordionItem>
      </Accordion>
    </Frame>
  );
}
