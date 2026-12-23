import {
  Badge,
  Calendar,
  CtaButton,
  OTPInput,
  PasswordInput,
  Rating,
  ScaleRating,
  SlideToggle,
  Slider,
  Switch,
  TagInput,
  type DateRange,
} from "diakokit";
import { useState } from "react";
import { Frame } from "./frame.tsx";
import { MONTH } from "./shared.ts";

export function Cta() {
  const [sent, setSent] = useState(false);
  return (
    <div className="grid flex-1 place-items-center">
      <CtaButton size="lg" magnetic onClick={() => setSent((value) => !value)}>
        {sent ? "On its way" : "Launch it"}
      </CtaButton>
    </div>
  );
}

const PLANS = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
] as const;

export function Plan() {
  const [plan, setPlan] = useState<(typeof PLANS)[number]["value"]>("monthly");
  return (
    <Frame title="Billing" end={plan === "yearly" ? <Badge tone="accent">Save 20%</Badge> : undefined}>
      <SlideToggle aria-label="Billing" options={PLANS} value={plan} onValueChange={setPlan} />
    </Frame>
  );
}

export function Stars() {
  const [stars, setStars] = useState(2);
  return (
    <Frame title="How was it?">
      <Rating size="lg" aria-label="Your rating" value={stars} onValueChange={setStars} />
    </Frame>
  );
}

export function Trip() {
  const [range, setRange] = useState<string | DateRange>({ from: `${MONTH}-09`, to: `${MONTH}-12` });
  return (
    <Frame title="Pick your dates">
      <Calendar mode="range" value={range} onValueChange={setRange} />
    </Frame>
  );
}

export function Volume() {
  const [volume, setVolume] = useState<number | [number, number]>(30);
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Slider
        size="lg"
        label="Notification volume"
        aria-label="Notification volume"
        value={volume}
        onValueChange={setVolume}
      />
    </div>
  );
}

export function Secret() {
  const [password, setPassword] = useState("");
  const strength = Math.min(4, Math.floor(password.length / 3)) as 0 | 1 | 2 | 3 | 4;
  return (
    <div className="flex flex-1 flex-col justify-center">
      <PasswordInput
        aria-label="New password"
        placeholder="New password"
        autoComplete="off"
        value={password}
        strength={strength}
        strengthLabel={["", "Weak", "Fair", "Good", "Strong"][strength]}
        onChange={(event) => setPassword(event.target.value)}
      />
    </div>
  );
}

export function Settings() {
  return (
    <Frame spread title="Settings">
      <Switch layout="row" defaultChecked label="Email reports" description="Every Monday" />
      <Switch layout="row" tone="success" label="Auto-approve" description="Refunds up to $50" />
      <Switch layout="row" tone="brand" label="Beta features" description="Try them first" />
      <Switch layout="row" defaultChecked label="Sounds" description="For new orders" />
    </Frame>
  );
}

export function Mood() {
  const [value, setValue] = useState<number | undefined>();
  return (
    <Frame title="Easy to set up?">
      <ScaleRating
        aria-label="How easy was the setup?"
        value={value}
        onValueChange={setValue}
        labels={["Very hard", "Hard", "Fine", "Easy", "Very easy"]}
        minLabel="Hard"
        maxLabel="Easy"
      />
    </Frame>
  );
}

export function Skills() {
  const [tags, setTags] = useState(["React", "Design"]);
  return (
    <div className="flex flex-1 flex-col justify-center">
      <TagInput aria-label="Skills" placeholder="Add a skill" value={tags} onValueChange={setTags} />
    </div>
  );
}

export function Code() {
  const [code, setCode] = useState("");
  return (
    <Frame
      title="Check your email"
      end={code.length === 6 ? <Badge tone="success">Verified</Badge> : undefined}
    >
      <OTPInput value={code} onValueChange={setCode} />
    </Frame>
  );
}
