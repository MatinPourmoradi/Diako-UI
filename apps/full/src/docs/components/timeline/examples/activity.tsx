import { Button, Timeline, TimelineItem } from "diakokit";
import { useState } from "react";

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);
const check = icon("M5 12.5l4.5 4.5L19 7.5");
const chat = icon("M5 5h14v10H9l-4 4z");
const plus = icon("M12 5v14M5 12h14");

export default function Activity() {
  const [extra, setExtra] = useState<number[]>([]);

  return (
    <div className="grid w-full max-w-md gap-4">
      <Button
        size="sm"
        variant="secondary"
        className="justify-self-start"
        onClick={() => setExtra((all) => [all.length + 1, ...all])}
      >
        Add event
      </Button>
      <Timeline aria-label="Request history">
        {extra.map((n) => (
          <TimelineItem key={n} icon={chat} time="Just now">
            <b>You</b> added note #{n}
          </TimelineItem>
        ))}
        <TimelineItem icon={check} tone="success" time="Today, 10:24" dateTime="2026-12-18T10:24">
          <b>Daniel Kim</b> approved the request
        </TimelineItem>
        <TimelineItem
          icon={chat}
          time="Today, 09:02"
          dateTime="2026-12-18T09:02"
          quote="Budget is fine, but please order the 16 GB model."
        >
          <b>Leila Rahimi</b> commented
        </TimelineItem>
        <TimelineItem icon={plus} tone="brand" time="Yesterday, 17:40" dateTime="2026-12-17T17:40">
          <b>Sara Ahmadi</b> created the request
        </TimelineItem>
      </Timeline>
    </div>
  );
}
