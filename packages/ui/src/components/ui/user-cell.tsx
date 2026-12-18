import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Avatar, type AvatarProps } from "./avatar.tsx";

export interface UserCellProps {
  name: string;
  /** One line: role, team or email. */
  meta?: ReactNode;
  /** Keep the meta left-to-right (emails, handles) in an RTL panel. */
  metaLtr?: boolean;
  src?: string;
  /** sm in tables, md in headers. */
  size?: "sm" | "md";
  status?: AvatarProps["status"];
  className?: string;
}

/**
 * Avatar with a name and one line of meta, wherever a person appears in data. The avatar is decorative
 * (the name is beside it). The meta truncates first, so the name stays readable.
 */
export function UserCell({
  name,
  meta,
  metaLtr = false,
  src,
  size = "sm",
  status,
  className,
}: UserCellProps) {
  return (
    <span className={cn("inline-flex max-w-full min-w-0 items-center gap-3", className)}>
      <Avatar name={name} src={src} size={size} status={status} aria-hidden className="shrink-0" />
      <span className="grid min-w-0 text-body-sm">
        <span className="truncate font-medium text-primary">{name}</span>
        {meta && (
          <span className="truncate text-caption text-muted">
            {metaLtr ? <span dir="ltr">{meta}</span> : meta}
          </span>
        )}
      </span>
    </span>
  );
}
