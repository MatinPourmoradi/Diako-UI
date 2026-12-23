import type { ReactNode } from "react";

interface DocSectionProps {
  title: string;
  /** Anchor id for links and the "On this page" list. Defaults to the title in kebab-case. */
  id?: string;
  description?: ReactNode;
  children: ReactNode;
}

const toSectionId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * One tile of a docs page. Every section is a link target: DocPage lists it in its Anchor, and it can take
 * focus (tabindex -1) when the Anchor jumps to it.
 */
export function DocSection({ title, id = toSectionId(title), description, children }: DocSectionProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      data-doc-section={title}
      aria-labelledby={`${id}-title`}
      className="flex min-w-0 scroll-mt-(--gap-bento) flex-col gap-(--gap-stack) nests nests-tile rounded-tile bg-tile p-(--pad-tile) outline-none focus-visible:shadow-focus"
    >
      <header className="flex flex-col gap-1">
        <h2 id={`${id}-title`} className="text-h3 text-primary">
          {title}
        </h2>
        {description && <p className="text-body-sm text-muted">{description}</p>}
      </header>
      {children}
    </section>
  );
}
