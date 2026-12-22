import { Button, IconButton, Kbd, useResolvedTheme } from "diakokit";
import { Moon, Search, Sun } from "lucide-react";
import { Link } from "react-router";
import { BrandMark, GitHubIcon } from "../components/brand.tsx";
import { REPO_URL } from "../site.ts";

interface DockProps {
  onHome: () => void;
  onSearch: () => void;
  onTheme: (theme: "light" | "dark") => void;
}

/** The only fixed thing on the page: a small dock that takes the place of a header. */
export function Dock({ onHome, onSearch, onTheme }: DockProps) {
  const dark = useResolvedTheme() === "dark";
  return (
    <nav
      aria-label="Site"
      className="home-dock fixed inset-x-0 bottom-5 z-(--z-sticky) mx-auto flex w-fit items-center gap-1 rounded-full border border-subtle bg-raised p-1.5 shadow-lg"
    >
      <button
        type="button"
        aria-label="Back to the start"
        onClick={onHome}
        className="rounded-full p-1 outline-none focus-visible:shadow-focus"
      >
        <BrandMark />
      </button>
      <button
        type="button"
        onClick={onSearch}
        className="flex h-(--control-md) items-center gap-3 rounded-full bg-sunken px-4 text-label text-secondary outline-none hover:text-primary focus-visible:shadow-focus sm:min-w-60"
      >
        <Search aria-hidden className="size-(--icon-md) stroke-[1.5]" />
        <span className="flex-1 text-start max-sm:sr-only">Find a component</span>
        <span className="max-sm:hidden">
          <Kbd keys={["Mod", "K"]} />
        </span>
      </button>
      <Button variant="ghost" render={<Link to="/docs/start" />}>
        Get started
      </Button>
      <IconButton
        variant="ghost"
        icon={dark ? <Sun /> : <Moon />}
        aria-label={dark ? "Use light theme" : "Use dark theme"}
        tooltipSide="top"
        onClick={() => onTheme(dark ? "light" : "dark")}
      />
      <IconButton
        variant="ghost"
        icon={<GitHubIcon />}
        aria-label="Diako UI on GitHub"
        tooltipSide="top"
        render={<a href={REPO_URL} target="_blank" rel="noreferrer" />}
      />
    </nav>
  );
}
