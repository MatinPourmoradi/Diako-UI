import type { ComponentType, ReactElement, ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { IconButton } from "./icon-button.tsx";
import { CloseIcon } from "./status-icons.tsx";

/** The scrim behind Modal, ConfirmDialog and Drawer: fades in over duration-base. */
export const backdropClass = cn(
  "fixed inset-0 z-(--z-overlay) bg-overlay transition-opacity duration-(--duration-base) ease-standard",
  "data-starting-style:opacity-0 data-ending-style:opacity-0",
);

/** The floating surface every overlay shares. */
export const surfaceClass =
  "flex flex-col bg-overlay-surface text-primary shadow-overlay nests rounded-overlay outline-none [--corner:var(--radius-overlay)] [--inset:var(--pad-overlay)]";

type Part = ComponentType<{ className?: string; children?: ReactNode; render?: ReactElement }>;

interface OverlayHeaderProps {
  /** The primitive's Title, Description and Close parts (Dialog, AlertDialog or Drawer). */
  parts: { Title: Part; Description?: Part; Close: Part };
  title: string;
  description?: ReactNode;
  closeLabel: string;
  /** Leave out the close button. */
  hideClose?: boolean;
  className?: string;
}

/** Title and optional description at inline-start, the close button at inline-end. */
export function OverlayHeader({
  parts,
  title,
  description,
  closeLabel,
  hideClose = false,
  className,
}: OverlayHeaderProps) {
  const { Title, Description, Close } = parts;
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="flex min-w-0 flex-col gap-1">
        <Title className="text-h3 text-primary">{title}</Title>
        {description && Description && (
          <Description className="text-body-sm text-secondary">{description}</Description>
        )}
      </div>
      {!hideClose && (
        <Close
          render={<IconButton variant="ghost" size="sm" icon={<CloseIcon />} aria-label={closeLabel} />}
          className="-me-1.5 -mt-1 shrink-0"
        />
      )}
    </div>
  );
}

export const footerClass = "flex flex-wrap items-center justify-end gap-2";
