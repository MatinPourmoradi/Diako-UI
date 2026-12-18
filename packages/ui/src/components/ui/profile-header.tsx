import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Avatar, type AvatarProps } from "./avatar.tsx";

export interface ProfileHeaderMeta {
  icon?: ReactNode;
  label: ReactNode;
  /** Machine value (email, phone, ID): keep it LTR in an RTL panel. */
  ltr?: boolean;
}

export interface ProfileHeaderProps {
  /** The page's <h1>. */
  name: string;
  src?: string;
  avatarTone?: AvatarProps["tone"];
  /** Beside the name, usually a Badge ("Active", "Admin"). */
  status?: ReactNode;
  /** Short facts with icons: role, location, email, join date. */
  meta?: ProfileHeaderMeta[];
  /** At most two Buttons plus a "more" DropdownMenu. */
  actions?: ReactNode;
  /** Content right under the header, usually Tabs. */
  children?: ReactNode;
  className?: string;
}

/**
 * The top of a person or entity page: large avatar, name (the page h1) with status, a meta row and actions.
 * Below 768px it stacks into a column.
 */
export function ProfileHeader({
  name,
  src,
  avatarTone,
  status,
  meta,
  actions,
  children,
  className,
}: ProfileHeaderProps) {
  return (
    <header className={cn("grid gap-6", className)}>
      <div className="flex flex-col items-start gap-5 md:flex-row md:items-center">
        <Avatar name={name} src={src} tone={avatarTone} size="xl" aria-hidden className="shrink-0" />
        <div className="grid min-w-0 flex-1 gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="m-0 min-w-0 text-h2 break-words text-primary rtl:text-fa-h2">{name}</h1>
            {status}
          </div>
          {meta && meta.length > 0 && (
            <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-[13px] text-secondary">
              {meta.map((item, index) => (
                <li
                  key={index}
                  className="inline-flex min-w-0 items-center gap-1.5 [&_svg]:size-(--icon-sm) [&_svg]:shrink-0 [&_svg]:text-muted"
                >
                  {item.icon}
                  {item.ltr ? <span dir="ltr">{item.label}</span> : item.label}
                </li>
              ))}
            </ul>
          )}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-(--gap-inline)">{actions}</div>}
      </div>
      {children}
    </header>
  );
}
