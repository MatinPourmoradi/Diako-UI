import { IconButton, SegmentedControl, Skeleton, SlideToggle, Spinner, Tile } from "diakokit";
import { Check, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BentoSection } from "../components/bento-section.tsx";
import { CodeBlock } from "../components/code-block.tsx";
import { PanelWindow } from "../guide/panel-window.tsx";
import { RUNS } from "./runs.ts";

const VIEWS = [
  { value: "page", label: "Page" },
  { value: "code", label: "Code" },
] as const;

/** How long the request stands alone, and how long each answer takes (ms). */
const READING = 700;
const ANSWERING = 1100;

const reveal =
  "transition-[opacity,translate] duration-(--duration-slow) ease-expo motion-reduce:transition-none " +
  "data-[shown=false]:invisible data-[shown=false]:translate-y-3 data-[shown=false]:opacity-0";

function Building() {
  return (
    <div aria-busy="true" className="grid gap-3">
      <Skeleton shape="title" width="45%" />
      <div className="grid grid-cols-2 gap-3">
        <Skeleton shape="block" height={96} />
        <Skeleton shape="block" height={96} />
      </div>
      <Skeleton shape="block" height={168} />
    </div>
  );
}

/** An assistant at work: a request, what it asks the server, and the page growing beside it. */
export function Replay() {
  const [value, setValue] = useState(RUNS[0].value);
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);
  const [view, setView] = useState<(typeof VIEWS)[number]["value"]>("page");
  const boxRef = useRef<HTMLDivElement>(null);

  const run = RUNS.find((r) => r.value === value) ?? RUNS[0];
  // Step 1 sends the request's first question; each step after that brings an answer and the next question.
  const last = run.calls.length + 1;
  const done = step >= last;

  useEffect(() => {
    if (!boxRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setStarted(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || done) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setStep(step + 1), still ? 0 : step === 0 ? READING : ANSWERING);
    return () => clearTimeout(timer);
  }, [started, done, step, value]);

  const play = (next: string) => {
    setValue(next);
    setStep(0);
    setView("page");
    setStarted(true);
  };

  return (
    <BentoSection
      id="watch"
      title="Watch it work"
      description="A replay: pick a request and see what the assistant looks up before it writes the page. The page is real, so use it."
      end={
        <div className="flex items-center gap-2">
          <SegmentedControl
            aria-label="Request"
            options={RUNS.map(({ value, label }) => ({ value, label }))}
            value={value}
            onChange={play}
          />
          <IconButton
            variant="soft"
            icon={<RotateCcw />}
            aria-label="Play again"
            onClick={() => play(value)}
          />
        </div>
      }
    >
      <div ref={boxRef} className="grid grid-cols-1 gap-(--gap-bento) @min-[46rem]:grid-cols-2">
        <Tile tone="ink" className="justify-between gap-8 @min-[46rem]:min-h-[34.5rem]">
          <div className="flex flex-col gap-6">
            <p
              key={run.value}
              className="ms-auto max-w-[24rem] animate-rise-in rounded-[1.25rem] rounded-ee-sm bg-brand px-4 py-3 text-body-lg text-on-brand"
            >
              {run.request}
            </p>
            <ol className="flex flex-col gap-5">
              {run.calls.map(({ tool, asks, gets }, index) => {
                const answered = step > index + 1;
                return (
                  <li key={tool} data-shown={step > index} className={`flex gap-3 ${reveal}`}>
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-(--duration-base) ${
                        answered ? "bg-accent text-on-accent" : ""
                      }`}
                    >
                      {answered ? (
                        <Check aria-hidden className="size-4 animate-badge-pop" />
                      ) : (
                        <Spinner size="sm" />
                      )}
                    </span>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span dir="ltr" className="self-start font-mono text-code">
                        {tool}
                      </span>
                      <span className="text-body-sm opacity-70">{asks}</span>
                      <span data-shown={answered} className={`text-body ${reveal}`}>
                        {gets}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <div data-shown={done} className={`flex flex-wrap items-center justify-between gap-3 ${reveal}`}>
            <span role="status" className="text-label">
              {done ? "Done. Nothing was guessed." : ""}
            </span>
            <SlideToggle aria-label="What to show" options={VIEWS} value={view} onValueChange={setView} />
          </div>
        </Tile>
        {done && view === "code" ? (
          <div className="min-w-0 nests nests-tile rounded-tile bg-tile p-(--pad-tile)">
            <CodeBlock language="tsx" label={`src/pages/${run.file}`} code={run.code.trim()} />
          </div>
        ) : (
          <PanelWindow path={run.path} nav={run.nav} className="min-h-[34.5rem]">
            {done ? (
              <div
                key={run.value}
                className={`grid animate-rise-in grid-cols-1 gap-3 ${run.nav ? "" : "justify-items-center"}`}
              >
                <run.Page />
              </div>
            ) : (
              <Building />
            )}
          </PanelWindow>
        )}
      </div>
    </BentoSection>
  );
}
