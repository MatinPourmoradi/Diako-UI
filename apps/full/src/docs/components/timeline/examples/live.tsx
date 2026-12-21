import { Button, Timeline } from "diakokit";
import { CheckCircle2, MessageSquare, Send } from "lucide-react";
import { useState, type ReactNode } from "react";

interface Event {
  id: string;
  icon: ReactNode;
  tone: "neutral" | "success" | "brand";
  content: string;
  time: string;
}

const SAMPLES = [
  { icon: <MessageSquare />, tone: "neutral", content: "Leo commented on the request" },
  { icon: <CheckCircle2 />, tone: "success", content: "Mina approved the budget" },
  { icon: <Send />, tone: "brand", content: "Sara sent the invoice" },
] as const;

export default function Live() {
  const [events, setEvents] = useState<Event[]>([{ id: "0", ...SAMPLES[2], time: "09:00" }]);
  const add = () => {
    const sample = SAMPLES[events.length % SAMPLES.length] ?? SAMPLES[0];
    setEvents((list) => [{ id: String(list.length), ...sample, time: "Just now" }, ...list]);
  };
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Button size="sm" variant="secondary" className="self-start" onClick={add}>
        Add event
      </Button>
      <Timeline aria-label="Activity" items={events} />
    </div>
  );
}
