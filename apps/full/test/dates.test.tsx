import {
  Calendar,
  DatePicker,
  DateRangePicker,
  type CalendarProps,
  type DatePickerProps,
  type DateRange,
  type DateRangePickerProps,
  type DateRangeValue,
} from "diakokit";
import { useState } from "react";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { formatNumeric, isoToDay, parseNumeric } from "../../../packages/ui/src/lib/calendar.ts";
import { button, closed, expectAccessible, focused, opened, settle, show } from "./overlays.tsx";

function Day({
  start = "",
  seen,
  ...props
}: { start?: string; seen: (v: string) => void } & Partial<DatePickerProps>) {
  const [value, setValue] = useState(start);
  return (
    <DatePicker
      aria-label="Day"
      {...props}
      value={value}
      onValueChange={(next) => {
        seen(next);
        setValue(next);
      }}
    />
  );
}

function Period({
  start,
  seen,
  ...props
}: { start?: DateRangeValue; seen: (v: DateRangeValue) => void } & Partial<DateRangePickerProps>) {
  const [value, setValue] = useState(start);
  return (
    <DateRangePicker
      aria-label="Period"
      {...props}
      value={value}
      onValueChange={(next) => {
        seen(next);
        setValue(next);
      }}
    />
  );
}

const field = () => page.getByRole("textbox", { name: "Day" });
const day = (iso: string) =>
  page.elementLocator(
    document.querySelector(`[data-day="${isoToDay(iso)}"]`) ??
      (() => {
        throw new Error(`${iso} is not on the calendar`);
      })(),
  );
const focusedDay = () => Number(focused()?.getAttribute("data-day"));
const expectFocusOn = (iso: string) =>
  vi.waitFor(() => expect(focusedDay(), `focus on ${iso}`).toBe(isoToDay(iso)));

test("every Jalali and Gregorian day reads back as it was written", () => {
  const from = isoToDay("2016-01-01") ?? 0;
  const wrong: string[] = [];
  for (let at = from; at < from + 365 * 16; at++) {
    for (const [locale, system] of [
      ["fa", "persian"],
      ["en", "gregory"],
    ] as const) {
      const text = formatNumeric(at, locale, system);
      if (parseNumeric(text, system) !== at) wrong.push(text);
    }
  }
  expect(wrong).toEqual([]);
});

describe("DatePicker, typed", () => {
  test("takes a date on Enter or leaving, refuses what is no date, clears", async () => {
    const seen = vi.fn();
    show(<Day seen={seen} min="2026-01-01" max="2027-12-31" />);
    await userEvent.fill(field(), "2026/2/5");
    await userEvent.keyboard("{Enter}");
    await vi.waitFor(() => expect(seen).toHaveBeenLastCalledWith("2026-02-05"));
    await expect.element(field()).toHaveValue("2026/02/05");
    for (const wrong of ["2026/02/30", "2025/12/31", "soon"]) {
      await userEvent.fill(field(), wrong);
      await userEvent.click(button("After"));
      await expect.element(field()).toHaveAttribute("aria-invalid", "true");
      await expect.element(field()).toHaveValue(wrong);
    }
    expect(seen).toHaveBeenCalledTimes(1);
    await userEvent.fill(field(), "2027-03-01");
    await userEvent.click(button("After"));
    await vi.waitFor(() => expect(seen).toHaveBeenLastCalledWith("2027-03-01"));
    await expect.element(field()).not.toHaveAttribute("aria-invalid", "true");
    await userEvent.fill(field(), "");
    await userEvent.click(button("After"));
    await vi.waitFor(() => expect(seen).toHaveBeenLastCalledWith(""));
  });

  test("in Jalali, a leap day exists only in a leap year", async () => {
    const seen = vi.fn();
    show(<Day seen={seen} />, { locale: "fa" });
    await userEvent.fill(field(), "۱۴۰۳/۱۲/۳۰");
    await userEvent.keyboard("{Enter}");
    await vi.waitFor(() => expect(seen).toHaveBeenLastCalledWith("2025-03-20"));
    await userEvent.fill(field(), "1404/12/30");
    await userEvent.keyboard("{Enter}");
    await expect.element(field()).toHaveAttribute("aria-invalid", "true");
    expect(seen).toHaveBeenCalledTimes(1);
  });
});

