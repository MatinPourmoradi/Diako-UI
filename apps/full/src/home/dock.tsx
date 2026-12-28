import { IconButton, useResolvedTheme } from "diakokit";
import { Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";
import { FigmaIcon, GitHubIcon } from "../components/brand.tsx";
import { withWave } from "../lib/transition.ts";
import { FIGMA_URL, REPO_URL } from "../site.ts";

interface DockProps {
  onTheme: (theme: "light" | "dark") => void;
  /** The brand mark and whatever this page offers. */
  children: ReactNode;
}

/** The only fixed thing on a bento page: a small dock that takes the place of a header. */
export function Dock({ onTheme, children }: DockProps) {
  const dark = useResolvedTheme() === "dark";
  return (
    <nav
      aria-label="Site"
      className="home-dock fixed inset-x-0 bottom-5 z-(--z-sticky) mx-auto flex w-fit max-w-[calc(100%-1.5rem)] items-center gap-1 rounded-full border border-subtle bg-raised p-1.5 shadow-lg"
    >
      {children}
      <IconButton
        variant="ghost"
        icon={dark ? <Sun /> : <Moon />}
        aria-label={dark ? "Use light theme" : "Use dark theme"}
        tooltipSide="top"
        onClick={() => withWave(() => onTheme(dark ? "light" : "dark"))}
      />
      <IconButton
        variant="ghost"
        icon={<FigmaIcon />}
        aria-label="Diako UI kit on Figma"
        tooltipSide="top"
        className="max-sm:hidden"
        render={<a href={FIGMA_URL} target="_blank" rel="noreferrer" />}
      />
      <IconButton
        variant="ghost"
        icon={<GitHubIcon />}
        aria-label="Diako UI on GitHub"
        tooltipSide="top"
        className="max-sm:hidden"
        render={<a href={REPO_URL} target="_blank" rel="noreferrer" />}
      />
    </nav>
  );
}
