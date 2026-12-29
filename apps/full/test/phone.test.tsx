import {
  Combobox,
  CommandPalette,
  CommentComposer,
  DatePicker,
  DateRangePicker,
  HeroBand,
  InlineEdit,
  Input,
  NumberInput,
  OTPInput,
  PasswordInput,
  TagInput,
  Textarea,
} from "diakokit";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { button, opened, show, waitFor } from "./overlays.tsx";

/** What Safari leaves of an iPhone's screen between its bars, and the same phone on its side. */
const PHONES = { upright: [390, 664], sideways: [750, 342] } as const;

const PRESETS = [
  { id: "7", label: "Last 7 days", range: () => ({ from: "2026-12-01", to: "2026-12-07" }) },
  { id: "30", label: "Last 30 days", range: () => ({ from: "2026-12-01", to: "2026-12-30" }) },
];
const POPUPS: Record<string, { open: string; render: () => ReactNode }> = {
  DatePicker: {
    open: "Choose date",
    render: () => <DatePicker aria-label="Day" value="2026-12-28" onValueChange={() => {}} showFooter />,
  },
  DateRangePicker: {
    open: "Any date",
    render: () => (
      <DateRangePicker
        placeholder="Any date"

        onValueChange={() => {}}
        presets={PRESETS}
        showFooter
      />
    ),
  },
};

beforeEach(() => page.viewport(...PHONES.upright));
afterEach(() => page.viewport(1280, 800));

describe.each(Object.entries(POPUPS))("%s on a phone", (_, { open, render }) => {
  for (const [held, [width, height]] of Object.entries(PHONES))
    test.each([0, 0.25, 0.5, 0.75, 1])(
      `${held}: all of it can be reached, field at %d of the screen`,
      async (at) => {
        await page.viewport(width, height);
        show(<div className="w-full px-4">{render()}</div>);
        const trigger = button(open);
        await expect.element(trigger).toBeVisible();
        const { top } = trigger.element().getBoundingClientRect();
        window.scrollTo(0, 0);
        // The page starts with 240 px of nothing, so the field can be put anywhere by scrolling and padding.
        const wanted = at * (height - 56) + 8;
        if (top > wanted) window.scrollTo(0, top - wanted);
        else (document.body.firstElementChild as HTMLElement).style.paddingTop = `${wanted - top}px`;
        await userEvent.click(trigger);
        const popup = await opened("dialog");
        await waitFor(() => {
          const box = popup.getBoundingClientRect();
          expect(Math.round(box.top), "top").toBeGreaterThanOrEqual(0);
          expect(Math.round(box.bottom), "bottom").toBeLessThanOrEqual(height);
          expect(Math.round(box.left), "left").toBeGreaterThanOrEqual(0);
          expect(Math.round(box.right), "right").toBeLessThanOrEqual(width);
        });
        if (popup.scrollHeight > popup.clientHeight + 1)
          expect(getComputedStyle(popup).overflowY, "scrolls").toBe("auto");
      },
    );
});

test.each([640, 700, 750, 768, 870, 920, 1024])(
  "two months are side by side or not there, %ipx",
  async (width) => {
    await page.viewport(width, 800);
    for (const presets of [undefined, PRESETS]) {
      const shown = show(
        <DateRangePicker placeholder="Any date" onValueChange={() => {}} presets={presets} />,
      );
      await userEvent.click(button("Any date"));
      const popup = await opened("dialog");
      const tops = [...popup.querySelectorAll('[role="grid"]')].map((grid) =>
        Math.round(grid.getBoundingClientRect().top),
      );
      expect(tops, presets ? "with presets" : "alone").toHaveLength(width >= (presets ? 896 : 672) ? 2 : 1);
      expect(new Set(tops).size, "one row").toBe(1);
      shown.unmount();
    }
  },
);

/** The rules only an iPhone's Safari reads, which no browser here does: found in the kit's styles and applied. */
function applyIphoneRules() {
  const found: string[] = [];
  const look = (rules: CSSRuleList, layer = "") => {
    for (const rule of rules) {
      if (rule instanceof CSSSupportsRule && rule.conditionText.includes("-webkit-touch-callout")) {
        const inner = [...rule.cssRules].map((one) => one.cssText).join("\n");
        found.push(layer ? `@layer ${layer} { ${inner} }` : inner);
      } else if (rule instanceof CSSLayerBlockRule) look(rule.cssRules, rule.name);
      else if (rule instanceof CSSGroupingRule) look(rule.cssRules, layer);
    }
  };
  for (const sheet of document.styleSheets) look(sheet.cssRules);
  expect(found.length, "rules for an iPhone").toBeGreaterThan(0);
  const style = document.body.appendChild(document.createElement("style"));
  style.textContent = found.join("\n");
}

test("no field makes an iPhone zoom in", async () => {
  const none = () => {};
  show(
    <>
      <Input aria-label="Name" />
      <PasswordInput aria-label="Password" />
      <NumberInput aria-label="Count" />
      <Textarea aria-label="Note" />
      <TagInput aria-label="Tags" value={[]} onValueChange={none} />
      <TagInput aria-label="Cities" value={[]} onValueChange={none} options={[{ value: "a", label: "A" }]} />
      <Combobox aria-label="City" onValueChange={none} options={[{ value: "a", label: "A" }]} />
      <DatePicker aria-label="Day" value="" onValueChange={none} />
      <OTPInput value="" onValueChange={none} />
      <CommentComposer onSubmit={none} />
      <InlineEdit aria-label="Title" value="Iris" onSave={none} />
      <HeroBand date={new Date(2026, 11, 29)} greeting="Hello" prompt={{ placeholder: "Ask" }} />
      <CommandPalette open onOpenChange={none} groups={[]} />
    </>,
  );
  await opened("dialog");
  (document.querySelector('[aria-label^="Edit title"]') as HTMLElement).click();
  await waitFor(() => expect(document.querySelector('input[aria-label="Title"]')).not.toBeNull());
  applyIphoneRules();
  const fields = [
    ...document.querySelectorAll<HTMLElement>(
      "textarea, select, input:not([type=hidden], [type=checkbox], [type=radio], [type=file])",
    ),
  ];
  expect(fields.length).toBeGreaterThanOrEqual(13);
  const small = fields
    .filter((field) => parseFloat(getComputedStyle(field).fontSize) < 16)
    .map((field) => field.getAttribute("aria-label") ?? field.outerHTML.slice(0, 120));
  expect(small).toEqual([]);
});
