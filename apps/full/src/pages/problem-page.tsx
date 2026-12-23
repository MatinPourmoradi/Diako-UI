import { Button, Tile } from "diakokit";
import { ArrowRight, RotateCw } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { catalogItems } from "../docs/catalog.ts";
import { spacedName } from "../lib/names.ts";
import { closest, messageOf, type Problem } from "../lib/problem.ts";
import { useHydrated } from "../lib/use-hydrated.ts";
import { REPO_URL, SITE_NAME } from "../site.ts";

const TEXT: Record<Problem, { code: string; title: string; text: string }> = {
  missing: {
    code: "404",
    title: "Page not found",
    text: "The address may be mistyped, or the page has moved.",
  },
  broken: {
    code: "500",
    title: "This page broke",
    text: "It is our fault, not yours. Trying again often helps. If it does not, tell us and we will fix it.",
  },
  offline: {
    code: "OFF",
    title: "You are offline",
    text: "This page needs a connection. It opens by itself when you are connected again.",
  },
  outdated: {
    code: "NEW",
    title: "The site has changed",
    text: "We published a new version while this page was open. Load it again to go on.",
  },
};

/** The three tiles of the mark, each with one character of the code. */
const SHAPES = [
  "rounded-tile bg-inverse text-on-inverse",
  "rounded-full bg-brand text-on-brand",
  "rounded-tile bg-accent text-on-accent",
];

/** `pop`: the tiles jump in. Not on the host's 404 page, which is on screen before React takes it over. */
function Code({ code, pop }: { code: string; pop: boolean }) {
  return (
    <div aria-hidden dir="ltr" className="grid grid-cols-3 gap-(--gap-bento)">
      {[...code].map((character, index) => (
        <div
          key={index}
          style={{ animationDelay: `${index * 80}ms` }}
          className={`group/code @container grid aspect-square place-items-center select-none ${pop ? "animate-badge-pop" : ""} ${SHAPES[index] ?? ""}`}
        >
          <span className="text-[52cqw] leading-none font-medium transition-[rotate,scale] duration-(--duration-slower) ease-spring group-hover/code:scale-115 group-hover/code:-rotate-12 motion-reduce:transition-none">
            {character}
          </span>
        </div>
      ))}
    </div>
  );
}

const PLACES = [
  { to: "/components", label: "Components" },
  { to: "/docs/start", label: "Getting started" },
  { to: "/docs/ai", label: "MCP Server" },
];

/** What the address was probably meant to be, or the main pages. */
function Ways() {
  const { pathname } = useLocation();
  // The host's 404 page is built once for every address, so the address is only known in the browser.
  const near = useHydrated() ? closest(pathname, catalogItems) : [];
  const links = near.length
    ? near.map(({ slug, name }) => ({ to: `/components/${slug}`, label: spacedName(name) }))
    : PLACES;
  return (
    <Tile className="gap-4">
      <h2 className="text-label text-muted">{near.length ? "Did you mean" : "Good places to go"}</h2>
      <ul className="-mx-3 flex flex-col">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              className="group/way flex items-center justify-between gap-4 rounded-item px-3 py-2 text-h3 text-primary outline-none hover:bg-hover focus-visible:shadow-focus"
            >
              {label}
              <ArrowRight
                aria-hidden
                className="size-5 text-muted transition-transform duration-(--duration-base) ease-spring group-hover/way:translate-x-1 rtl:-scale-x-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

const RELOADED = "diako-reloaded";

/** True the first time for an address, so a page that stays broken is not loaded over and over. */
function firstReload() {
  try {
    if (sessionStorage.getItem(RELOADED) === location.href) return false;
    sessionStorage.setItem(RELOADED, location.href);
    return true;
  } catch {
    // Storage is switched off: the visitor has the button.
    return false;
  }
}

/** Loads the page again by itself where that is the cure: back online, or once after a new release. */
function useRecovery(problem: Problem, open: () => void) {
  useEffect(() => {
    if (problem === "outdated" && firstReload()) location.reload();
    if (problem !== "offline") return;
    window.addEventListener("online", open);
    return () => window.removeEventListener("online", open);
  }, [problem, open]);
}

/** Opens a new issue with the page and the message filled in; the visitor sees it all before sending. */
const reportUrl = (pathname: string, error: unknown) =>
  `${REPO_URL}/issues/new?${new URLSearchParams({
    title: `The page ${pathname} broke`,
    body: `Page: ${pathname}\nMessage: ${messageOf(error)}\n\nWhat I did before it happened:\n`,
  })}`;

const reload = () => location.reload();

interface ProblemPageProps {
  problem: Problem;
  error?: unknown;
  /** Opens the page after all; loads the address again by default. */
  open?: () => void;
  /** Returns to the page the visitor came from, where that one is still there. */
  back?: () => void;
}

/** Every dead end of the site: what happened, in one glance, and the way on. */
export function ProblemPage({ problem, error, open = reload, back }: ProblemPageProps) {
  const { pathname } = useLocation();
  const { code, title, text } = TEXT[problem];
  useRecovery(problem, open);

  const home = (
    <Button variant={problem === "missing" ? "primary" : "secondary"} render={<Link to="/" />}>
      Go to the home page
    </Button>
  );
  const actions: ReactNode =
    problem === "offline" && back ? (
      <Button onClick={back}>Back to where I was</Button>
    ) : problem === "missing" ? (
      home
    ) : (
      <>
        <Button leadingIcon={<RotateCw />} onClick={open}>
          Try again
        </Button>
        {home}
        {problem === "broken" && (
          <Button
            variant="ghost"
            render={<a href={reportUrl(pathname, error)} target="_blank" rel="noreferrer" />}
          >
            Report it
          </Button>
        )}
      </>
    );

  return (
    <main className="mx-auto grid w-full max-w-4xl gap-(--gap-bento) py-[clamp(0rem,6vh,4rem)]">
      <title>{`${title} | ${SITE_NAME}`}</title>
      <meta name="robots" content="noindex" />
      <Code code={code} pop={problem !== "missing"} />
      <div className={`grid gap-(--gap-bento) ${problem === "missing" ? "md:grid-cols-2" : ""}`}>
        <Tile className="justify-between gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-h1 text-primary">{title}</h1>
            <p className="max-w-prose text-body-lg text-secondary">{text}</p>
          </div>
          <div className="flex flex-wrap gap-2">{actions}</div>
        </Tile>
        {problem === "missing" && <Ways />}
      </div>
    </main>
  );
}
