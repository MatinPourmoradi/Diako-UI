import {
  Combobox,
  DatePicker,
  DiakoProvider,
  formatDate,
  InlineEdit,
  NumberInput,
  OTPInput,
  Pagination,
  TagInput,
} from "diakokit";
import { useState, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import "../src/styles.css";

let root: Root;
function show(content: ReactNode) {
  root = createRoot(document.body.appendChild(document.createElement("div")));
  root.render(<DiakoProvider locale="fa">{content}</DiakoProvider>);
}
afterEach(() => {
  root.unmount();
  document.body.replaceChildren();
});

test("a code typed with Persian or Arabic digits is read", async () => {
  const onComplete = vi.fn();
  function Code() {
    const [code, setCode] = useState("");
    return <OTPInput value={code} onValueChange={setCode} onComplete={onComplete} />;
  }
  show(<Code />);
  await userEvent.click(page.getByRole("textbox", { name: "رقم ۱" }));
  await userEvent.keyboard("۱۲۳٤٥٦");
  await vi.waitFor(() => expect(onComplete).toHaveBeenCalledWith("123456"));
});

test("numbers and Jalali dates are typed in Persian digits", async () => {
  const onNumber = vi.fn();
  const onDate = vi.fn();
  show(
    <>
      <NumberInput aria-label="تعداد" onValueChange={(value) => onNumber(value)} />
      <DatePicker aria-label="تاریخ" value="" onValueChange={onDate} />
    </>,
  );
  await userEvent.click(page.getByRole("textbox", { name: "تعداد" }));
  await userEvent.keyboard("۱۲۳۴");
  await vi.waitFor(() => expect(onNumber).toHaveBeenLastCalledWith(1234));
  await userEvent.click(page.getByRole("textbox", { name: "تاریخ" }));
  await userEvent.keyboard("۱۴۰۵/۱۰/۰۷{Enter}");
  await vi.waitFor(() => expect(onDate).toHaveBeenCalledWith("2026-12-28"));
});

test("a search finds ی and ک, whichever keyboard typed them", async () => {
  show(
    <>
      <Combobox
        aria-label="شهر"
        options={[{ value: "k", label: "کرمان" }]}
        value={null}
        onValueChange={() => {}}
      />
      <TagInput
        aria-label="برچسب"
        options={[{ value: "y", label: "یزد" }]}
        value={[]}
        onValueChange={() => {}}
      />
    </>,
  );
  await userEvent.fill(page.getByRole("combobox", { name: "شهر" }), "كر");
  await expect.element(page.getByRole("option", { name: "کرمان" })).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await userEvent.fill(page.getByRole("combobox", { name: "برچسب" }), "ي");
  await expect.element(page.getByRole("option", { name: "یزد" })).toBeVisible();
});

test("dates are in Persian order and built-in texts are Persian", async () => {
  expect(formatDate("2026-12-28", "fa", { dateStyle: "full" })).toBe("دوشنبه ۷ دی ۱۴۰۵");
  expect(formatDate("2026-12-28", "fa", { month: "long", year: "numeric" })).toBe("دی ۱۴۰۵");
  expect(formatDate("2026-12-28", "fa")).toBe("۷ دی ۱۴۰۵");
  show(<Pagination page={3} pageCount={16} onPageChange={() => {}} />);
  await expect.element(page.getByRole("button", { name: "صفحهٔ ۳" })).toBeVisible();
  await expect.element(page.getByRole("button", { name: "صفحهٔ بعد" })).toBeVisible();
});

test("a number edited in place shows and takes Persian digits", async () => {
  const onSave = vi.fn();
  show(<InlineEdit aria-label="موجودی" type="number" value="12.5" onSave={onSave} />);
  await userEvent.click(page.getByRole("button", { name: "ویرایش موجودی, ۱۲٫۵" }));
  await userEvent.keyboard("۳۴٫۲۵{Enter}");
  await vi.waitFor(() => expect(onSave).toHaveBeenCalledWith("34.25"));
});
