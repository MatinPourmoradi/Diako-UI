import { useId, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    dirtyLabel: "Unsaved changes",
  },
  fa: {
    dirtyLabel: "تغییرات ذخیره نشده",
  },
};

export interface FormSectionProps {
  title: string;
  description?: ReactNode;
  /** The fields; spaced 20px apart. */
  children: ReactNode;
  className?: string;
}

/**
 * A settings-page block: title and description in a 1fr column at inline-start, fields in a 2fr column,
 * closed by a hairline. Stacks below md. A region labelled by its title; end the page with FormActions.
 */
export function FormSection({ title, description, children, className }: FormSectionProps) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "grid gap-4 border-b border-subtle py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8",
        className,
      )}
    >
      <div>
        <h3 id={titleId} className="m-0 text-h4 text-primary">
          {title}
        </h3>
        {description && <p className="mt-1 mb-0 text-body-sm text-muted">{description}</p>}
      </div>
      <div className="grid min-w-0 gap-5">{children}</div>
    </section>
  );
}

export interface FormActionsProps {
  /** Cancel / secondary actions first, the confirming action last (reading order). */
  children: ReactNode;
  /** Stick to the bottom of the viewport while the form is dirty, with dirtyLabel at inline-start. */
  sticky?: boolean;
  dirtyLabel?: string;
  className?: string;
}

/** The single row of form buttons at inline-end. While dirty it sticks to the viewport bottom. */
export function FormActions({ children, sticky = false, dirtyLabel, className }: FormActionsProps) {
  const texts = useText(TEXT);
  dirtyLabel ??= texts.dirtyLabel;
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-end gap-(--gap-inline) pt-6",
        sticky &&
          "sticky bottom-0 z-(--z-sticky) -mx-4 border-t border-subtle bg-surface/90 px-4 pb-4 pt-4 backdrop-blur-sm",
        className,
      )}
    >
      {sticky && (
        <span role="status" className="me-auto text-body-sm text-secondary">
          {dirtyLabel}
        </span>
      )}
      {children}
    </div>
  );
}
