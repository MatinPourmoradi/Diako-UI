import {
  Button,
  CopyButton,
  EmptyState,
  SegmentedControl,
  SlideToggle,
  Slider,
  StatCard,
  SwatchPicker,
  Tile,
  useResolvedTheme,
} from "diakokit";
import { ArrowRight, ArrowUpRight, Check, Inbox } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { BentoSection } from "../components/bento-section.tsx";
import { CodeBlock } from "../components/code-block.tsx";
import { CommandBlock } from "../components/command-block.tsx";
import { DocPage } from "../components/doc-page.tsx";
import { DemoFrame } from "../guide/demo-frame.tsx";
import { OrdersPage } from "../guide/orders-page.tsx";
import ordersCode from "../guide/orders-page.tsx?raw";
import { PanelWindow } from "../guide/panel-window.tsx";
import { brandCss, brandTokens, COLOURS, DEFAULT_BRAND, FULL_ROUND } from "../home/brand-theme.ts";
import { COMMANDS, createCommand, useManager } from "../lib/package-manager.ts";
import { useDemoPath } from "../lib/use-demo-path.ts";
import { useHydrated } from "../lib/use-hydrated.ts";
import { FIGMA_URL, REPO_URL } from "../site.ts";

const halves = "grid grid-cols-1 gap-(--gap-bento) @min-[46rem]:grid-cols-2";
const tile = "flex min-w-0 flex-col gap-4 nests nests-tile rounded-tile bg-tile p-(--pad-tile)";

function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-h4 text-primary">{title}</h3>
      <p className="text-body text-secondary">{children}</p>
    </div>
  );
}

function Hero() {
  const [manager] = useManager();
  const demo = useDemoPath();
  return (
    <header className="grid grid-cols-1 gap-(--gap-bento) lg:grid-cols-3">
      <Tile tone="accent" className="justify-between gap-12 p-8 max-sm:p-6 lg:col-span-2">
        <h1 className="max-w-[12ch] text-display-md text-balance">Your first panel, step by step</h1>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-80 text-body-lg">
            Every step shows what you type on one side and what you get on the other.
          </p>
          <div className="max-w-full [--copy-value-bg:transparent]">
            <CopyButton showValue value={createCommand(manager)} label="Copy command" />
          </div>
        </div>
      </Tile>
      <Tile
        tone="brand"
        interactive
        className="justify-between gap-12 p-8 max-sm:p-6"
        render={<Link reloadDocument to={demo} />}
      >
        <ArrowUpRight aria-hidden className="size-10 self-end rtl:-scale-x-100" />
        <span className="flex flex-col gap-1">
          <span className="text-h2">Open the demo panel</span>
          <span className="text-body">A shop with orders, products and customers, made with this kit.</span>
        </span>
      </Tile>
    </header>
  );
}

const WAYS = [
  { value: "new", label: "New panel" },
  { value: "existing", label: "Existing project" },
] as const;

const INCLUDED = ["Sidebar and topbar", "Sign-in page", "Light and dark", "Phone layout"];

function Create() {
  const [way, setWay] = useState<(typeof WAYS)[number]["value"]>("new");
  return (
    <BentoSection
      id="create"
      title="1. Create it"
      description="Start from a ready frame, or add the kit to what you already have."
      end={
        <SegmentedControl aria-label="How you want to start" options={WAYS} value={way} onChange={setWay} />
      }
    >
      <div className={halves}>
        {way === "new" ? (
          <div className={tile}>
            <Note title="Four lines in the terminal">Then open the address it prints.</Note>
            <CommandBlock
              code={(manager) =>
                `${createCommand(manager)}\ncd my-panel\n${COMMANDS[manager].install}\n${COMMANDS[manager].run} dev`
              }
            />
            <ul className="mt-auto grid grid-cols-1 gap-3 pt-4 text-body text-primary @min-[30rem]:grid-cols-2">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                    <Check aria-hidden className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className={tile}>
            <Note title="Install it">You need React 19 and Tailwind CSS v4.</Note>
            <CommandBlock code={(manager) => `${COMMANDS[manager].add} diakokit`} />
            <Note title="Load the styles">In your main CSS file, in place of the Tailwind import.</Note>
            <CodeBlock language="text" label="Styles" code={`@import "diakokit/globals.css";`} />
            <Note title="Use a component">Each has its own entry point, so your bundle stays small.</Note>
            <CodeBlock
              language="tsx"
              label="First component"
              code={`import { Button } from "diakokit/button";\n\n<Button variant="brand">Upgrade</Button>`}
            />
          </div>
        )}
        {way === "new" ? (
          <PanelWindow still path="/" nav={["Dashboard", "Sign out"]}>
            <p className="text-h2">Dashboard</p>
            <div className="grid grid-cols-2 gap-3">
              <StatCard label="Users" value="0" />
              <StatCard label="Orders" value="0" />
            </div>
            <EmptyState icon={<Inbox />} title="Nothing here yet" description="Your panel starts here." />
          </PanelWindow>
        ) : (
          <PanelWindow path="/">
            <div className="grid min-h-80 place-items-center">
              <Button variant="brand" size="lg">
                Upgrade
              </Button>
            </div>
          </PanelWindow>
        )}
      </div>
    </BentoSection>
  );
}

const LINK_CODE = `// src/app.tsx
<Route path="orders" element={<OrdersPage />} />

// src/layout/panel-layout.tsx
<NavItem
  icon={<ShoppingBag />}
  label="Orders"
  active={pathname === "/orders"}
  render={<Link to="/orders" />}
/>`;

