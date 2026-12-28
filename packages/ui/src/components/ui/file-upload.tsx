import { useId, useState, type ReactElement, type DragEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { useLocale, useText } from "../../lib/diako-provider.tsx";
import { buttonVariants } from "./button.tsx";
import { FilePreview, FileThumb, useObjectUrl, type FilePreviewProps } from "./file-preview.tsx";
import { formatFileSize } from "./file-size.ts";
import { IconButton } from "./icon-button.tsx";
import { Modal } from "./modal.tsx";
import { Progress } from "./progress.tsx";
import { CloseIcon } from "./status-icons.tsx";

const TEXT = {
  en: {
    upload: "Upload file",
    drop: "Drop files here or",
    browse: "browse",
    failed: "Upload failed",
    uploading: (name: string) => `Uploading ${name}`,
    preview: (name: string) => `Preview ${name}`,
    retry: (name: string) => `Retry ${name}`,
    remove: (name: string) => `Remove ${name}`,
  },
  fa: {
    upload: "بارگذاری فایل",
    drop: "فایل‌ها را اینجا رها کنید یا",
    browse: "انتخاب کنید",
    failed: "بارگذاری ناموفق بود",
    uploading: (name: string) => `در حال بارگذاری ${name}`,
    preview: (name: string) => `پیش‌نمایش ${name}`,
    retry: (name: string) => `تلاش دوباره برای ${name}`,
    remove: (name: string) => `حذف ${name}`,
  },
};

export interface FileRejection {
  file: File;
  reason: "type" | "size";
}

export interface FileUploadProps {
  /** Same syntax as the input's accept: ".csv,.xlsx", "image/*". Files that don't match are rejected. */
  accept?: string;
  maxSizeMb?: number;
  multiple?: boolean;
  /** Accepted files (type and size checked). */
  onFiles: (files: File[]) => void;
  /** Files that failed accept or maxSizeMb, so you can say why. */
  onReject?: (rejections: FileRejection[]) => void;
  /** The main line. Default "Drop files here or browse". */
  label?: ReactNode;
  /** Accepted types and size limit, e.g. "CSV or XLSX, up to 10 MB". Always state them. */
  hint?: string;
  /** dropzone (default) or a compact Button that opens the file dialog. */
  variant?: "dropzone" | "button";
  disabled?: boolean;
  name?: string;
  className?: string;
}

const UploadIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" />
  </svg>
);

function matchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept.split(",").some((raw) => {
    const rule = raw.trim().toLowerCase();
    if (!rule) return false;
    if (rule.startsWith(".")) return name.endsWith(rule);
    if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

/**
 * A dashed dropzone (or a Button) for a real file input: click, Enter or Space opens the dialog, and files
 * can be dropped. Files are checked against accept and maxSizeMb; accepted ones go to onFiles, the rest to
 * onReject. Show the results as FileItem rows.
 */
export function FileUpload({
  accept,
  maxSizeMb,
  multiple = false,
  onFiles,
  onReject,
  label,
  hint,
  variant = "dropzone",
  disabled = false,
  name,
  className,
}: FileUploadProps) {
  const texts = useText(TEXT);
  const inputId = useId();
  const hintId = useId();
  const [drag, setDrag] = useState(false);

  const take = (list: FileList | null) => {
    const files = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
    const accepted: File[] = [];
    const rejected: FileRejection[] = [];
    for (const file of files) {
      if (!matchesAccept(file, accept)) rejected.push({ file, reason: "type" });
      else if (maxSizeMb !== undefined && file.size > maxSizeMb * 1024 * 1024)
        rejected.push({ file, reason: "size" });
      else accepted.push(file);
    }
    if (accepted.length) onFiles(accepted);
    if (rejected.length) onReject?.(rejected);
  };

  const dragProps = disabled
    ? {}
    : {
        onDragEnter: (event: DragEvent) => {
          event.preventDefault();
          setDrag(true);
        },
        onDragOver: (event: DragEvent) => event.preventDefault(),
        onDragLeave: (event: DragEvent) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDrag(false);
        },
        onDrop: (event: DragEvent) => {
          event.preventDefault();
          setDrag(false);
          take(event.dataTransfer.files);
        },
      };

  const input = (
    <input
      id={inputId}
      type="file"
      name={name}
      accept={accept}
      multiple={multiple}
      disabled={disabled}
      aria-describedby={hint ? hintId : undefined}
      onChange={(event) => {
        take(event.target.files);
        event.target.value = "";
      }}
      className="peer sr-only"
    />
  );

  if (variant === "button") {
    return (
      <span className={cn("inline-grid justify-items-start gap-1.5", className)}>
        {input}
        <label
          htmlFor={inputId}
          className={cn(
            buttonVariants({ variant: "secondary" }),
            "cursor-pointer peer-focus-visible:shadow-focus peer-disabled:pointer-events-none peer-disabled:opacity-(--opacity-disabled)",
          )}
        >
          <UploadIcon />
          {label ?? texts.upload}
        </label>
        {hint && (
          <span id={hintId} className="text-caption text-muted">
            {hint}
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={cn("grid", className)} {...dragProps}>
      {input}
      <label
        htmlFor={inputId}
        data-drag={drag ? "true" : undefined}
        className={cn(
          "grid cursor-pointer justify-items-center gap-2 rounded-[var(--radius-box,var(--radius-field-area))] border-(length:--border-dashed) border-dashed border-strong bg-field px-6 py-8",
          "text-center text-body-sm text-secondary transition-[border-color,background-color,color] duration-(--duration-fast)",
          "hover:border-field-line-hover peer-focus-visible:shadow-focus",
          "data-drag:border-solid data-drag:border-brand data-drag:bg-brand-subtle data-drag:text-primary",
          "peer-disabled:cursor-not-allowed peer-disabled:opacity-(--opacity-disabled) peer-disabled:hover:border-strong",
        )}
      >
        <span className="inline-grid size-10 place-items-center rounded-full bg-sunken text-secondary [&_svg]:size-(--icon-md)">
          <UploadIcon />
        </span>
        <span>
          {label ?? (
            <>
              {texts.drop}{" "}
              <span className="font-semibold text-brand-ink underline underline-offset-3">
                {texts.browse}
              </span>
            </>
          )}
        </span>
        {hint && (
          <small id={hintId} className="text-caption text-muted">
            {hint}
          </small>
        )}
      </label>
    </span>
  );
}

export interface FileItemProps {
  /** The file name; keeps its own direction (dir="auto"). */
  name: string;
  /** "2.4 MB · CSV"; replaced by Progress while uploading and by the error while failed. */
  meta?: string;
  /** Bytes: shown as a locale-formatted size when meta is not given. */
  size?: number;
  state?: "uploading" | "done" | "error";
  /** 0–100 while uploading; null for unknown. */
  progress?: number | null;
  /** The reason, as text (never colour alone). */
  error?: string;
  onRemove?: () => void;
  onRetry?: () => void;
  /** The File itself: the row shows a thumbnail (image, video frame) or a tinted icon by kind, and a Preview button. */
  file?: File;
  /** A remote image or video URL for the thumbnail, when there is no local File. */
  src?: string;
  /** Replaces the automatic thumbnail. */
  icon?: ReactNode;
  previewLabel?: string;
  removeLabel?: string;
  retryLabel?: string;
  /** Name of the progress bar. Default "Uploading <name>". */
  uploadingLabel?: string;
  /** Labels for the FilePreview that the Preview button opens. */
  previewProps?: Omit<FilePreviewProps, "file">;
  className?: string;
}

const EyeIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const RetryIcon = () => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5" />
  </svg>
);

/** One file row: icon, name, then meta, a Progress bar or the error; retry and remove at inline-end. */
export function FileItem({
  name,
  meta,
  size,
  state = "done",
  progress = null,
  error,
  onRemove,
  onRetry,
  file,
  src,
  icon,
  previewLabel,
  removeLabel,
  retryLabel,
  uploadingLabel,
  previewProps,
  className,
}: FileItemProps) {
  const texts = useText(TEXT);
  const locale = useLocale();
  const bytes = size ?? file?.size;
  const details = meta ?? (bytes !== undefined ? formatFileSize(bytes, locale) : undefined);
  const objectUrl = useObjectUrl(file);
  const [open, setOpen] = useState(false);
  const canPreview = !!file && state === "done";
  const thumb: ReactElement = icon ? (
    <span className="inline-grid size-10 shrink-0 place-items-center rounded-full bg-sunken text-secondary [&_svg]:size-(--icon-md)">
      {icon}
    </span>
  ) : (
    <FileThumb
      name={name}
      type={file?.type}
      src={src ?? objectUrl}
      className={cn("rounded-box", state === "error" && "grayscale")}
    />
  );
  return (
    <div
      data-status={state}
      className={cn(
        "nests flex items-center gap-3 rounded-card border border-card-line bg-card p-3 [--corner:var(--radius-card)] [--inset:0.75rem]",
        state === "error" && "border-danger-ink",
        className,
      )}
    >
      {canPreview ? (
        // Mouse shortcut to the Preview button; keyboard users reach that button instead.
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={() => setOpen(true)}
          className="shrink-0 cursor-zoom-in rounded-box"
        >
          {thumb}
        </button>
      ) : (
        thumb
      )}
      <div className="grid min-w-0 flex-1 gap-1 text-body-sm">
        {/* The name reads its own way, but starts at the same edge as the line under it. */}
        <span dir="auto" className="max-w-full justify-self-start truncate font-medium text-primary">
          {name}
        </span>
        {state === "uploading" ? (
          <Progress value={progress} aria-label={uploadingLabel ?? texts.uploading(name)} />
        ) : state === "error" ? (
          <span className="text-caption text-danger-ink">{error ?? texts.failed}</span>
        ) : (
          details && <span className="text-caption text-muted">{details}</span>
        )}
      </div>
      {canPreview && (
        <IconButton
          size="sm"
          variant="ghost"
          icon={<EyeIcon />}
          aria-label={previewLabel ?? texts.preview(name)}
          onClick={() => setOpen(true)}
        />
      )}
      {state === "error" && onRetry && (
        <IconButton
          size="sm"
          variant="ghost"
          icon={<RetryIcon />}
          aria-label={retryLabel ?? texts.retry(name)}
          onClick={onRetry}
        />
      )}
      {onRemove && (
        <IconButton
          size="sm"
          variant="ghost"
          icon={<CloseIcon />}
          aria-label={removeLabel ?? texts.remove(name)}
          onClick={onRemove}
        />
      )}
      {file && (
        <Modal open={open} onOpenChange={setOpen} title={name} size="xl">
          {open && <FilePreview {...previewProps} file={file} />}
        </Modal>
      )}
    </div>
  );
}
