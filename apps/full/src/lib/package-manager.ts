import { useSyncExternalStore } from "react";

export const MANAGERS = ["npm", "pnpm", "yarn", "bun"] as const;
export type Manager = (typeof MANAGERS)[number];

/** What each package manager calls the same thing. */
export const COMMANDS: Record<Manager, { create: string; install: string; add: string; run: string }> = {
  npm: { create: "npm create diakokit@latest", install: "npm install", add: "npm install", run: "npm run" },
  pnpm: { create: "pnpm create diakokit@latest", install: "pnpm install", add: "pnpm add", run: "pnpm" },
  // Yarn 1 cannot take a version here; it fetches the latest by itself.
  yarn: { create: "yarn create diakokit", install: "yarn", add: "yarn add", run: "yarn" },
  bun: { create: "bun create diakokit@latest", install: "bun install", add: "bun add", run: "bun run" },
};

export const createCommand = (manager: Manager) => `${COMMANDS[manager].create} my-panel`;

/** Runs a package without installing it. Yarn 1 has no dlx; its users have npx. */
export const RUNNERS: Record<Manager, string> = {
  npm: "npx",
  pnpm: "pnpm dlx",
  yarn: "yarn dlx",
  bun: "bunx",
};

const STORAGE_KEY = "diako-package-manager";
const listeners = new Set<() => void>();
let current: Manager | undefined;

function read(): Manager {
  if (current) return current;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    current = MANAGERS.find((manager) => manager === saved);
  } catch {
    // Storage can be unavailable (private mode); the choice then lasts for the visit.
  }
  return (current ??= "npm");
}

function choose(manager: Manager) {
  current = manager;
  try {
    localStorage.setItem(STORAGE_KEY, manager);
  } catch {
    // See read().
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The visitor's package manager: one choice for every command on the site, remembered per browser. */
export function useManager() {
  return [useSyncExternalStore(subscribe, read, (): Manager => "npm"), choose] as const;
}