function FirstPage() {
  return (
    <BentoSection
      id="first-page"
      title="2. Add a page"
      description="A page is one file. This window runs the code beside it, so press New order, or press an order to mark it paid."
    >
      <div className={halves}>
        <div className={tile}>
          <CodeBlock language="tsx" label="src/pages/orders-page.tsx" code={ordersCode.trim()} />
        </div>
        <PanelWindow path="/orders" nav={["Orders", "Dashboard"]}>
          <OrdersPage />
        </PanelWindow>
      </div>
      <div className={tile}>
        <Note title="Put it in the panel">
          One line gives it an address, the other puts it in the sidebar.
        </Note>
        <CodeBlock language="tsx" label="Route and link" code={LINK_CODE} />
      </div>
    </BentoSection>
  );
}

function Brand() {
  const [brand, setBrand] = useState(DEFAULT_BRAND);
  const resolved = useResolvedTheme();
  const dark = useHydrated() && resolved === "dark";
  const tokens = brandTokens(brand, dark);
  return (
    <BentoSection
      id="brand"
      title="3. Make it yours"
      description="Pick a colour and a corner. The window follows, and so does the code to paste."
    >
      <div className={halves}>
        <div className={`${tile} justify-between gap-8`}>
          <div className="flex flex-col gap-8">
            <SwatchPicker
              aria-label="Brand colour"
              className="justify-between gap-3 [&>label]:size-12"
              options={COLOURS}
              value={brand.token}
              onValueChange={(token) => setBrand({ ...brand, token })}
            />
            <Slider
              label="Corners"
              aria-label="Corners"
              min={0}
              max={FULL_ROUND}
              step={2}
              value={brand.corner}
              onValueChange={(value) =>
                setBrand({ ...brand, corner: typeof value === "number" ? value : value[0] })
              }
              formatValue={(value) => (value === 0 ? "Square" : value >= FULL_ROUND ? "Round" : `${value}px`)}
            />
          </div>
          <CodeBlock
            language="text"
            label="Your theme"
            code={`/* src/styles.css, after the import */\n${brandCss(tokens)}`}
          />
          <CodeBlock language="tsx" label="Turn it on" code={`<DiakoProvider panel="my-brand">`} />
        </div>
        <PanelWindow still path="/orders" nav={["Orders", "Dashboard"]} tokens={tokens}>
          <OrdersPage />
        </PanelWindow>
      </div>
    </BentoSection>
  );
}

const THEMES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;
const DIRECTIONS = [
  { value: "ltr", label: "Left to right" },
  { value: "rtl", label: "Right to left" },
] as const;

function Looks() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  return (
    <BentoSection
      id="looks"
      title="4. Light, dark and direction"
      description="Two words on the provider change the whole panel. No component needs to know."
    >
      <div className={halves}>
        <PanelWindow still path="/orders" nav={["Orders", "Dashboard"]} theme={theme} dir={dir}>
          <OrdersPage />
        </PanelWindow>
        <div className={`${tile} justify-between gap-8`}>
          <div className="flex flex-col items-start gap-4">
            <SlideToggle aria-label="Theme" options={THEMES} value={theme} onValueChange={setTheme} />
            <SlideToggle aria-label="Direction" options={DIRECTIONS} value={dir} onValueChange={setDir} />
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            <CodeBlock
              language="tsx"
              label="Provider"
              code={`<DiakoProvider theme="${theme}" dir="${dir}">\n  <App />\n</DiakoProvider>`}
            />
            <p className="text-body text-secondary">
              Use <code className="font-mono text-code">theme=&quot;system&quot;</code> to follow each
              visitor&apos;s device. A new panel does that from the start and has a menu to change it.
            </p>
          </div>
        </div>
      </div>
    </BentoSection>
  );
}

function Demo() {
  const demo = useDemoPath();
  return (
    <BentoSection
      id="demo"
      title="5. See a whole one"
      description="The same steps, taken further: a shop with charts, orders, a product editor and settings."
      end={
        <Button variant="brand" trailingIcon={<ArrowUpRight />} render={<Link reloadDocument to={demo} />}>
          Open it full size
        </Button>
      }
    >
      <DemoFrame />
    </BentoSection>
  );
}

const NEXT = [
  { to: "/components", title: "Components", text: "All of them on one wall. Point at one to see it work." },
  { to: "/tokens", title: "Tokens", text: "Every colour, size and corner, by what it is for." },
  { to: FIGMA_URL, title: "Figma kit", text: "Design your screens before you build them." },
  { to: REPO_URL, title: "GitHub", text: "The source, the changes and a place to ask." },
];

function Next() {
  return (
    <BentoSection id="next" title="Where to go next">
      <div className="grid grid-cols-1 gap-(--gap-bento) @min-[30rem]:grid-cols-2 @min-[60rem]:grid-cols-4">
        {NEXT.map(({ to, title, text }) => (
          <Tile
            key={to}
            interactive
            className="min-h-44 justify-between gap-6 p-(--pad-tile)"
            render={<Link to={to} viewTransition={to.startsWith("/")} />}
          >
            <ArrowRight aria-hidden className="size-6 self-end text-muted rtl:-scale-x-100" />
            <span className="flex flex-col gap-1">
              <span className="text-h3 text-primary">{title}</span>
              <span className="text-body-sm text-secondary">{text}</span>
            </span>
          </Tile>
        ))}
      </div>
    </BentoSection>
  );
}

/** From an empty folder to a panel of your own: what you write on one side, the running result on the other. */
export function StartPage() {
  return (
    <DocPage header={<Hero />}>
      <Create />
      <FirstPage />
      <Brand />
      <Looks />
      <Demo />
      <Next />
    </DocPage>
  );
}
