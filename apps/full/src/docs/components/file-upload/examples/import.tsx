import { FileItem, FileUpload } from "halokit";
import { useEffect, useState } from "react";

interface Row {
  id: number;
  name: string;
  size: number;
  state: "uploading" | "done" | "error";
  progress: number;
  error?: string;
}

let nextId = 1;

export default function Import() {
  const [rows, setRows] = useState<Row[]>([
    { id: nextId++, name: "customers-2026.csv", size: 2_516_582, state: "done", progress: 100 },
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

  // A fake upload: every running row gains 10% each 300ms; one in three fails at the end.
  useEffect(() => {
    const timer = setInterval(() => {
      setRows((all) =>
        all.map((row) => {
          if (row.state !== "uploading") return row;
          const progress = Math.min(100, row.progress + 10);
          if (progress < 100) return { ...row, progress };
          return row.id % 3 === 0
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
      })),
    ]);

  return (
    <div className="grid w-full max-w-md gap-3">
      <FileUpload
        accept=".csv,.xlsx"
        maxSizeMb={10}
        multiple
        hint="CSV or XLSX, up to 10 MB"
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
              error: reason === "size" ? "Too large: the limit is 10 MB." : "Only CSV or XLSX files.",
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
