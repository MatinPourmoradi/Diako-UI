import axe from "axe-core";
import { DiakoProvider, ToastRegion, type DiakoProviderProps } from "diakokit";
import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { server } from "vitest/browser";
import "../src/styles.css";

const examples = import.meta.glob<{ default: ComponentType }>("../src/docs/components/*/examples/*.tsx");

/** "../src/docs/components/modal/examples/sizes.tsx" → "modal/sizes" */
const named = Object.entries(examples).map(
  ([path, load]) => [path.replace(/^.*components\/|examples\/|\.tsx$/g, ""), load] as const,
);

/**
 * WebKit on Windows now and then draws no frames for some seconds while its scripts keep running, so do not wait
 * for one forever. A script that hangs still stops the timer too, and fails the test.
 */
const nextFrame = () =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, 1000);
    requestAnimationFrame(() => {
      clearTimeout(timer);
      resolve();
    });
  });

/** What a screen reader user or someone with weak eyesight would trip over, one line per element. */
async function accessibilityProblems() {
  // Half-way through a fade, every colour is too pale.
  for (const animation of document.getAnimations())
    if (animation.effect?.getComputedTiming().endTime !== Infinity) animation.finish();
  await nextFrame();
  const { violations } = await axe.run(document, {
    resultTypes: ["violations"],
    rules: {
      // About whole pages; an example is a piece of one, and often shows a component twice.
      region: { enabled: false },
      "landmark-one-main": { enabled: false },
      "landmark-no-duplicate-banner": { enabled: false },
      "heading-order": { enabled: false },
      "page-has-heading-one": { enabled: false },
    },
  });
  return violations.flatMap(({ id, impact, nodes }) =>
    nodes.map(({ target, html, any, all, none }) => {
      const reasons = [...any, ...all, ...none].map(({ message }) => message).join(" / ");
      return `${id} (${impact}): ${target.join(" ")}\n${html.slice(0, 200)}\n${reasons}`;
    }),
  );
}

/** Opens every example of the docs the way a visitor's browser does, and fails on anything it complains about. */
export function testExamples(look: Pick<DiakoProviderProps, "theme" | "locale">) {
  const problems: string[] = [];
  /** React passes its message as a "%s" template. */
  const note = (message: unknown, ...values: unknown[]) =>
    void problems.push(String(message).replace(/%s/g, () => String(values.shift() ?? "")));
  const noteEvent = (event: ErrorEvent | PromiseRejectionEvent) =>
    note("reason" in event ? event.reason : event.message);

  beforeEach(() => {
    problems.length = 0;
    vi.spyOn(console, "error").mockImplementation(note);
    vi.spyOn(console, "warn").mockImplementation(note);
    window.addEventListener("error", noteEvent);
    window.addEventListener("unhandledrejection", noteEvent);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    window.removeEventListener("error", noteEvent);
    window.removeEventListener("unhandledrejection", noteEvent);
  });

  test.each(named)("%s", async (_name, load) => {
    const { default: Example } = await load();
    const host = document.body.appendChild(document.createElement("div"));
    const root = createRoot(host, { onUncaughtError: note, onCaughtError: note });
    root.render(
      <StrictMode>
        <DiakoProvider {...look}>
          <ToastRegion>
            <MemoryRouter>
              <article data-example className="bg-surface text-primary">
                <Example />
              </article>
            </MemoryRouter>
          </ToastRegion>
        </DiakoProvider>
      </StrictMode>,
    );
    await vi
      .waitFor(() => expect(host.querySelector("[data-example]")?.firstElementChild).toBeTruthy())
      .catch(() => note("It shows nothing."));
    // Effects, measurements and the first step of animations.
    await nextFrame();
    await nextFrame();
    const { width, height } = host.getBoundingClientRect();
    // The same page in every browser, so once is enough.
    const barriers = server.browser === "chromium" ? await accessibilityProblems() : [];
    root.unmount();
    host.remove();
    await nextFrame();

    expect(problems).toEqual([]);
    // Not an assertion: those cut the text off.
    if (barriers.length > 0) throw new Error(barriers.join("\n\n"));
    expect(width * height, "it takes up no room").toBeGreaterThan(0);
  });
}
