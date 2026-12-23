import { copyText } from "diakokit";
import { Check } from "lucide-react";
import { useContext, useEffect, useState, type ComponentProps, type ReactNode } from "react";
import type { Colour } from "./colours.ts";
import { NamingContext } from "./naming.ts";

interface CopyColourProps extends Omit<ComponentProps<"button">, "children" | "color"> {
  colour: Colour;
  children: (name: string, copied: boolean) => ReactNode;
}

/** Any drawing of a colour as a button that copies its name. */
export function CopyColour({ colour, children, className = "", ...props }: CopyColourProps) {
  const naming = useContext(NamingContext);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1400);
    return () => clearTimeout(timer);
  }, [copied]);
  const name = naming === "class" ? colour.className : `--${colour.name}`;
  return (
    <button
      type="button"
      title={`Copy ${name}`}
      aria-label={copied ? `${name} copied` : `Copy ${name}`}
      onClick={() =>
        void copyText(naming === "class" ? name : `var(${name})`).then(
          () => setCopied(true),
          () => undefined,
        )
      }
      className={`min-w-0 cursor-pointer outline-none focus-visible:shadow-focus ${className}`}
      {...props}
    >
      {children(name, copied)}
    </button>
  );
}

const nameClass = "min-w-0 truncate font-mono text-code";

/** A dot and a name: for the many colours that belong to one part. */
export function ColourRow({ colour }: { colour: Colour }) {
  return (
    <CopyColour
      colour={colour}
      className="group/row flex h-9 w-full items-center gap-3 rounded-control px-2 text-start transition-colors duration-(--duration-fast) hover:bg-hover"
    >
      {(name, copied) => (
        <>
          <span
            className="grid size-6 shrink-0 place-items-center rounded-full border border-default transition-transform duration-(--duration-fast) group-hover/row:scale-115"
            style={{ background: `var(--${colour.name})` }}
          />
          <span dir="ltr" className={`${nameClass} text-secondary group-hover/row:text-primary`}>
            {name}
          </span>
          {copied && <Check aria-hidden className="ms-auto size-4 shrink-0 text-success-ink" />}
        </>
      )}
    </CopyColour>
  );
}

export function ColourRows({ colours }: { colours: readonly Colour[] }) {
  return (
    <ul className="-mx-2 flex flex-col">
      {colours.map((colour) => (
        <li key={colour.name}>
          <ColourRow colour={colour} />
        </li>
      ))}
    </ul>
  );
}

/** A large field of the colour with its name below: for surfaces, where neighbours are hard to tell apart. */
export function ColourBlock({ colour }: { colour: Colour }) {
  return (
    <CopyColour colour={colour} className="group/block flex w-full flex-col gap-2 rounded-card text-start">
      {(name, copied) => (
        <>
          <span
            className="grid h-24 w-full place-items-center rounded-card border border-default transition-transform duration-(--duration-base) ease-spring group-hover/block:-translate-y-1"
            style={{ background: `var(--${colour.name})` }}
          >
            {copied && <Copied />}
          </span>
          <span dir="ltr" className={`${nameClass} w-full px-1 text-secondary`}>
            {name}
          </span>
        </>
      )}
    </CopyColour>
  );
}

export function Copied() {
  return (
    <span className="grid size-7 animate-badge-pop place-items-center rounded-full bg-inverse text-on-inverse">
      <Check aria-hidden className="size-4" />
    </span>
  );
}
