import { useEffect, useMemo, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import {
  extension,
  fileKind,
  readCsvHead,
  readTextHead,
  readZipEntries,
  zipTree,
  type FileKind,
  type ZipNode,
} from "../../lib/file-preview.ts";
import { formatNumber } from "../../lib/format.ts";
import { useLocale, useText, type Locale } from "../../lib/diako-provider.tsx";
import { formatFileSize } from "./file-size.ts";
import { Spinner } from "./spinner.tsx";

const TEXT = {
  en: {
    zipCountLabel: (files: number, folders: number) => `${files} files in ${folders} folders`,
    unsupportedLabel: "No preview for this file type. Download it to open it.",
  },
  fa: {
    zipCountLabel: (files: number, folders: number) =>
      `${formatNumber(files, "fa")} فایل در ${formatNumber(folders, "fa")} پوشه`,
    unsupportedLabel: "این نوع فایل پیش‌نمایش ندارد. برای باز کردن، آن را دانلود کنید.",
  },
};

/** An object URL for a File, revoked when the file changes or the component unmounts. */
export function useObjectUrl(file: Blob | null | undefined): string | undefined {
  const [entry, setEntry] = useState<{ file: Blob; url: string }>();
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    // Syncing with an external resource (the URL must be created and revoked with the effect's lifetime).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEntry({ file, url });
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return file && entry?.file === file ? entry.url : undefined;
}

const TONE: Record<FileKind, string> = {
  image: "bg-info-subtle text-info-ink",
  video: "bg-brand-subtle text-brand-ink",
  audio: "bg-brand-subtle text-brand-ink",
  pdf: "bg-danger-subtle text-danger-ink",
  csv: "bg-success-subtle text-success-ink",
  sheet: "bg-success-subtle text-success-ink",
  doc: "bg-info-subtle text-info-ink",
  text: "bg-sunken text-secondary",
  code: "bg-warning-subtle text-warning-ink",
  zip: "bg-warning-subtle text-warning-ink",
  other: "bg-sunken text-secondary",
};

const svg = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const PageIcon = () => (
  <svg {...svg}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
  </svg>
);
export const FolderIcon = ({ className }: { className?: string }) => (
  <svg {...svg} className={className}>
    <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
  </svg>
);
const PlayIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-3 fill-current">
    <path d="M8 5.5v13l10-6.5z" />
  </svg>
);
const WaveIcon = () => (
  <svg {...svg}>
    <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" />
  </svg>
);

export interface FileThumbProps {
  name: string;
  type?: string;
  /** Object URL or remote URL; images and videos then show their own content. */
  src?: string;
  /** 40px (rows) or 56px. */
  size?: "md" | "lg";
  className?: string;
}

/**
 * The leading visual of a file: the image itself, a video frame with ▶, or an icon tinted by kind with the
 * extension written under it (PDF, CSV, ZIP…). Decorative: the file name beside it carries the meaning.
 */
export function FileThumb({ name, type, src, size = "md", className }: FileThumbProps) {
  const kind = fileKind(name, type);
  const box = cn(
    "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-item",
    size === "lg" ? "size-14" : "size-10",
    className,
  );
  if (src && kind === "image") {
    return (
      <span aria-hidden className={cn(box, "bg-sunken")}>
        <img src={src} alt="" className="size-full object-cover" />
      </span>
    );
  }
  if (src && kind === "video") {
    return (
      <span aria-hidden className={cn(box, "bg-inverse")}>
        <video src={`${src}#t=0.1`} muted preload="metadata" className="size-full object-cover" />
        <span className="absolute inline-grid size-5 place-items-center rounded-full bg-[#000]/55 text-[#fff]">
          <PlayIcon />
        </span>
      </span>
    );
  }
  const ext = extension(name).slice(0, 4).toUpperCase();
  return (
    <span
      aria-hidden
      className={cn(
        box,
        // Icon and extension stacked with a gap; with no extension the icon is centred alone.
        "flex flex-col items-center justify-center gap-0.5",
        size === "lg" ? "[&_svg]:size-5" : "[&_svg]:size-4",
        TONE[kind],
      )}
    >
      {kind === "zip" ? <FolderIcon /> : kind === "audio" ? <WaveIcon /> : <PageIcon />}
      {ext && kind !== "audio" && (
        <span className="text-[8px] leading-none font-bold tracking-wide">{ext}</span>
      )}
    </span>
  );
}

