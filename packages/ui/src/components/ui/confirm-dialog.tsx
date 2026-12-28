import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Dialog } from "@base-ui/react/dialog";
import { useId, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Button } from "./button.tsx";
import { Input } from "./input.tsx";
import { backdropClass, surfaceClass } from "./overlay.tsx";
import { DangerIcon, InfoIcon, WarningIcon } from "./status-icons.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    cancelLabel: "Cancel",
    confirm: (phrase: string) => `Type “${phrase}” to confirm`,
  },
  fa: {
    cancelLabel: "انصراف",
    confirm: (phrase: string) => `برای تأیید، «${phrase}» را بنویسید`,
  },
};

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tone?: "danger" | "warning" | "brand";
  /** Replaces the tone's icon. */
  icon?: ReactNode;
  /** Names the object and count: "Delete 3 invoices?" */
  title: string;
  description?: ReactNode;
  /** Repeats the verb: "Delete", not "OK". */
  confirmLabel: string;
  cancelLabel?: string;
  /** A promise keeps the dialog open with a loading confirm until it settles; it closes on success. */
  onConfirm: () => void | Promise<void>;
  /** Require typing this text to enable confirm. */
  confirmText?: string;
  /** Label of the typing field. Default: Type “{confirmText}” to confirm. */
  confirmTextLabel?: string;
}

const TONE = {
  danger: { disc: "bg-danger-subtle text-danger-ink", Icon: DangerIcon, button: "danger" },
  warning: { disc: "bg-warning-subtle text-warning-ink", Icon: WarningIcon, button: "primary" },
  brand: { disc: "bg-brand-subtle text-brand-ink", Icon: InfoIcon, button: "brand" },
} as const;

/** AlertDialog without the page lock: the same parts, still closed only by a choice or Escape. */
function RegionRoot(props: { open: boolean; onOpenChange: (open: boolean) => void; children: ReactNode }) {
  return <Dialog.Root modal={false} disablePointerDismissal {...props} />;
}

/**
 * Confirms a destructive or high-risk action (Base UI AlertDialog). Focus starts on Cancel; cancel comes first
 * and confirm last in reading order. While onConfirm runs the dialog cannot be dismissed.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  tone = "danger",
  icon,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  confirmText,
  confirmTextLabel,
}: ConfirmDialogProps) {
  const texts = useText(TEXT);
  cancelLabel ??= texts.cancelLabel;
  const container = useOverlayContainer();
  // An alert dialog always locks the page; inside a container only the container is covered.
  const Root = container ? RegionRoot : AlertDialog.Root;
  const [busy, setBusy] = useState(false);
  const [typed, setTyped] = useState("");
  const cancelRef = useRef<HTMLButtonElement>(null);
  const fieldId = useId();
  const { disc, Icon, button } = TONE[tone];
  const locked = confirmText !== undefined && typed !== confirmText;

  const change = (next: boolean) => {
    if (busy) return;
    if (!next) setTyped("");
    onOpenChange(next);
  };

  const confirm = async () => {
    setBusy(true);
    try {
      await onConfirm();
      setBusy(false);
      setTyped("");
      onOpenChange(false);
    } catch {
      setBusy(false);
    }
  };

  return (
    <Root open={open} onOpenChange={change}>
      <AlertDialog.Portal container={container}>
        <AlertDialog.Backdrop className={backdropClass} />
        <AlertDialog.Popup
          role="alertdialog"
          initialFocus={cancelRef}
          className={cn(
            surfaceClass,
            "fixed inset-0 z-(--z-modal) m-auto grid h-fit w-[calc(100%-2*var(--space-6))] max-w-100 justify-items-center gap-3",
            "px-(--pad-overlay) pt-8 pb-(--pad-overlay) text-center",
            "origin-center transition-[opacity,scale] duration-(--duration-slow) ease-enter",
            "data-starting-style:scale-96 data-starting-style:opacity-0",
            "data-ending-style:scale-96 data-ending-style:opacity-0 data-ending-style:duration-(--duration-base) data-ending-style:ease-exit",
          )}
        >
          <span
            aria-hidden
            className={cn("grid size-14 place-items-center rounded-full [&_svg]:size-(--icon-lg)", disc)}
          >
            {icon ?? <Icon />}
          </span>
          <AlertDialog.Title className="text-h3 text-primary">{title}</AlertDialog.Title>
          {description && (
            <AlertDialog.Description className="text-body-sm text-secondary">
              {description}
            </AlertDialog.Description>
          )}
          {confirmText !== undefined && (
            <div className="flex w-full flex-col gap-2 text-start">
              <label htmlFor={fieldId} className="text-label text-field-label">
                {confirmTextLabel ?? texts.confirm(confirmText)}
              </label>
              <Input
                id={fieldId}
                value={typed}
                onChange={(event) => setTyped(event.target.value)}
                autoComplete="off"
                spellCheck={false}
                disabled={busy}
              />
            </div>
          )}
          <div className="mt-3 grid w-full grid-cols-2 gap-2">
            <AlertDialog.Close render={<Button ref={cancelRef} variant="secondary" disabled={busy} />}>
              {cancelLabel}
            </AlertDialog.Close>
            <Button variant={button} loading={busy} disabled={locked} onClick={() => void confirm()}>
              {confirmLabel}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </Root>
  );
}
