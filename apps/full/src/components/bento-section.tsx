import type { ReactNode } from "react";

interface BentoSectionProps {
  id: string;
  title: string;
  description?: ReactNode;
  /** Controls at inline-end of the heading. */
  end?: ReactNode;
  children: ReactNode;
}

/** A section whose content is tiles of its own: the heading sits on the page. DocPage lists it like a DocSection. */
export function BentoSection({ id, title, description, end, children }: BentoSectionProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      data-doc-section={title}
      aria-labelledby={`${id}-title`}
      className="@container flex min-w-0 scroll-mt-(--gap-bento) flex-col gap-(--gap-bento) outline-none"
    >
      <header className="flex flex-wrap items-end justify-between gap-4 px-(--pad-tile) pt-8 pb-2">
        <div className="flex max-w-prose min-w-0 flex-col gap-1">
          <h2 id={`${id}-title`} className="text-h2 text-primary">
            {title}
          </h2>
          {description && <p className="text-body text-secondary">{description}</p>}
        </div>
        {end}
      </header>
      {children}
    </section>
  );
}
