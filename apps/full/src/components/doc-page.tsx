import { Anchor, type AnchorItem } from "diakokit";
import { ChevronDown } from "lucide-react";
import { useCallback, useId, useState, type ReactNode } from "react";

/** A section counts as current once it nears the floating header (px). */
const ANCHOR_OFFSET = 140;

/** Reads the page's DocSections, in document order, as Anchor items. */
function readSections(content: HTMLElement): AnchorItem[] {
  return [...content.querySelectorAll<HTMLElement>("[data-doc-section]")].map((section) => ({
    id: section.id,
    label: section.dataset.docSection ?? section.id,
  }));
}

/** Below xl: the same Anchor in a collapsible tile above the content. */
function CompactAnchor({ items }: { items: AnchorItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className="rounded-tile bg-tile-quiet xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-2 rounded-tile px-(--pad-tile) py-3 text-label text-primary focus-visible:shadow-focus"
      >
        On this page
        <ChevronDown
          aria-hidden
          className={`size-(--icon-md) stroke-[1.5] transition-[rotate] duration-(--duration-base) ease-standard ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div id={panelId} className="px-(--pad-tile) pb-(--pad-tile)">
          <Anchor items={items} title="Sections" offset={ANCHOR_OFFSET} onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}

/**
 * Docs page frame: the header, then the content with an "On this page" Anchor built from its DocSections.
 * From xl the Anchor is a sticky rail at inline-end; below, a collapsible tile above the content.
 */
export function DocPage({ header, children }: { header: ReactNode; children: ReactNode }) {
  const [sections, setSections] = useState<AnchorItem[]>([]);
  const collectSections = useCallback((content: HTMLDivElement | null) => {
    if (content) setSections(readSections(content));
  }, []);

  const showAnchor = sections.length > 2;
  return (
    <div className="flex flex-col gap-(--gap-bento)">
      {header}
      <div className="grid grid-cols-1 items-start gap-(--gap-bento) xl:grid-cols-[minmax(0,1fr)_14rem]">
        <div ref={collectSections} className="flex min-w-0 flex-col gap-(--gap-bento)">
          {showAnchor && <CompactAnchor items={sections} />}
          {children}
        </div>
        {showAnchor && (
          <aside className="hidden rounded-tile bg-tile-quiet py-3 ps-(--pad-tile) pe-2 xl:sticky xl:top-(--site-sticky-top) xl:z-3 xl:flex xl:max-h-[calc(100dvh-var(--site-sticky-top)-var(--gap-bento))]">
            <div className="soft-y min-h-0 w-full overflow-y-auto py-2">
              <Anchor items={sections} offset={ANCHOR_OFFSET} />
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
