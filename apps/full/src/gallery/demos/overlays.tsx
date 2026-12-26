import {
  Alert,
  Avatar,
  Badge,
  Banner,
  BottomSheet,
  BottomSheetItem,
  Button,
  ConfirmDialog,
  Drawer,
  DropdownMenu,
  ErrorState,
  FormField,
  HoverCard,
  HoverCardStats,
  IconButton,
  Input,
  LoadingOverlay,
  Modal,
  RankList,
  Spinner,
  Switch,
  ToastRegion,
  Tooltip,
  Tour as ProductTour,
  useToast,
} from "diakokit";
import { Bell, Copy, Download, Ellipsis, Pencil, Share2, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const centre = "flex flex-1 flex-col items-center justify-center gap-3";

const NOTES = [
  { tone: "info", title: "A new version is ready", body: "Reload when it suits you." },
  { tone: "success", title: "Your changes are live", body: "Everyone sees them now." },
  { tone: "warning", title: "Your card expires soon", body: "Update it before the 1st." },
] as const;

export function Notes() {
  const [turn, setTurn] = useState(0);
  const note = NOTES[turn % NOTES.length] ?? NOTES[0];
  return (
    <div className="flex flex-1 flex-col justify-center">
      <div key={turn} className="animate-rise-in">
        <Alert tone={note.tone} title={note.title} onDismiss={() => setTurn(turn + 1)}>
          {note.body}
        </Alert>
      </div>
    </div>
  );
}

function Archive() {
  const toast = useToast();
  return (
    <Button
      variant="soft"
      onClick={() =>
        toast.show({
          title: "Order archived",
          status: "success",
          action: { label: "Undo", onClick: () => undefined },
        })
      }
    >
      Archive
    </Button>
  );
}

export function Toasts() {
  return (
    <ToastRegion position="bottom">
      <div className={centre}>
        <Archive />
        <span className="h-10" />
      </div>
    </ToastRegion>
  );
}

const TOOLS = [
  { label: "Edit", icon: <Pencil />, shortcut: "E" },
  { label: "Share", icon: <Share2 />, shortcut: "S" },
  { label: "Download", icon: <Download />, shortcut: "D" },
];

export function Tips() {
  const [over, setOver] = useState<string>();
  return (
    <div className="flex flex-1 items-end justify-center gap-3 pb-4">
      {TOOLS.map(({ label, icon, shortcut }) => (
        <Tooltip key={label} arrow content={label} shortcut={shortcut} open={over === label}>
          <IconButton
            size="lg"
            variant="soft"
            tooltip={false}
            icon={icon}
            aria-label={label}
            onPointerEnter={() => setOver(label)}
            onPointerLeave={() => setOver(undefined)}
          />
        </Tooltip>
      ))}
    </div>
  );
}

const NEWS = [
  { tone: "ink", text: "Dark theme has arrived." },
  { tone: "brand", text: "Reports now load twice as fast." },
  { tone: "accent", text: "Two seats are free this month." },
] as const;

export function News() {
  const [turn, setTurn] = useState(0);
  const now = NEWS[turn % NEWS.length] ?? NEWS[0];
  return (
    <div className="flex flex-1 flex-col justify-center">
      <div key={turn} className="animate-rise-in">
        <Banner inset tone={now.tone} onDismiss={() => setTurn(turn + 1)}>
          {now.text}
        </Banner>
      </div>
    </div>
  );
}

export function Busy() {
  const [dots, setDots] = useState(false);
  return (
    <button
      type="button"
      aria-label="Change the spinner"
      className="grid flex-1 place-items-center outline-none focus-visible:shadow-focus"
      onClick={() => setDots(!dots)}
    >
      <Spinner size="lg" tone="brand" variant={dots ? "dots" : "ring"} label="Loading" />
    </button>
  );
}

const SHARES = [
  [100, 72, 41],
  [64, 100, 80],
];

export function Refresh() {
  const [turn, setTurn] = useState(0);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {
      setLoading(false);
      setTurn((value) => value + 1);
    }, 1300);
    return () => clearTimeout(timer);
  }, [loading]);
  const shares = SHARES[turn % SHARES.length] ?? [];
  return (
    <div className="flex flex-1 flex-col justify-center gap-4">
      <LoadingOverlay loading={loading} delay={0} label="Refreshing">
        <RankList
          aria-label="Cities"
          items={["Berlin", "Lisbon", "Toronto"].map((label, index) => ({
            label,
            value: `${shares[index] ?? 0}%`,
            share: shares[index] ?? 0,
          }))}
        />
      </LoadingOverlay>
      <Button size="sm" variant="soft" className="self-start" onClick={() => setLoading(true)}>
        Refresh
      </Button>
    </div>
  );
}

const ERRORS = [
  { code: "404", title: "Nothing lives here", description: "The page moved or never existed." },
  { code: "500", title: "That one is on us", description: "Give it a minute and try again." },
  { code: "offline", title: "You are offline", description: "We will retry when you are back." },
] as const;