describe("DatePicker, picked", () => {
  test.each([
    ["en", "Choose date", "2026-12-31"],
    ["fa", "انتخاب تاریخ", "2026-12-31"],
  ] as const)("by mouse (%s): the day is taken, the calendar closes", async (locale, open, target) => {
    const seen = vi.fn();
    show(<Day start="2026-12-28" seen={seen} />, { locale });
    await userEvent.click(button(open));
    const popup = await opened("dialog");
    await expect.element(popup).toHaveAccessibleName(/./);
    await expectFocusOn("2026-12-28");
    await expectAccessible();
    await userEvent.click(day(target));
    await closed("dialog");
    expect(seen).toHaveBeenCalledExactlyOnceWith(target);
  });

  test("by keyboard: focus comes back to the button", async () => {
    const seen = vi.fn();
    show(<Day start="2026-12-28" seen={seen} />);
    await expect.element(field()).toBeVisible();
    (button("Choose date").element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await opened("dialog");
    await expectFocusOn("2026-12-28");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await closed("dialog");
    expect(seen).toHaveBeenCalledExactlyOnceWith("2027-01-04");
    await vi.waitFor(() => expect(focused()).toBe(button("Choose date").element()));
    await userEvent.keyboard("{Enter}");
    await opened("dialog");
    await userEvent.keyboard("{Escape}");
    await closed("dialog");
    await vi.waitFor(() => expect(focused()).toBe(button("Choose date").element()));
  });

  test("with a footer, a day counts only after Apply", async () => {
    const seen = vi.fn();
    show(<Day start="2026-12-28" seen={seen} showFooter />);
    await userEvent.click(button("Choose date"));
    await opened("dialog");
    await userEvent.click(day("2026-12-10"));
    await userEvent.click(button("Cancel"));
    await closed("dialog");
    expect(seen).not.toHaveBeenCalled();
    await userEvent.click(button("Choose date"));
    await opened("dialog");
    await vi.waitFor(() => expect(day("2026-12-28").element().hasAttribute("data-selected")).toBe(true));
    await userEvent.click(day("2026-12-10"));
    await expectAccessible();
    await userEvent.click(button("Apply"));
    await closed("dialog");
    expect(seen).toHaveBeenCalledExactlyOnceWith("2026-12-10");
  });
});

describe("Calendar", () => {
  function One({
    start = "2026-12-28",
    seen = () => {},
    ...props
  }: { start?: string; seen?: (v: unknown) => void } & Partial<CalendarProps>) {
    const [value, setValue] = useState<string | DateRange>(start);
    return (
      <div style={{ width: 320 }}>
        <Calendar
          {...props}
          value={value}
          onValueChange={(next) => {
            seen(next);
            setValue(next);
          }}
        />
      </div>
    );
  }
  const enter = async (iso: string) => {
    await vi.waitFor(() => day(iso));
    (day(iso).element() as HTMLElement).focus();
  };

  test("keys go by day, week, month and year", async () => {
    show(<One />);
    await enter("2026-12-28");
    for (const [key, to] of [
      ["{ArrowRight}", "2026-12-29"],
      ["{ArrowLeft}", "2026-12-28"],
      ["{ArrowDown}", "2027-01-04"],
      ["{ArrowUp}", "2026-12-28"],
      ["{Home}", "2026-12-27"],
      ["{End}", "2027-01-02"],
      ["{PageUp}", "2026-12-02"],
      ["{PageDown}", "2027-01-02"],
      ["{Shift>}{PageDown}{/Shift}", "2028-01-02"],
    ] as const) {
      await userEvent.keyboard(key);
      await expectFocusOn(to);
    }
  });

  test("in Persian the arrows turn around and the week starts on Saturday", async () => {
    show(<One />, { locale: "fa" });
    await enter("2026-12-28");
    for (const [key, to] of [
      ["{ArrowLeft}", "2026-12-29"],
      ["{ArrowRight}", "2026-12-28"],
      ["{Home}", "2026-12-26"],
      ["{End}", "2027-01-01"],
    ] as const) {
      await userEvent.keyboard(key);
      await expectFocusOn(to);
    }
  });

  test("the list of months takes focus and gives it to the days again", async () => {
    show(<One />);
    await enter("2026-12-28");
    (button("December 2026").element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await expect.element(button("Mar")).toBeVisible();
    await vi.waitFor(() => expect(focused(), "focus is on this month").toBe(button("Dec").element()));
    await expectAccessible();
    await userEvent.click(button("Previous year"));
    await userEvent.click(button("Mar"));
    await expect.element(button("March 2025")).toBeVisible();
    await expectFocusOn("2025-03-28");
  });

  test("days that are not allowed cannot be chosen", async () => {
    const seen = vi.fn();
    show(<One seen={seen} min="2026-12-10" max="2027-01-05" disabledDates={(iso) => iso === "2026-12-24"} />);
    await enter("2026-12-28");
    await userEvent.click(day("2026-12-24"), { force: true });
    await userEvent.click(day("2026-12-09"), { force: true });
    await expect.element(button("Previous month")).toBeDisabled();
    await userEvent.click(button("Next month"));
    await expect.element(button("Next month")).toBeDisabled();
    await userEvent.click(day("2027-01-06"), { force: true });
    expect(seen).not.toHaveBeenCalled();
    await userEvent.click(day("2027-01-05"));
    expect(seen).toHaveBeenCalledExactlyOnceWith("2027-01-05");
  });

  test.each(["light", "dark"] as const)("every kind of day is readable, %s", async (theme) => {
    show(
      <div style={{ width: 320 }}>
        <Calendar
          mode="range"
          value={{ from: "2026-12-08", to: "2026-12-20" }}
          min="2026-12-03"
          onValueChange={() => {}}
        />
      </div>,
      { theme },
    );
    await vi.waitFor(() => day("2026-12-10"));
    await expectAccessible();
    for (const iso of ["2026-12-25", "2027-01-02"]) {
      await userEvent.hover(day(iso));
      await settle(200);
      await expectAccessible();
    }
  });
});

describe("DateRangePicker", () => {
  const trigger = () => page.getByRole("button", { name: /Period/ });

  test("an earlier second day becomes the start; half a range is never sent", async () => {
    const seen = vi.fn();
    show(<Period start={{ from: "2026-12-10", to: "2026-12-12" }} seen={seen} />);
    await userEvent.click(trigger());
    const popup = await opened("dialog");
    await expect.element(popup).toHaveAccessibleName(/./);
    await expectAccessible();
    await userEvent.click(day("2026-12-20"));
    await settle(200);
    expect(seen).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    await closed("dialog");
    expect(seen).not.toHaveBeenCalled();
    await userEvent.click(trigger());
    await opened("dialog");
    await userEvent.click(day("2026-12-20"));
    await userEvent.click(day("2026-12-15"));
    await closed("dialog");
    expect(seen).toHaveBeenCalledExactlyOnceWith({ from: "2026-12-15", to: "2026-12-20" });
    await expect.element(trigger()).toHaveTextContent("Dec 15, 2026 – Dec 20, 2026");
  });

  test("by keyboard over two months, in Persian", async () => {
    const seen = vi.fn();
    show(<Period start={{ from: "2026-12-28", to: "2026-12-29" }} seen={seen} />, { locale: "fa" });
    await expect.element(trigger()).toBeVisible();
    (trigger().element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await opened("dialog");
    await expectFocusOn("2026-12-28");
    await userEvent.keyboard("{Enter}");
    // Into the second month.
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}");
    await expectFocusOn("2027-01-25");
    await userEvent.keyboard("{Enter}");
    await closed("dialog");
    expect(seen).toHaveBeenCalledExactlyOnceWith({ from: "2026-12-28", to: "2027-01-25" });
    await vi.waitFor(() => expect(focused()).toBe(trigger().element()));
  });

  test("ready ranges: arrows go through them, one press applies", async () => {
    const seen = vi.fn();
    show(
      <Period
        seen={seen}
        presets={[
          { id: "a", label: "First week", range: () => ({ from: "2026-12-01", to: "2026-12-07" }) },
          { id: "b", label: "Second week", range: () => ({ from: "2026-12-08", to: "2026-12-14" }) },
        ]}
      />,
    );
    await userEvent.click(trigger());
    await opened("dialog");
    const first = page.getByRole("option", { name: "First week" });
    await userEvent.hover(first);
    await expectAccessible();
    (first.element() as HTMLElement).focus();
    await userEvent.keyboard("{ArrowDown}");
    await vi.waitFor(() =>
      expect(focused()).toBe(page.getByRole("option", { name: "Second week" }).element()),
    );
    await userEvent.keyboard("{Enter}");
    await closed("dialog");
    expect(seen).toHaveBeenCalledExactlyOnceWith({ from: "2026-12-08", to: "2026-12-14" });
  });
});
