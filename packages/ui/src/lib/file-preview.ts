/**
 * Reads just enough of a File, in the browser and with no library, to preview it: its kind (from the MIME
 * type or extension), the first rows of a CSV, the first lines of a text file, or the entry list of a ZIP
 * (its central directory only; nothing is decompressed).
 */

export type FileKind =
  "image" | "video" | "audio" | "pdf" | "csv" | "sheet" | "doc" | "text" | "code" | "zip" | "other";

const EXT: Record<string, FileKind> = {
  png: "image",
  jpg: "image",
  jpeg: "image",
  gif: "image",
  webp: "image",
  avif: "image",
  svg: "image",
  bmp: "image",
  mp4: "video",
  webm: "video",
  mov: "video",
  m4v: "video",
  mp3: "audio",
  wav: "audio",
  ogg: "audio",
  m4a: "audio",
  flac: "audio",
  pdf: "pdf",
  csv: "csv",
  tsv: "csv",
  xlsx: "sheet",
  xls: "sheet",
  ods: "sheet",
  numbers: "sheet",
  docx: "doc",
  doc: "doc",
  odt: "doc",
  pptx: "doc",
  ppt: "doc",
  rtf: "doc",
  txt: "text",
  md: "text",
  log: "text",
  json: "code",
  js: "code",
  ts: "code",
  tsx: "code",
  jsx: "code",
  css: "code",
  html: "code",
  xml: "code",
  yml: "code",
  yaml: "code",
  py: "code",
  sql: "code",
  sh: "code",
  zip: "zip",
};

/** "report.final.csv" → "csv" (lower case), "" when there is none. */
export const extension = (name: string): string => {
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : "";
};

export function fileKind(name: string, type = ""): FileKind {
  const byExt = EXT[extension(name)];
  if (byExt) return byExt;
  if (type.startsWith("image/")) return "image";
  if (type.startsWith("video/")) return "video";
  if (type.startsWith("audio/")) return "audio";
  if (type === "application/pdf") return "pdf";
  if (type === "application/zip" || type === "application/x-zip-compressed") return "zip";
  if (type === "text/csv") return "csv";
  if (type === "application/json") return "code";
  if (type.startsWith("text/")) return "text";
  return "other";
}

/** The first `maxLines` lines of a text file (reads at most 128 KB). */
export async function readTextHead(
  file: Blob,
  maxLines = 200,
): Promise<{ lines: string[]; truncated: boolean }> {
  const text = await file.slice(0, 128 * 1024).text();
  const lines = text.split(/\r?\n/);
  const truncated = lines.length > maxLines || file.size > 128 * 1024;
  return { lines: lines.slice(0, maxLines), truncated };
}

/** The first rows of a CSV (or TSV): quoted fields, escaped quotes and newlines inside quotes. */
export async function readCsvHead(
  file: File,
  maxRows = 50,
): Promise<{ rows: string[][]; truncated: boolean }> {
  const text = await file.slice(0, 256 * 1024).text();
  // TSV by extension; semicolons when the header has them and no commas (European Excel exports).
  const header = text.split("\n", 1)[0] ?? "";
  const delimiter =
    extension(file.name) === "tsv" ? "\t" : header.includes(";") && !header.includes(",") ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length && rows.length < maxRows; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === delimiter) {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  if (rows.length < maxRows && (field || row.length)) {
    row.push(field);
    rows.push(row);
  }
  return { rows, truncated: rows.length >= maxRows || file.size > 256 * 1024 };
}

export interface ZipEntry {
  /** Full path inside the archive, "/" separated; folders end with "/". */
  path: string;
  /** Uncompressed size in bytes (null when the archive doesn't record it, e.g. ZIP64). */
  size: number | null;
  folder: boolean;
}

/** Lists a ZIP's entries from its central directory. Returns null when the file isn't a readable ZIP. */
export async function readZipEntries(file: Blob, maxEntries = 2000): Promise<ZipEntry[] | null> {
  // The end-of-central-directory record sits in the last 22 bytes + up to 64 KB of comment.
  const tailSize = Math.min(file.size, 22 + 65_535);
  const tail = new DataView(await file.slice(file.size - tailSize).arrayBuffer());
  let eocd = -1;
  for (let i = tail.byteLength - 22; i >= 0; i--) {
    if (tail.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) return null;
  const count = tail.getUint16(eocd + 10, true);
  const dirSize = tail.getUint32(eocd + 12, true);
  const dirOffset = tail.getUint32(eocd + 16, true);
  if (dirOffset === 0xffffffff || dirOffset + dirSize > file.size) return null;

  const dir = new DataView(await file.slice(dirOffset, dirOffset + dirSize).arrayBuffer());
  const utf8 = new TextDecoder("utf-8");
  const entries: ZipEntry[] = [];
  let at = 0;
  for (let n = 0; n < count && n < maxEntries && at + 46 <= dir.byteLength; n++) {
    if (dir.getUint32(at, true) !== 0x02014b50) break;
    const size = dir.getUint32(at + 24, true);
    const nameLength = dir.getUint16(at + 28, true);
    const extraLength = dir.getUint16(at + 30, true);
    const commentLength = dir.getUint16(at + 32, true);
    // Some Windows tools write "\" separators; the ZIP spec says "/".
    const path = utf8
      .decode(new Uint8Array(dir.buffer, dir.byteOffset + at + 46, nameLength))
      .replaceAll("\\", "/");
    if (!path.startsWith("__MACOSX/") && !path.endsWith(".DS_Store")) {
      entries.push({ path, size: size === 0xffffffff ? null : size, folder: path.endsWith("/") });
    }
    at += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}

export interface ZipNode {
  name: string;
  folder: boolean;
  size: number | null;
  children: ZipNode[];
}

/** Turns flat ZIP paths into a tree; folders first, then files, each alphabetical. */
export function zipTree(entries: ZipEntry[]): ZipNode[] {
  const root: ZipNode = { name: "", folder: true, size: null, children: [] };
  for (const entry of entries) {
    const parts = entry.path.split("/").filter(Boolean);
    let node = root;
    parts.forEach((part, index) => {
      const last = index === parts.length - 1;
      let child = node.children.find((c) => c.name === part);
      if (!child) {
        child = {
          name: part,
          folder: !last || entry.folder,
          size: last && !entry.folder ? entry.size : null,
          children: [],
        };
        node.children.push(child);
      }
      node = child;
    });
  }
  const sort = (nodes: ZipNode[]) => {
    nodes.sort((a, b) => Number(b.folder) - Number(a.folder) || a.name.localeCompare(b.name));
    nodes.forEach((n) => sort(n.children));
  };
  sort(root.children);
  return root.children;
}
