import type { ReactNode } from "react";

interface PageHeaderProps {
  overline?: string;
  title: string;
  description?: ReactNode;
  /** Badges or actions at inline-end. */
  end?: ReactNode;
}

/** Docs-site page title tile. Replaced by Diako's PageHeader once it is implemented. */
export function PageHeader({ overline, title, description, end }: PageHeaderProps) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4 rounded-tile bg-tile-quiet p-(--pad-tile)">
      <div className="flex min-w-0 flex-col gap-1">
        {overline && <p className="text-overline text-muted uppercase rtl:normal-case">{overline}</p>}
        <h1 className="text-h1 text-primary rtl:text-fa-h1">{title}</h1>
        {description && <p className="max-w-prose text-body-lg text-secondary">{description}</p>}
      </div>
      {end}
    </header>
  );
}
