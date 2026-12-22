import type { ReactNode } from "react";

interface FrameProps {
  title: string;
  end?: ReactNode;
  /** Shares the free height between the rows. */
  spread?: boolean;
  children: ReactNode;
}

/** Heading row and body shared by the demos; the same markup fills a tile and the opened stage. */
export function Frame({ title, end, spread = false, children }: FrameProps) {
  return (
    <>
      <div className="flex min-h-8 items-center justify-between gap-3">
        <h3 className="truncate text-label-lg">{title}</h3>
        {end}
      </div>
      <div
        className={`flex min-h-0 min-w-0 flex-1 flex-col gap-4 ${spread ? "justify-evenly" : "justify-center"}`}
      >
        {children}
      </div>
    </>
  );
}
