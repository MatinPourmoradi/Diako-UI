import { Button, CodeBlock, IconButton, Tile } from "diakokit";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router";
import { InlineMarkdown } from "../components/inline-markdown.tsx";
import { findEntry } from "../docs/catalog.ts";
import { installByExport } from "../docs/generated/install.generated.ts";
import { spacedName } from "../lib/names.ts";
import type { TileSpec } from "./tiles.tsx";

interface StageProps {
  title: string;
  onClose: () => void;
  onStep?: (by: 1 | -1) => void;
  aside: ReactNode;
  children: ReactNode;
}

/** An opened tile: it grows out of the plane, and what it holds now works. */
export function Stage({ title, onClose, onStep, aside, children }: StageProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return (
    <div className="fixed inset-0 z-(--z-sidebar) grid place-items-center overflow-y-auto p-(--gap-bento) sm:p-8">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close"
        onClick={onClose}
        className="fixed inset-0 cursor-default bg-overlay"
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onKeyDown={(event) => {
          // A component on the stage may use Escape itself (an open list, a lifted card).
          if (event.key === "Escape" && !event.defaultPrevented) onClose();
        }}
        className="stage relative grid w-full max-w-6xl grid-cols-1 gap-(--gap-bento) rounded-tile bg-canvas p-(--gap-bento) text-primary outline-none lg:grid-cols-[minmax(0,1fr)_22rem]"
      >
        <div className="flex min-h-80 min-w-0 flex-col justify-center lg:min-h-[34rem]">{children}</div>
        <Tile tone="quiet" className="gap-6 p-6">
          <div className="flex items-center gap-1">
            {onStep && (
              <>
                <IconButton
                  variant="ghost"
                  icon={<ArrowLeft className="rtl:-scale-x-100" />}
                  aria-label="Previous component"
                  onClick={() => onStep(-1)}
                />
                <IconButton
                  variant="ghost"
                  icon={<ArrowRight className="rtl:-scale-x-100" />}
                  aria-label="Next component"
                  onClick={() => onStep(1)}
                />
              </>
            )}
            <IconButton
              variant="ghost"
              icon={<X />}
              aria-label="Close"
              onClick={onClose}
              className="ms-auto"
            />
          </div>
          {aside}
        </Tile>
      </div>
    </div>
  );
}

export function ComponentAside({ spec }: { spec: Pick<TileSpec, "slug" | "name"> }) {
  const entry = findEntry(spec.slug);
  const module = installByExport[spec.name]?.items[0] ?? spec.slug;
  return (
    <>
      <div className="flex flex-col gap-3">
        <h2 className="text-h1">{spacedName(spec.name)}</h2>
        {entry && (
          <p className="text-body text-secondary">
            <InlineMarkdown text={entry.summary} />
          </p>
        )}
      </div>
      <CodeBlock
        wrap
        language="tsx"
        aria-label="Import"
        code={`import { ${spec.name} } from "diakokit/${module}";`}
      />
      <Button block className="mt-auto" render={<Link to={`/components/${spec.slug}`} />}>
        Examples and props
      </Button>
    </>
  );
}
