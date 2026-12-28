import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useId,
  useState,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn.ts";
import { Drawer } from "../ui/drawer.tsx";
import { IconButton, type IconButtonProps } from "../ui/icon-button.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    menuLabel: "Menu",
    skipLabel: "Skip to content",
    ariaLabel: "Open menu",
  },
  fa: {
    menuLabel: "منو",
    skipLabel: "پرش به محتوا",
    ariaLabel: "باز کردن منو",
  },
};

interface AppShellState {
  navOpen: boolean;
  setNavOpen: (open: boolean) => void;
}

const AppShellContext = createContext<AppShellState | null>(null);

/** The mobile navigation state of the nearest AppShell, for a custom menu button. */
export function useAppShell(): AppShellState {
  const shell = useContext(AppShellContext);
  if (!shell) throw new Error("useAppShell must be used inside <AppShell>.");
  return shell;
}

export interface AppShellProps {
  /** The navigation, usually a <Sidebar>. Docked from bp-lg; below it, it opens in a Drawer. */
  sidebar: ReactNode;
  /** The bar above the content, usually a <Topbar> with an <AppShellMenuButton> at its start. */
  topbar?: ReactNode;
  /** A <BottomNav>, shown below bp-sm for the 3–5 top-level destinations. */
  bottomNav?: ReactNode;
  /** "start" follows the document direction (left in LTR, right in RTL). "end" forces the opposite side. */
  sidebarSide?: "start" | "end";
  /** "inset" floats the main column on one rounded panel over bg-canvas. */
  variant?: "flush" | "inset";
  /** Names the mobile navigation drawer. Default "Menu". */
  menuLabel?: string;
  /** Text of the skip link, the first focusable element. Default "Skip to content". */
  skipLabel?: string;
  /** The page: PageHeader, then tiles. */
  children: ReactNode;
  className?: string;
}

/** The Sidebar re-dressed for the drawer: always expanded, no toggle, no own frame. */
function drawerSidebar(sidebar: ReactNode) {
  if (!isValidElement<{ className?: string; collapsed?: boolean; onCollapsedChange?: unknown }>(sidebar))
    return sidebar;
  return cloneElement(sidebar, {
    collapsed: false,
    onCollapsedChange: undefined,
    className: cn(sidebar.props.className, "h-auto w-full border-0 bg-transparent p-0"),
  });
}

/**
 * The page frame of every panel: Sidebar, Topbar and a scrolling content column. The frame fills the
 * viewport and the content column scrolls, so the Sidebar and a sticky Topbar stay put. Below bp-lg the
 * Sidebar leaves the flow and opens as a Drawer from the same side (AppShellMenuButton toggles it).
 */
export function AppShell({
  sidebar,
  topbar,
  bottomNav,
  sidebarSide = "start",
  variant = "flush",
  menuLabel,
  skipLabel,
  children,
  className,
}: AppShellProps) {
  const texts = useText(TEXT);
  menuLabel ??= texts.menuLabel;
  skipLabel ??= texts.skipLabel;
  const [navOpen, setNavOpen] = useState(false);
  const mainId = useId();
  const end = sidebarSide === "end";
  const inset = variant === "inset";

  // A link chosen in the drawer navigates; the drawer should not stay over the new page.
  const closeOnLink = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as HTMLElement).closest("a[href]");
    if (link && !link.hasAttribute("aria-disabled")) setNavOpen(false);
  };

  const docked =
    isValidElement<{ className?: string }>(sidebar) && (end || inset)
      ? cloneElement(sidebar, {
          className: cn(
            sidebar.props.className,
            end && "border-s border-e-0",
            inset && "border-0 bg-transparent",
          ),
        })
      : sidebar;

  return (
    <AppShellContext value={{ navOpen, setNavOpen }}>
      <div
        data-sidebar={end ? "end" : undefined}
        className={cn(
          "flex h-dvh overflow-hidden text-primary",
          end && "flex-row-reverse",
          inset ? "gap-3 bg-canvas p-3" : "bg-page",
          className,
        )}
      >
        <a
          href={`#${mainId}`}
          className={cn(
            "fixed start-3 top-3 z-(--z-toast) -translate-y-[200%] rounded-control bg-inverse px-4 py-2 text-label text-on-inverse",
            "outline-none focus-visible:translate-y-0 focus-visible:shadow-focus",
          )}
        >
          {skipLabel}
        </a>
        <div className="h-full shrink-0 max-lg:hidden">{docked}</div>
        <div
          className={cn(
            "flex min-w-0 flex-1 flex-col",
            inset && "overflow-hidden rounded-overlay bg-surface [--topbar-scrim:var(--color-surface)]",
          )}
        >
          <div
            className={cn(
              "relative flex min-h-0 flex-1 flex-col gap-(--gap-bento) overflow-y-auto p-(--gap-bento)",
              !inset && (end ? "lg:pe-0" : "lg:ps-0"),
            )}
          >
            {/* The topbar shares the content's max width, so their edges line up at any width (a collapsed
                sidebar leaves the column wider than content-max). This wrapper spans the whole scroll height,
                so the topbar stays sticky inside it. */}
            <div className="mx-auto flex w-full max-w-(--content-max) flex-1 flex-col gap-(--gap-bento)">
              {topbar}
              <main
                id={mainId}
                tabIndex={-1}
                className="grid w-full flex-1 content-start gap-(--gap-bento) outline-none"
              >
                {children}
              </main>
            </div>
          </div>
          {bottomNav && <div className="shrink-0 sm:hidden">{bottomNav}</div>}
        </div>
        <Drawer open={navOpen} onOpenChange={setNavOpen} side={end ? "end" : "start"} title={menuLabel}>
          <div onClick={closeOnLink}>{drawerSidebar(sidebar)}</div>
        </Drawer>
      </div>
    </AppShellContext>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export interface AppShellMenuButtonProps extends Omit<IconButtonProps, "icon" | "aria-label"> {
  /** Default "Open menu". */
  "aria-label"?: string;
  icon?: ReactElement;
}

/** Opens the AppShell's navigation drawer. Shown only below bp-lg, where the Sidebar is not docked. */
export function AppShellMenuButton({
  "aria-label": ariaLabel,
  icon = <MenuIcon />,
  onClick,
  className,
  ...props
}: AppShellMenuButtonProps) {
  const texts = useText(TEXT);
  ariaLabel ??= texts.ariaLabel;
  const { navOpen, setNavOpen } = useAppShell();
  return (
    <IconButton
      variant="ghost"
      {...props}
      icon={icon}
      aria-label={ariaLabel}
      aria-expanded={navOpen}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setNavOpen(true);
      }}
      className={cn("lg:hidden", className)}
    />
  );
}
