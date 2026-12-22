import { Chip, useReveal } from "diakokit";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { catalogGroups } from "../docs/catalog.ts";
import { spacedName } from "../lib/names.ts";

/** Every component by name; pick a family and the rest step back. */
export function ComponentIndex({ componentCount }: { componentCount: number }) {
  const [group, setGroup] = useState<string>();
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return (
    <section
      aria-labelledby="index-title"
      className="flex flex-col items-center gap-8 rounded-tile bg-tile px-(--pad-tile) py-20"
    >
      <h2 id="index-title" className="max-w-2xl text-center text-display-md text-balance text-primary">
        {componentCount} components, one family
      </h2>
      <div ref={ref} data-reveal="pending" className="flex flex-wrap justify-center gap-2">
        {catalogGroups.map(([name, entries]) => (
          <Chip
            key={name}
            selected={group === name}
            onClick={() => setGroup((current) => (current === name ? undefined : name))}
          >
            {`${name} ${entries.length}`}
          </Chip>
        ))}
      </div>
      <ul className="flex max-w-5xl flex-wrap justify-center gap-x-5 gap-y-2">
        {catalogGroups.flatMap(([name, entries]) =>
          entries.map((entry) => (
            <li
              key={entry.slug}
              className={
                "transition-opacity duration-(--duration-slow) focus-within:opacity-100 hover:opacity-100 " +
                (group && group !== name ? "opacity-20" : "")
              }
            >
              <Link
                to={`/components/${entry.slug}`}
                className="rounded-control text-h3 text-secondary transition-colors duration-(--duration-fast) outline-none hover:text-brand focus-visible:shadow-focus"
              >
                {spacedName(entry.name)}
              </Link>
            </li>
          )),
        )}
      </ul>
    </section>
  );
}
