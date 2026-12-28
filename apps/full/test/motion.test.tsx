import { CtaButton, DiakoProvider } from "diakokit";
import { createRoot } from "react-dom/client";
import { expect, test, vi } from "vitest";
import "../src/styles.css";

test("a magnetic button follows the pointer on every hover, not only the first", async () => {
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);
  root.render(
    <DiakoProvider>
      <CtaButton magnetic>Go</CtaButton>
    </DiakoProvider>,
  );
  const button = await vi.waitFor(() => {
    const found = host.querySelector("button");
    if (!found) throw new Error("not rendered yet");
    return found;
  });
  const pull = () => parseFloat(button.style.translate || "0");
  /** The pointer at the button's end, 6px of pull away from its centre. */
  const move = () =>
    button.dispatchEvent(new PointerEvent("pointermove", { clientX: button.getBoundingClientRect().right }));

  for (const hover of ["first", "second", "third"]) {
    await vi.waitFor(() => (move(), expect(pull(), `${hover} hover`).toBeGreaterThan(4)), 3000);
    button.dispatchEvent(new PointerEvent("pointerleave"));
    await vi.waitFor(() => expect(Math.abs(pull()), `after the ${hover} hover`).toBeLessThan(0.01), 3000);
  }
  // Back on the button while it still springs back.
  await vi.waitFor(() => (move(), expect(pull()).toBeGreaterThan(4)), 3000);
  button.dispatchEvent(new PointerEvent("pointerleave"));
  await vi.waitFor(() => (move(), expect(pull()).toBeGreaterThan(4)), 3000);
  root.unmount();
  host.remove();
});
