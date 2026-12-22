import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  CodeBlock,
  FormField,
  Input,
  LineChart,
  Progress,
  SegmentedControl,
  Slider,
  StatCard,
  SwatchPicker,
  Switch,
  Tile,
  useResolvedTheme,
} from "diakokit";
import { useState, type CSSProperties, type ReactNode } from "react";

/** Sample brand colours; styles.css holds each value as `--studio-<name>`. */
const COLOURS = [
  { token: "studio-violet", label: "Violet", value: "#6a1ff2" },
  { token: "studio-blue", label: "Blue", value: "#1f5fe0" },
  { token: "studio-teal", label: "Teal", value: "#0f766e" },
  { token: "studio-orange", label: "Orange", value: "#c2410c" },
  { token: "studio-rose", label: "Rose", value: "#c8175d" },
];
const FULL_ROUND = 28;

/** The tokens behind the preview, and the CSS shown to copy: one source, so they cannot disagree. */
function themeTokens(colour: string, corner: number, dark: boolean): Record<string, string> {
  const px = (value: number) => `${Math.round(value)}px`;
  const mix = (share: number, other: string) => `color-mix(in oklab, ${colour} ${share}%, ${other})`;
  return {
    "--brand": colour,
    "--brand-hover": mix(85, "black"),
    "--brand-subtle": mix(dark ? 45 : 12, dark ? "black" : "white"),
    "--brand-text": dark ? mix(55, "white") : colour,
    "--chart-1": dark ? mix(75, "white") : colour,
    "--radius-tile": px(corner),
    "--radius-card": px(corner * 0.85),
    "--radius-control": corner >= FULL_ROUND ? "9999px" : px(corner / 2),
    "--radius-field": corner >= FULL_ROUND ? "9999px" : px(corner / 2),
  };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const SALES = { now: [31, 34, 33, 41, 46, 45, 52, 59], before: [28, 29, 31, 33, 36, 38, 41, 43] };

function PreviewPanel() {
  const [range, setRange] = useState<keyof typeof SALES>("now");
  return (
    <div className="grid grid-cols-1 gap-(--gap-bento) sm:grid-cols-2">
      <Tile>
        <StatCard
          label="Monthly revenue"
          value={79200}
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
          delta={{ value: "12%", direction: "up", "aria-label": "Up 12% on last month" }}
          meta="Compared with last month"
        />
        <Progress label="Yearly goal" value={68} showValue />
      </Tile>
      <Tile>
        <div className="flex items-center justify-between gap-3">
          <h4 className="text-label-lg">Your team</h4>
          <Badge tone="brand" variant="soft">
            5 people
          </Badge>
        </div>
        <AvatarGroup max={4}>
          <Avatar name="Ava Chen" />
          <Avatar name="Daniel Kim" />
          <Avatar name="Leila Rahimi" />
          <Avatar name="Sam Ortiz" />
          <Avatar name="Noor Haddad" />
        </AvatarGroup>
        <Switch layout="row" defaultChecked label="Weekly summary" />
      </Tile>
      <Tile className="sm:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-label-lg">Sales, in thousands</h4>
          <SegmentedControl
            aria-label="Year"
            options={[
              { value: "now", label: "This year" },
              { value: "before", label: "Last year" },
            ]}
            value={range}
            onChange={setRange}
          />
        </div>
        <LineChart
          smooth
          height={180}
          aria-label="Sales from January to August"
          labels={MONTHS}
          series={[{ id: "sales", label: "Sales", data: SALES[range] }]}
        />
      </Tile>
      <Tile className="sm:col-span-2 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <FormField label="Invite a teammate">
            <Input type="email" placeholder="name@company.com" />
          </FormField>
        </div>
        <Button variant="brand">Send invite</Button>
        <Button variant="soft">Copy link</Button>
      </Tile>
    </div>
  );
}

function Setting({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p aria-hidden className="text-label text-secondary">
        {label}
      </p>
      {children}
    </div>
  );
}

/** Pick a colour, corners and a theme; a working panel follows, and so does the CSS to copy. */
export function ThemeStudio() {
  const pageTheme = useResolvedTheme();
  const [chosenTheme, setChosenTheme] = useState<"light" | "dark">();
  const theme = chosenTheme ?? pageTheme;
  const [token, setToken] = useState("studio-orange");
  const [corner, setCorner] = useState(16);

  const colour = COLOURS.find((item) => item.token === token)?.value ?? "#6a1ff2";
  const tokens = themeTokens(colour, corner, theme === "dark");
  const css = `[data-panel="my-brand"] {\n${Object.entries(tokens)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n")}\n}`;

  return (
    <section aria-labelledby="themes-title" className="flex flex-col gap-10 py-20">
      <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
        <h2 id="themes-title" className="text-display-md text-balance text-primary">
          Make it look like yours
        </h2>
        <p className="text-body-lg text-pretty text-secondary [unicode-bidi:plaintext]">
          Pick a colour and move the corners. Every component follows, because they all read the same design
          tokens.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-(--gap-bento) lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <Tile className="gap-7 p-6">
          <Setting label="Brand colour">
            <SwatchPicker
              aria-label="Brand colour"
              options={COLOURS}
              value={token}
              onValueChange={setToken}
            />
          </Setting>
          <Slider
            label="Corners"
            aria-label="Corners"
            min={0}
            max={FULL_ROUND}
            step={2}
            value={corner}
            onValueChange={(value) => setCorner(typeof value === "number" ? value : value[0])}
            formatValue={(value) => (value === 0 ? "Square" : value >= FULL_ROUND ? "Round" : `${value}px`)}
          />
          <Setting label="Theme">
            <SegmentedControl
              fullWidth
              aria-label="Preview theme"
              options={[
                { value: "light", label: "Light" },
                { value: "dark", label: "Dark" },
              ]}
              value={theme}
              onChange={setChosenTheme}
            />
          </Setting>
          <CodeBlock wrap language="css" title="Your theme" code={css} aria-label="CSS for this theme" />
        </Tile>
        <div
          data-theme={theme}
          data-panel="studio"
          style={tokens as CSSProperties}
          className="min-w-0 rounded-tile bg-surface p-(--gap-bento) text-primary transition-[background-color,border-radius] duration-(--duration-slow) sm:p-6"
        >
          <PreviewPanel />
        </div>
      </div>
    </section>
  );
}
