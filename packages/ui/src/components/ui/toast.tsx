import { Toast as BaseToast } from "@base-ui/react/toast";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Spinner } from "./spinner.tsx";
import { CloseIcon } from "./status-icons.tsx";
import { useOverlayContainer } from "../../lib/overlay-container.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    dismissLabel: "Dismiss",
    ariaLabel: "Messages",
  },
  fa: {
    dismissLabel: "بستن",
    ariaLabel: "پیام‌ها",
  },
};

export interface ToastProps {
  title: string;
  description?: string;
  status?: "success" | "danger";
  /** One action at most, e.g. Undo. */
  action?: { label: string; onClick: () => void };
  /** ms before it leaves on its own; default 5000. The timer pauses while the region is hovered or focused. */
  duration?: number;
}

export interface ToastApi {
  /** Shows a toast and returns its id. At most `limit` are visible; older ones leave first. */
  show(toast: ToastProps): string;
  /** Updates a visible toast, e.g. "Exporting…" → "Export ready". */
  update(id: string, toast: Partial<ToastProps>): void;
  close(id: string): void;
  /** Shows a loading toast that turns into success or danger when the promise settles. */
  promise<T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string | ((value: T) => string);
      error: string | ((error: unknown) => string);
    },
  ): Promise<T>;
}

export type ToastPosition = "top-start" | "top" | "top-end" | "bottom-start" | "bottom" | "bottom-end";

export interface ToastRegionProps {
  /**
   * Where toasts stack. start / end are logical, so they swap sides in RTL. Default bottom-end
   * (bottom-right in LTR, bottom-left in RTL).
   */
  position?: ToastPosition;
  /** Visible toasts; default 3. */
  limit?: number;
  /** Name of each toast's close button. Default "Dismiss". */
  dismissLabel?: string;
  /** Name of the region for screen readers. Default "Messages". */
  "aria-label"?: string;
  /** The app; the region renders its toasts in a portal. */
  children: ReactNode;
}

const DEFAULT_DURATION = 5000;

/** Only the keys that were passed: an update merges them, and an explicit undefined would erase the rest. */
function toBaseOptions(toast: Partial<ToastProps>) {
  const { action } = toast;
  return {
    ...("title" in toast && { title: toast.title }),
    ...("description" in toast && { description: toast.description }),
    ...("status" in toast && { type: toast.status }),
    ...("duration" in toast && { timeout: toast.duration }),
    ...("action" in toast && {
      actionProps: action && { children: action.label, onClick: action.onClick },
    }),
  };
}

/** Shows, updates and closes toasts from anywhere inside a ToastRegion. */
export function useToast(): ToastApi {
  const manager = BaseToast.useToastManager();
  return {
    show: (toast) => manager.add(toBaseOptions(toast)),
    update: (id, toast) => manager.update(id, toBaseOptions(toast)),
    close: (id) => manager.close(id),
    promise: (promise, { loading, success, error }) =>
      manager.promise(promise, {
        loading: { title: loading, type: "loading" },
        success: (value) => ({
          title: typeof success === "function" ? success(value) : success,
          type: "success",
        }),
        // Base UI gives a rejected promise its own type, "error".
        error: (reason) => ({ title: typeof error === "function" ? error(reason) : error }),
      }),
  };
}

/** Edge: which way toasts enter and stack (the newest always sits nearest the edge). Align: across the edge. */
const EDGE = {
  top: { viewport: "top-(--space-6) flex-col", enter: "data-starting-style:-translate-y-(--travel-md)" },
  bottom: {
    viewport: "bottom-(--space-6) flex-col-reverse",
    enter: "data-starting-style:translate-y-(--travel-md)",
  },
} as const;
const ALIGN = {
  start: "inset-s-(--space-6) items-start",
  center: "inset-x-0 mx-auto items-center",
  end: "inset-e-(--space-6) items-end",
} as const;

function placement(position: ToastPosition) {
  const [edge, align = "center"] = position.split("-") as ["top" | "bottom", ("start" | "end")?];
  return { edge: EDGE[edge], align: ALIGN[align] };
}

function StatusMark({ type }: { type: string | undefined }) {
  if (type === "loading") return <Spinner aria-hidden className="shrink-0" />;
  if (type !== "success" && type !== "danger" && type !== "error") return null;
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-5 shrink-0 place-items-center rounded-full",
        type === "success" ? "bg-success text-on-success" : "bg-danger text-on-danger",
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        className="size-3"
      >
        <path d={type === "success" ? "m6 12.5 4 4 8-9" : "M8 8l8 8M16 8l-8 8"} />
      </svg>
    </span>
  );
}

function ToastList({ enter, dismissLabel }: { enter: string; dismissLabel: string }) {
  const { toasts, close } = BaseToast.useToastManager();
  return toasts.map((toast) => (
    <BaseToast.Root
      key={toast.id}
      toast={toast}
      className={cn(
        "pointer-events-auto flex w-max max-w-[min(28rem,calc(100vw-2*var(--space-6)))] items-center gap-3 rounded-full",
        "bg-toast py-2 ps-4 pe-2 text-on-toast shadow-popover",
        "transition-[opacity,translate] duration-(--duration-base) ease-enter",
        "data-starting-style:opacity-0",
        enter,
        "data-ending-style:opacity-0 data-ending-style:duration-(--duration-fast) data-ending-style:ease-exit",
      )}
    >
      <StatusMark type={toast.type} />
      <BaseToast.Content className="flex min-w-0 flex-col py-0.5">
        <BaseToast.Title className="text-label" />
        <BaseToast.Description className="text-caption opacity-72" />
      </BaseToast.Content>
      <BaseToast.Action
        // Taking the action settles the toast, so it leaves at once.
        onClick={() => close(toast.id)}
        className="h-(--control-sm) shrink-0 cursor-pointer rounded-full bg-current/15 px-3 text-label-sm transition-colors duration-(--duration-fast) hover:bg-current/25 focus-visible:shadow-focus focus-visible:outline-none"
      />
      <BaseToast.Close
        aria-label={dismissLabel}
        className="grid size-(--control-sm) shrink-0 cursor-pointer place-items-center rounded-full opacity-72 transition-[opacity,background-color] duration-(--duration-fast) hover:bg-current/15 hover:opacity-100 focus-visible:shadow-focus focus-visible:outline-none"
      >
        <CloseIcon className="size-(--icon-sm)" />
      </BaseToast.Close>
    </BaseToast.Root>
  ));
}

/**
 * Place once around the app. Toasts are ink pills that enter from the chosen edge (bottom inline-end by
 * default), the newest nearest the edge. They leave on their own after 5s, paused while hovered or focused,
 * and stack at most three.
 */
export function ToastRegion({
  position = "bottom-end",
  limit = 3,
  dismissLabel,
  "aria-label": ariaLabel,
  children,
}: ToastRegionProps) {
  const texts = useText(TEXT);
  dismissLabel ??= texts.dismissLabel;
  ariaLabel ??= texts.ariaLabel;
  const container = useOverlayContainer();
  const { edge, align } = placement(position);
  return (
    <BaseToast.Provider timeout={DEFAULT_DURATION} limit={limit}>
      {children}
      <BaseToast.Portal container={container}>
        <BaseToast.Viewport
          aria-label={ariaLabel}
          className={cn(
            "pointer-events-none fixed z-(--z-toast) flex w-max gap-2 outline-none",
            edge.viewport,
            align,
          )}
        >
          <ToastList enter={edge.enter} dismissLabel={dismissLabel} />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}