function Loading() {
  return (
    <div className="grid min-h-40 place-items-center text-muted">
      <Spinner />
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="m-0 text-caption text-muted">{children}</p>;
}

function useAsync<T>(load: () => Promise<T>, deps: unknown[]): T | undefined | null {
  const [state, setState] = useState<{ deps: unknown[]; value: T | null | undefined }>({
    deps,
    value: undefined,
  });
  const stale = state.deps.length !== deps.length || state.deps.some((dep, i) => dep !== deps[i]);
  useEffect(() => {
    let live = true;
    load().then(
      (value) => live && setState({ deps, value }),
      () => live && setState({ deps, value: null }),
    );
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps are passed by the caller.
  }, deps);
  return stale ? undefined : state.value;
}

/** The notes under and in place of a preview. */
export interface FilePreviewLabels {
  /** Text or code that cannot be decoded. */
  unreadable: string;
  /** Under a text file that was cut. */
  truncated: string;
  /** A CSV with no rows. */
  noRows: string;
  /** Under a CSV that was cut; the number is in the locale's digits. */
  truncatedRows: (rows: string) => string;
  /** A ZIP that cannot be read. */
  unreadableZip: string;
}

const LABELS: Record<Locale, FilePreviewLabels> = {
  en: {
    unreadable: "This file can't be read as text.",
    truncated: "Showing the beginning of the file.",
    noRows: "This file has no rows to show.",
    truncatedRows: (rows) => `Showing the first ${rows} rows.`,
    unreadableZip: "This archive can't be read.",
  },
  fa: {
    unreadable: "این فایل را نمی‌شود به‌صورت متن خواند.",
    truncated: "فقط ابتدای فایل نمایش داده شده است.",
    noRows: "این فایل ردیفی برای نمایش ندارد.",
    truncatedRows: (rows) => `${rows} ردیف اول نمایش داده شده است.`,
    unreadableZip: "این فایل فشرده خوانده نمی‌شود.",
  },
};

function TextPreview({ file, code, labels }: { file: File; code: boolean; labels: FilePreviewLabels }) {
  const result = useAsync(() => readTextHead(file), [file]);
  if (result === undefined) return <Loading />;
  if (result === null) return <Note>{labels.unreadable}</Note>;
  return (
    <div className="grid gap-2">
      <pre
        dir="auto"
        className={cn(
          "m-0 max-h-[60vh] overflow-auto rounded-item bg-sunken p-4 text-[13px] leading-5 text-primary",
          code ? "font-mono whitespace-pre" : "whitespace-pre-wrap",
        )}
      >
        {result.lines.join("\n")}
      </pre>
      {result.truncated && <Note>{labels.truncated}</Note>}
    </div>
  );
}

function CsvPreview({ file, labels }: { file: File; labels: FilePreviewLabels }) {
  const locale = useLocale();
  const result = useAsync(() => readCsvHead(file), [file]);
  if (result === undefined) return <Loading />;
  if (result === null || result.rows.length === 0) return <Note>{labels.noRows}</Note>;
  const [head = [], ...body] = result.rows;
  return (
    <div className="grid gap-2">
      <div className="max-h-[60vh] overflow-auto rounded-item border border-subtle">
        <table className="w-full border-collapse text-body-sm">
          <thead className="sticky top-0 bg-sunken">
            <tr>
              {head.map((cell, i) => (
                <th
                  key={i}
                  dir="auto"
                  className="border-b border-subtle px-3 py-2 text-start font-semibold whitespace-nowrap"
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, r) => (
              <tr key={r} className="border-b border-subtle last:border-0">
                {head.map((_, c) => (
                  <td
                    key={c}
                    dir="auto"
                    className="px-3 py-1.5 whitespace-nowrap text-secondary tabular-nums"
                  >
                    {row[c]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {result.truncated && <Note>{labels.truncatedRows(formatNumber(result.rows.length - 1, locale))}</Note>}
    </div>
  );
}

function ZipTreeList({ nodes, depth }: { nodes: ZipNode[]; depth: number }) {
  const locale = useLocale();
  return (
    <ul role={depth === 0 ? "tree" : "group"} className="m-0 grid list-none p-0">
      {nodes.map((node, i) => (
        <li key={`${node.name}-${i}`} role="treeitem" aria-expanded={node.folder ? true : undefined}>
          <span
            className="flex items-center gap-2 rounded-item py-1 pe-2 text-body-sm hover:bg-hover hover:[--text-muted:var(--text-secondary)]"
            style={{ paddingInlineStart: `${depth * 20 + 8}px` }}
          >
            {node.folder ? (
              <FolderIcon className="size-(--icon-sm) shrink-0 text-warning-ink" />
            ) : (
              <FileThumb
                name={node.name}
                className="size-5! rounded-[4px] [&_span]:hidden [&_svg]:size-3.5!"
              />
            )}
            <span dir="auto" className={cn("me-auto min-w-0 truncate", node.folder && "font-medium")}>
              {node.name}
            </span>
            {node.size !== null && (
              <span className="shrink-0 text-caption text-muted tabular-nums">
                {formatFileSize(node.size, locale)}
              </span>
            )}
          </span>
          {node.children.length > 0 && <ZipTreeList nodes={node.children} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

function ZipPreview({
  file,
  countLabel,
  labels,
}: {
  file: File;
  countLabel: (files: number, folders: number) => string;
  labels: FilePreviewLabels;
}) {
  const entries = useAsync(() => readZipEntries(file), [file]);
  if (entries === undefined) return <Loading />;
  if (entries === null) return <Note>{labels.unreadableZip}</Note>;
  const files = entries.filter((e) => !e.folder).length;
  const folders = new Set(
    entries.flatMap((e) =>
      e.path
        .split("/")
        .slice(0, -1)
        .map((_, i, all) => all.slice(0, i + 1).join("/")),
    ),
  ).size;
  return (
    <div className="grid gap-2">
      <Note>{countLabel(files, folders)}</Note>
      <div className="max-h-[60vh] overflow-auto rounded-item border border-subtle p-1">
        <ZipTreeList nodes={zipTree(entries)} depth={0} />
      </div>
    </div>
  );
}

export interface FilePreviewProps {
  file: File;
  /** "3 files in 2 folders" for ZIP archives. */
  zipCountLabel?: (files: number, folders: number) => string;
  /** Shown for kinds that can't be previewed in the browser (XLSX, DOCX…). */
  unsupportedLabel?: string;
  /** Replaces the other notes, e.g. for another language. */
  labels?: Partial<FilePreviewLabels>;
  className?: string;
}

/**
 * The full preview of a File, chosen by its kind: the image, a video or audio player, the PDF in the
 * browser's viewer, a table of a CSV's first rows, the first lines of text or code, or a ZIP's folders and
 * files as a tree. Everything is read locally; other kinds show their details only.
 */
export function FilePreview({
  file,
  zipCountLabel,
  unsupportedLabel,
  labels: ownLabels,
  className,
}: FilePreviewProps) {
  const texts = useText(TEXT);
  zipCountLabel ??= texts.zipCountLabel;
  unsupportedLabel ??= texts.unsupportedLabel;
  const labels = { ...useText(LABELS), ...ownLabels };
  const locale = useLocale();
  const kind = fileKind(file.name, file.type);
  // A PDF is shown in a frame of this site, so its type is forced: an HTML file renamed to .pdf, or sent with
  // both, must never run there as a page.
  const source = useMemo(() => {
    if (kind === "pdf") return new Blob([file], { type: "application/pdf" });
    return kind === "image" || kind === "video" || kind === "audio" ? file : null;
  }, [file, kind]);
  const url = useObjectUrl(source);

  let body: ReactNode;
  if (kind === "image") {
    body = url ? (
      <img
        src={url}
        alt={file.name}
        className="mx-auto max-h-[70vh] max-w-full rounded-item object-contain"
      />
    ) : (
      <Loading />
    );
  } else if (kind === "video") {
    body = url ? (
      <video src={url} controls className="max-h-[70vh] w-full rounded-item bg-inverse" />
    ) : (
      <Loading />
    );
  } else if (kind === "audio") {
    body = url ? <audio src={url} controls className="w-full" /> : <Loading />;
  } else if (kind === "pdf") {
    body = url ? (
      <iframe src={url} title={file.name} className="h-[70vh] w-full rounded-item border border-subtle" />
    ) : (
      <Loading />
    );
  } else if (kind === "csv") {
    body = <CsvPreview file={file} labels={labels} />;
  } else if (kind === "text" || kind === "code") {
    body = <TextPreview file={file} code={kind === "code"} labels={labels} />;
  } else if (kind === "zip") {
    body = <ZipPreview file={file} countLabel={zipCountLabel} labels={labels} />;
  } else {
    body = (
      <div className="grid justify-items-center gap-3 py-6 text-center">
        <FileThumb name={file.name} type={file.type} size="lg" />
        <Note>{unsupportedLabel}</Note>
      </div>
    );
  }

  return (
    <div className={cn("grid gap-3", className)}>
      {body}
      <p className="m-0 flex flex-wrap gap-x-3 text-caption text-muted">
        <span>{formatFileSize(file.size, locale)}</span>
        {file.type && <span dir="ltr">{file.type}</span>}
      </p>
    </div>
  );
}
