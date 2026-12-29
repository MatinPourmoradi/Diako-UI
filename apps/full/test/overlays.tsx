import { DiakoProvider, ToastRegion, type DiakoProviderProps } from "diakokit";
import type { ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, vi } from "vitest";
import { page, server, userEvent } from "vitest/browser";
import { accessibilityProblems } from "./accessibility.ts";
import "../src/styles.css";

let root: Root | undefined;
/** A page taller than the window, with something to focus before and after what is tested. */
export function show(content: ReactNode, look?: Pick<DiakoProviderProps, "theme" | "locale">) {
  root = createRoot(document.body.appendChild(document.createElement("div")));
  root.render(
    <DiakoProvider {...look}>
      <ToastRegion>
        <div className="flex h-[3000px] flex-col items-center gap-4 pt-60">
          <button type="button">Before</button>
          {content}
          <button type="button">After</button>
        </div>
      </ToastRegion>
    </DiakoProvider>,
  );
  return root;
}

beforeEach(async () => {
  // Off everything, or the last test's pointer opens the next one's tooltip.
  await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 }, force: true });
});
afterEach(() => {
  root?.unmount();
  document.body.replaceChildren();
  window.scrollTo(0, 0);
});

/**
 * WebKit now and then draws no frames for a second or more, and much waits for one: focus going round in a dialog,
 * the end of an animation. So wait longer than Vitest's own second.
 */
export const waitFor = <T,>(check: () => T | Promise<T>) => vi.waitFor(check, 5000);

export const button = (name: string) => page.getByRole("button", { name, exact: true });
export const settle = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export const focused = () => document.activeElement;
export const expectFocusOn = (element: Element) =>
  waitFor(() => expect(focused(), "has focus").toBe(element));
export const clickCorner = () =>
  userEvent.click(document.documentElement, { position: { x: 4, y: 4 }, force: true });

/** A Select keeps its closed list in the page, hidden. */
const shown = (role: string) =>
  [...document.querySelectorAll<HTMLElement>(`[role="${role}"]`)].find((element) =>
    element.checkVisibility(),
  );

/** The element with this role, once it is there and its entrance is over. */
export async function opened(role: string) {
  const element = await waitFor(() => {
    const found = shown(role);
    if (!found) throw new Error(`no ${role} on the page`);
    return found;
  });
  await waitFor(() => expect(element.getAnimations()).toHaveLength(0));
  return element;
}
export const closed = (role: string) => waitFor(() => expect(shown(role), `${role} is gone`).toBeUndefined());

export async function expectAccessible(skip?: string[]) {
  if (server.browser !== "chromium") return;
  const problems = await accessibilityProblems(skip);
  if (problems.length > 0) throw new Error(problems.join("\n\n"));
}

/** Safari does not focus a button that is clicked, so there a mouse leaves no focus to give back. */
export async function expectFocusBack() {
  if (server.browser === "webkit") return;
  await waitFor(() => expect(focused()).toBe(button("Open").element()));
}

/** Turns the mouse wheel over the page and tells how far it went. */
export async function wheel() {
  const before = window.scrollY;
  await userEvent.wheel(document.documentElement, { delta: { y: 200 } });
  await settle(250);
  return window.scrollY - before;
}
