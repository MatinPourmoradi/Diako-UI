import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";

export interface AuthCardProps {
  /** Logo and product name above the heading. */
  brand?: ReactNode;
  /** The page's only <h1>, e.g. "Sign in to your panel". */
  title: string;
  description?: ReactNode;
  /** One centred line under the card body, e.g. "New here? Request access". */
  footer?: ReactNode;
  /** The <form> (lg controls, one primary action), then a Divider and alternate-provider buttons. */
  children: ReactNode;
  className?: string;
}

/**
 * The sign-in, register, reset and verify card, shown alone on bg-canvas. It owns the frame, heading and
 * spacing; the form, its fields and errors (an Alert above the form, FormField errors) are yours.
 * Keep email and password inputs dir="ltr" so they read the same in RTL.
 */
export function AuthCard({ brand, title, description, footer, children, className }: AuthCardProps) {
  return (
    <section
      className={cn(
        "grid w-full max-w-(--auth-width) gap-6 nests rounded-overlay [--corner:var(--radius-overlay)] [--inset:1.5rem] border border-card-line bg-card p-6 text-primary sm:p-8",
        className,
      )}
    >
      {brand && <div className="flex items-center gap-3 text-h4 text-primary">{brand}</div>}
      <div className="grid gap-2">
        <h1 className="text-h2 rtl:text-fa-h2">{title}</h1>
        {description && <p className="text-body text-secondary">{description}</p>}
      </div>
      {children}
      {footer && <p className="text-center text-body-sm text-secondary">{footer}</p>}
    </section>
  );
}

export interface AuthLayoutProps {
  /** An AuthCard. */
  children: ReactNode;
  /** A small line under the card, e.g. legal links or a language switcher. */
  footer?: ReactNode;
  className?: string;
}

/** Centres an AuthCard on bg-canvas and fills the viewport; the frame for every unauthenticated page. */
export function AuthLayout({ children, footer, className }: AuthLayoutProps) {
  return (
    <main
      className={cn(
        "flex min-h-dvh flex-col items-center justify-center gap-6 bg-canvas px-4 py-10",
        className,
      )}
    >
      {children}
      {footer && <div className="text-center text-body-sm text-muted">{footer}</div>}
    </main>
  );
}
