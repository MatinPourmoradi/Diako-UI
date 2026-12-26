import {
  BentoGrid,
  BentoItem,
  Button,
  CtaButton,
  DateDisc,
  HeroBand,
  MilestoneTrack,
  NotchCard,
  PromoTile,
  RingButton,
  SegmentedControl,
  Tile,
  TileHead,
  TileLabel,
  useCountUp,
  type TileTone,
} from "diakokit";
import { Bell, Plus, Server, Settings, ShieldCheck } from "lucide-react";
import { useRef, useState } from "react";
import { Frame } from "../../home/demos/frame.tsx";

const LAYOUTS = [
  [8, 4, 4, 8],
  [4, 8, 6, 6],
  [6, 6, 8, 4],
] as const;
const BENTO_TONES: TileTone[] = ["brand", "quiet", "ink", "accent"];

export function Bento() {
  const [turn, setTurn] = useState(0);
  const layout = LAYOUTS[turn % LAYOUTS.length] ?? LAYOUTS[0];
  return (
    <Frame
      title="One grid, any mix"
      end={
        <Button size="sm" variant="soft" onClick={() => setTurn(turn + 1)}>
          Shuffle
        </Button>
      }
    >
      <BentoGrid key={turn} className="min-h-0 flex-1 auto-rows-fr rounded-none bg-transparent p-0">
        {layout.map((span, index) => (
          <BentoItem key={index} colSpan={span} className="sm:col-span-6">
            <Tile tone={BENTO_TONES[(index + turn) % BENTO_TONES.length]} />
          </BentoItem>
        ))}
      </BentoGrid>
    </Frame>
  );
}

const TONES = [
  { value: "quiet", label: "Quiet" },
  { value: "ink", label: "Ink" },
  { value: "brand", label: "Brand" },
  { value: "accent", label: "Accent" },
] as const;

export function Tones() {
  const [tone, setTone] = useState<(typeof TONES)[number]["value"]>("quiet");
  return (
    <div className="flex flex-1 flex-col gap-4">
      <Tile tone={tone} className="flex-1 transition-colors duration-(--duration-slow)">
        <TileHead icon={<Server />} title="Servers" />
        <TileLabel>12 online</TileLabel>
      </Tile>
      <SegmentedControl
        aria-label="Tone"
        size="sm"
        fullWidth
        options={TONES}
        value={tone}
        onChange={setTone}
      />
    </div>
  );
}

const TODAY = new Date();

export function Hero() {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <HeroBand
        date={TODAY}
        greeting="Good to see you, Iris"
        typeOnce={false}
        cta={<CtaButton>Review requests</CtaButton>}
        actions={<RingButton icon={<Bell />} interaction="ring" dot aria-label="Notifications" />}
      />
    </div>
  );
}

const DAY = 86_400_000;

export function Day() {
  const [step, setStep] = useState(0);
  const date = new Date(TODAY.getTime() + step * DAY);
  return (
    <div className="flex flex-1 items-center justify-between gap-4">
      <DateDisc key={step} date={date} />
      <Button variant="soft" onClick={() => setStep(step + 1)}>
        Next day
      </Button>
    </div>
  );
}

const RINGS = [
  { id: "new", icon: <Plus />, label: "New", interaction: "turn" },
  { id: "bell", icon: <Bell />, label: "Notifications", interaction: "ring" },
  { id: "settings", icon: <Settings />, label: "Settings", interaction: "turn" },
] as const;

export function Rings() {
  const [seen, setSeen] = useState<string[]>([]);
  return (
    <div className="flex flex-1 items-center justify-center gap-4">
      {RINGS.map(({ id, icon, label, interaction }) => (
        <RingButton
          key={id}
          size="lg"
          icon={icon}
          interaction={interaction}
          dot={!seen.includes(id)}
          aria-label={label}
          onClick={() => setSeen((list) => (list.includes(id) ? [] : [...list, id]))}
        />
      ))}
    </div>
  );
}

const RELEASES = [
  { id: "alpha", label: "Alpha", date: "3 March", dateTime: "2026-03-03", position: 0.08 },
  { id: "beta", label: "Beta", date: "21 May", dateTime: "2026-05-21", position: 0.36 },
  { id: "rc", label: "RC", date: "2 Sept", dateTime: "2026-09-02", position: 0.64 },
  { id: "ga", label: "GA", date: "1 Dec", dateTime: "2026-12-01", position: 0.92 },
];

export function Releases() {
  const [current, setCurrent] = useState(0);
  return (
    <Frame
      title="Release plan"
      end={
        <Button size="sm" variant="soft" onClick={() => setCurrent((current + 1) % RELEASES.length)}>
          Ship it
        </Button>
      }
    >
      <MilestoneTrack
        aria-label="Release plan"
        items={RELEASES.map((item, index) => ({
          ...item,
          state: index === current ? "current" : index === current + 1 ? "next" : undefined,
        }))}
      />
    </Frame>
  );
}

const NOTCH_TONES: TileTone[] = ["quiet", "ink", "brand"];

export function Notch() {
  const [turn, setTurn] = useState(0);
  return (
    <NotchCard
      className="flex-1 text-start"
      tone={NOTCH_TONES[turn % NOTCH_TONES.length]}
      ground="var(--bg-tile)"
      render={<button type="button" onClick={() => setTurn(turn + 1)} />}
    >
      <TileHead icon={<ShieldCheck />} title="Policies" />
      <TileLabel>3 waiting for review</TileLabel>
    </NotchCard>
  );
}

const PROMOS = [
  {
    title: "Turn on two-step approval",
    description: "Risky requests wait for a second person.",
    cta: "Enable",
  },
  { title: "Finish setting up", description: "Invite two admins to share the work.", cta: "Invite" },
];

export function Promo() {
  const [turn, setTurn] = useState(0);
  const promo = PROMOS[turn % PROMOS.length];
  return (
    promo && (
      <div key={turn} className="flex flex-1 animate-rise-in *:flex-1">
        <PromoTile
          tone={turn % 2 ? "ink" : "brand"}
          title={promo.title}
          description={promo.description}
          cta={
            <CtaButton tone="accent" size="md">
              {promo.cta}
            </CtaButton>
          }
          onDismiss={() => setTurn(turn + 1)}
        />
      </div>
    )
  );
}

const COUNTS = [12_480, 48_210, 7_365, 91_044];

export function Motion() {
  const [turn, setTurn] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useCountUp(ref, COUNTS[turn % COUNTS.length] ?? 0, {
    format: (value) => Math.round(value).toLocaleString("en"),
  });
  return (
    <div className="flex flex-1 items-center justify-between gap-4">
      {/* The hook owns the text. */}
      <span ref={ref} className="text-[56px] leading-none font-medium tracking-[-0.04em] tabular-nums" />
      <Button magnetic variant="soft" onClick={() => setTurn(turn + 1)}>
        Count again
      </Button>
    </div>
  );
}
