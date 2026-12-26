import { FileItem, FileUpload } from "diakokit";
import { useEffect, useState } from "react";

interface Row {
  id: number;
  name: string;
  size: number;
  state: "uploading" | "done" | "error";
  progress: number;
  error?: string;
  /** The File: FileItem shows a thumbnail by kind and a Preview button. */
  file?: File;
}

let nextId = 1;

// Sample files made in the browser, so Preview has something to open before you drop your own.
const sampleCsv = new File(
  [
    [
      "name,email,plan,seats",
      "Iris Moradi,iris@diako.app,Team,12",
      "Ben Carter,ben@acme.com,Starter,3",
      "Chloe Kim,chloe@kim.dev,Scale,40",
    ].join("\n"),
  ],
  "customers-2026.csv",
  { type: "text/csv" },
);
const sampleLogo = new File(
  [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="28" fill="#6d5dfc"/><circle cx="60" cy="60" r="26" fill="none" stroke="#fff" stroke-width="10"/></svg>',
  ],
  "diako-logo.svg",
  { type: "image/svg+xml" },
);

export default function Import() {
  const [rows, setRows] = useState<Row[]>([
    {
      id: nextId++,
      name: sampleCsv.name,
      size: sampleCsv.size,
      state: "done",
      progress: 100,
      file: sampleCsv,
    },
    {
      id: nextId++,
      name: sampleLogo.name,
      size: sampleLogo.size,
      state: "done",
      progress: 100,
      file: sampleLogo,
    },
    { id: nextId++, name: "گزارش-فروش.xlsx", size: 812_000, state: "uploading", progress: 45 },
    {
      id: nextId++,
      name: "archive.csv",
      size: 31_457_280,
      state: "error",
      progress: 0,
      error: "Too large: the limit is 10 MB.",
    },
  ]);

  // A fake upload: every running row gains 10% each 300ms; the sample without a File fails at the end.
  useEffect(() => {
    const timer = setInterval(() => {
      setRows((all) =>
        all.map((row) => {
          if (row.state !== "uploading") return row;
          const progress = Math.min(100, row.progress + 10);
          if (progress < 100) return { ...row, progress };
          return !row.file
            ? { ...row, state: "error", error: "Network error. Try again." }
            : { ...row, progress, state: "done" };
        }),
      );
    }, 300);
    return () => clearInterval(timer);
  }, []);

  const start = (files: File[]) =>
    setRows((all) => [
      ...all,
      ...files.map((file) => ({
        id: nextId++,
        name: file.name,
        size: file.size,
        state: "uploading" as const,
        progress: 0,
        file,
      })),
    ]);

  return (
    <div className="grid w-full max-w-md gap-3">
      <FileUpload
        accept="image/*,video/*,audio/*,.pdf,.csv,.tsv,.xlsx,.zip,.txt,.md,.json"
        maxSizeMb={10}
        multiple
        hint="Images, video, PDF, CSV, ZIP or text, up to 10 MB"
        onFiles={start}
        onReject={(rejected) =>
          setRows((all) => [
            ...all,
            ...rejected.map(({ file, reason }) => ({
              id: nextId++,
              name: file.name,
              size: file.size,
              state: "error" as const,
              progress: 0,
              error: reason === "size" ? "Too large: the limit is 10 MB." : "This file type isn't accepted.",
            })),
          ])
        }
      />
      {rows.map((row) => (
        <FileItem
          key={row.id}
          name={row.name}
          size={row.size}
          state={row.state}
          progress={row.progress}
          error={row.error}
          file={row.file}
          onRetry={() =>
            setRows((all) =>
              all.map((r) => (r.id === row.id ? { ...r, id: nextId++, state: "uploading", progress: 0 } : r)),
            )
          }
          onRemove={() => setRows((all) => all.filter((r) => r.id !== row.id))}
        />
      ))}
    </div>
  );
}
