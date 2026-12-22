import { Tile, TileLabel, type TileProps } from "diakokit";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

interface ShowcaseTileProps extends Omit<TileProps, "title"> {
  /** Left out when the component brings its own heading. */
  title?: string;
  /** The component on show; links to its docs page. */
  component: { name: string; slug: string };
  end?: ReactNode;
}

/** A tile of the wall: a real component at work, and a way to its docs page. */
export function ShowcaseTile({ title, component, end, children, ...props }: ShowcaseTileProps) {
  return (
    <Tile {...props}>
      {title && (
        <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <h3 className="text-label-lg">{title}</h3>
          {end}
        </div>
      )}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-evenly gap-4">{children}</div>
      <Link
        to={`/components/${component.slug}`}
        className="group/link inline-flex items-center gap-1 self-start rounded-control outline-none focus-visible:shadow-focus"
      >
        <TileLabel className="transition-colors duration-(--duration-fast) group-hover/link:text-current">
          {component.name}
        </TileLabel>
        <ArrowUpRight
          aria-hidden
          className="size-3.5 text-(--tile-label,var(--text-muted)) transition-[translate] duration-(--duration-base) ease-expo group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 rtl:-scale-x-100"
        />
      </Link>
    </Tile>
  );
}