export function Lost() {
  const [turn, setTurn] = useState(0);
  const now = ERRORS[turn % ERRORS.length] ?? ERRORS[0];
  return (
    <div className="flex flex-1 flex-col justify-center">
      <ErrorState
        key={turn}
        className="animate-rise-in"
        headingLevel={3}
        code={now.code}
        title={now.title}
        description={now.description}
        actions={<Button onClick={() => setTurn(turn + 1)}>Try again</Button>}
      />
    </div>
  );
}

export function Invite() {
  const [open, setOpen] = useState(false);
  return (
    <div className={centre}>
      <Button onClick={() => setOpen(true)}>Invite someone</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Invite someone"
        description="They get an email with a link."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button data-send onClick={() => setOpen(false)}>
              Send
            </Button>
          </>
        }
      >
        <FormField label="Email">
          <Input placeholder="you@company.com" autoComplete="off" />
        </FormField>
      </Modal>
    </div>
  );
}

export function Panel() {
  const [open, setOpen] = useState(false);
  return (
    <div className={centre}>
      <Button variant="soft" onClick={() => setOpen(true)}>
        Order settings
      </Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        title="Order settings"
        size="sm"
        footer={
          <Button block data-send onClick={() => setOpen(false)}>
            Done
          </Button>
        }
      >
        <Switch layout="row" label="Gift wrap" />
        <Switch layout="row" defaultChecked label="Send updates" />
      </Drawer>
    </div>
  );
}

export function Menu() {
  const [last, setLast] = useState<string>();
  return (
    <div className="flex flex-1 items-start justify-between gap-3">
      <span className="grid gap-1">
        <span className="text-label-lg">Invoice 1042</span>
        <span className="text-body-sm text-muted">{last ?? "Not touched yet"}</span>
      </span>
      <DropdownMenu
        trigger={<IconButton variant="soft" tooltip={false} icon={<Ellipsis />} aria-label="Actions" />}
        items={[
          { label: "Rename", icon: <Pencil />, onSelect: () => setLast("Renamed") },
          { label: "Duplicate", icon: <Copy />, onSelect: () => setLast("Duplicated") },
          { type: "separator" },
          { label: "Delete", icon: <Trash2 />, danger: true, onSelect: () => setLast("Deleted") },
        ]}
      />
    </div>
  );
}

export function Card() {
  return (
    <p className="flex flex-1 flex-col text-body text-secondary">
      <span>
        Assigned to{" "}
        <HoverCard
          openDelay={0}
          side="bottom"
          trigger={
            <button type="button" className="text-link underline underline-offset-4 outline-none">
              Iris Chen
            </button>
          }
        >
          <span className="flex items-center gap-3">
            <Avatar name="Iris Chen" status="online" />
            <span className="grid">
              <span className="text-label text-primary">Iris Chen</span>
              <span className="text-body-sm text-muted">Design lead</span>
            </span>
          </span>
          <HoverCardStats
            stats={[
              { label: "projects", value: 12 },
              { label: "reviews", value: 48 },
            ]}
          />
        </HoverCard>{" "}
        since Monday.
      </span>
    </p>
  );
}

export function Sheet() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<string>();
  const choose = (what: string) => () => {
    setDone(what);
    setOpen(false);
  };
  return (
    <div className={centre}>
      <Button variant="soft" onClick={() => setOpen(true)}>
        Photo options
      </Button>
      {done && <Badge tone="success">{done}</Badge>}
      <BottomSheet open={open} onOpenChange={setOpen} title="Photo">
        <BottomSheetItem icon={<Share2 />} onClick={choose("Shared")}>
          Share
        </BottomSheetItem>
        <BottomSheetItem icon={<Download />} onClick={choose("Saved")}>
          Save
        </BottomSheetItem>
        <BottomSheetItem icon={<Trash2 />} tone="danger" onClick={choose("Deleted")}>
          Delete
        </BottomSheetItem>
      </BottomSheet>
    </div>
  );
}

export function Confirm() {
  const [open, setOpen] = useState(false);
  return (
    <div className={centre}>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete 3 invoices
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete 3 invoices?"
        description="You cannot bring them back."
        confirmLabel="Delete"
        onConfirm={() => new Promise((resolve) => setTimeout(resolve, 900))}
      />
    </div>
  );
}

export function Tour() {
  const [open, setOpen] = useState(false);
  const bell = useRef<HTMLButtonElement>(null);
  const create = useRef<HTMLButtonElement>(null);
  return (
    <div className="flex items-center gap-3">
      <IconButton ref={bell} variant="soft" tooltip={false} icon={<Bell />} aria-label="Notifications" />
      <Button ref={create}>New order</Button>
      <Button data-start variant="ghost" className="ms-auto" onClick={() => setOpen(true)}>
        Show me around
      </Button>
      <ProductTour
        open={open}
        onOpenChange={setOpen}
        steps={[
          {
            id: "bell",
            target: bell,
            title: "Stay in the loop",
            description: "Mentions and requests land here.",
          },
          {
            id: "create",
            target: create,
            title: "Create an order",
            description: "It takes two short steps.",
          },
        ]}
      />
    </div>
  );
}
