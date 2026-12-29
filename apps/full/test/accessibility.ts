import axe from "axe-core";

/**
 * WebKit on Windows now and then draws no frames for some seconds while its scripts keep running, so do not wait
 * for one forever. A script that hangs still stops the timer too, and fails the test.
 */
export const nextFrame = () =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, 1000);
    requestAnimationFrame(() => {
      clearTimeout(timer);
      resolve();
    });
  });

/** What a screen reader user or someone with weak eyesight would trip over, one line per element. */
export async function accessibilityProblems(skip: string[] = []) {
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
      ...Object.fromEntries(skip.map((rule) => [rule, { enabled: false }])),
    },
  });
  return violations.flatMap(({ id, impact, nodes }) =>
    nodes.map(({ target, html, any, all, none }) => {
      const reasons = [...any, ...all, ...none].map(({ message }) => message).join(" / ");
      return `${id} (${impact}): ${target.join(" ")}\n${html.slice(0, 200)}\n${reasons}`;
    }),
  );
}
