import {
  Combobox,
  DatePicker,
  DateRangePicker,
  FileUpload,
  FormField,
  InlineEdit,
  Input,
  Modal,
  NumberInput,
  OTPInput,
  PasswordInput,
  Rating,
  Select,
  Slider,
  TagInput,
  Textarea,
  type FileRejection,
} from "diakokit";
import { useState, type ReactElement, type ReactNode } from "react";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import {
  button,
  clickCorner,
  closed,
  expectAccessible,
  focused,
  opened,
  settle,
  show,
  waitFor,
} from "./overlays.tsx";

/** While its list is open, Base UI hides the rest of the page from screen readers; Tab closes it before it leaves. */
const OPEN_LIST = ["aria-hidden-focus"];

/** Keeps a controlled value, the way an app does. */
function Held<T>({ start, children }: { start: T; children: (value: T, set: (v: T) => void) => ReactNode }) {
  const [value, setValue] = useState(start);
  return children(value, setValue);
}

const CITIES = [
  { value: "paris", label: "Paris", description: "France" },
  { value: "rome", label: "Rome", description: "Italy" },
  { value: "oslo", label: "Oslo", description: "Norway", disabled: true },
  { value: "porto", label: "Porto", description: "Portugal" },
];

const box = (name: string) => page.getByRole("combobox", { name });
const textbox = (name: string) => page.getByRole("textbox", { name });
async function focusBefore() {
  await expect.element(button("Before")).toBeVisible();
  (button("Before").element() as HTMLElement).focus();
}

describe("FormField", () => {
  const nothing = () => {};
  const controls: [string, ReactElement][] = [
    ["Input", <Input />],
    ["Textarea", <Textarea />],
    ["PasswordInput", <PasswordInput />],
    ["NumberInput", <NumberInput />],
    ["Select", <Select options={CITIES} />],
    ["Combobox", <Combobox options={CITIES} value={null} onValueChange={nothing} />],
    ["TagInput", <TagInput value={["a"]} onValueChange={nothing} />],
    ["TagInput with options", <TagInput options={CITIES} value={["rome"]} onValueChange={nothing} />],
    ["DatePicker", <DatePicker value="2026-12-28" onValueChange={nothing} />],
    ["DateRangePicker", <DateRangePicker onValueChange={nothing} />],
    ["OTPInput", <OTPInput value="" onValueChange={nothing} />],
  ];

  /** The box that is drawn around a control. */
  const edge = (element: Element): Element =>
    getComputedStyle(element).borderTopWidth === "0px" && element.parentElement
      ? edge(element.parentElement)
      : element;

  test.each(controls)("names, describes and marks %s", async (_name, control) => {
    function View() {
      const [error, setError] = useState<string>();
      return (
        <>
          <FormField label="Field" hint="A hint" error={error} required>
            {control}
          </FormField>
          <button type="button" onClick={() => setError("Not right")}>
            Check
          </button>
        </>
      );
    }
    show(<View />);
    await expect.element(page.getByText("A hint")).toBeVisible();
    await userEvent.click(page.getByText(/^Field/));
    // A click on the label also opens a list or a calendar that is a button.
    await settle(400);
    await userEvent.keyboard("{Escape}");
    const target = await waitFor(() => {
      const element = focused();
      if (!element?.matches("input, textarea, button[aria-haspopup], [role=combobox]"))
        throw new Error("a click on the label does not focus the control");
      return element as HTMLElement;
    });
    await expect.element(target).toHaveAccessibleName(/Field/);
    // The cells of a code are described together.
    const described = target.closest<HTMLElement>("[role=group][aria-describedby]") ?? target;
    await expect.element(described).toHaveAccessibleDescription(/A hint/);
    // A plain button may not have the attribute; there the name says it.
    if (target.matches("button:not([role])")) await expect.element(target).toHaveAccessibleName(/required/);
    else await expect.element(target).toHaveAttribute("aria-required", "true");
    const calm = getComputedStyle(edge(target)).borderTopColor;
    await userEvent.click(button("Check"));
    await expect.element(page.getByRole("alert")).toHaveTextContent("Not right");
    await expect.element(target).toHaveAttribute("aria-invalid", "true");
    await expect.element(described).toHaveAccessibleDescription(/Not right/);
    await waitFor(() => expect(getComputedStyle(edge(target)).borderTopColor, "a red edge").not.toBe(calm));
    await expectAccessible();
  });
});

test("a form sends what every field holds", async () => {
  const sent = vi.fn();
  const nothing = () => {};
  show(
    <form
      onSubmit={(event) => {
        event.preventDefault();
        sent([...new FormData(event.currentTarget)].map(([name, value]) => `${name}=${String(value)}`));
      }}
    >
      <Input aria-label="Name" name="name" defaultValue="Iris" />
      <NumberInput aria-label="Count" name="count" defaultValue={1200} />
      <Select aria-label="City" name="city" options={CITIES} defaultValue="rome" />
      <Combobox aria-label="Town" name="town" options={CITIES} value="paris" onValueChange={nothing} />
      <TagInput aria-label="Tags" name="tags" value={["a", "b"]} onValueChange={nothing} />
      <TagInput aria-label="Places" name="places" options={CITIES} value={["rome"]} onValueChange={nothing} />
      <Held start="2026-12-28">
        {(value, set) => <DatePicker aria-label="Day" name="day" value={value} onValueChange={set} />}
      </Held>
      <DateRangePicker
        aria-label="Period"
        name="period"
        value={{ from: "2026-12-01", to: "2026-12-05" }}
        onValueChange={nothing}
      />
      <OTPInput name="code" value="123456" onValueChange={nothing} />
      <Slider aria-label="Volume" name="volume" value={40} onValueChange={nothing} />
      <button type="submit">Send</button>
    </form>,
  );
  await userEvent.click(button("Send"));
  await waitFor(() => expect(sent).toHaveBeenCalled());
  const first = sent.mock.calls[0]?.[0] as string[];
  expect([...first].sort()).toEqual(
    [
      "city=rome",
      "code=123456",
      "count=1200",
      "day=2026-12-28",
      "name=Iris",
      "period=2026-12-01",
      "period=2026-12-05",
      "places=rome",
      "tags=a",
      "tags=b",
      "town=paris",
      "volume=40",
    ].sort(),
  );
  // Enter in a date field sends the date just typed, not the one before it.
  sent.mockClear();
  await userEvent.fill(textbox("Day"), "2027/01/02");
  await userEvent.keyboard("{Enter}");
  await waitFor(() => expect(sent).toHaveBeenCalledTimes(1));
  expect(sent.mock.calls[0]?.[0]).toContain("day=2027-01-02");
});

test("the placeholder of a soft field stays readable under the pointer", async () => {
  show(
    <>
      <Input aria-label="Name" variant="soft" placeholder="Your name" />
      <Select aria-label="City" variant="soft" options={CITIES} placeholder="A city" />
    </>,
  );
  for (const target of [textbox("Name"), box("City")]) {
    await userEvent.hover(target);
    await settle(250);
    await expectAccessible();
  }
});

describe("Select", () => {
  test("by keyboard: opens, skips what is disabled, jumps by letter, picks, gives focus back", async () => {
    const onValue = vi.fn();
    show(<Select aria-label="City" options={CITIES} onValueChange={onValue} />);
    await focusBefore();
    await userEvent.keyboard("{Tab}{Enter}");
    await opened("listbox");
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.querySelector("[data-highlighted]")).not.toBeNull());
    await expectAccessible();
    await userEvent.keyboard("por");
    await waitFor(() => expect(document.querySelector("[data-highlighted]")?.textContent).toContain("Porto"));
    await userEvent.keyboard("{Enter}");
    await closed("listbox");
    expect(onValue).toHaveBeenCalledExactlyOnceWith("porto");
    await waitFor(() => expect(focused()).toBe(box("City").element()));
    await expect.element(box("City")).toHaveTextContent("Porto");
    await userEvent.keyboard("{Enter}");
    await opened("listbox");
    await userEvent.keyboard("{Escape}");
    await closed("listbox");
    await waitFor(() => expect(focused()).toBe(box("City").element()));
    expect(onValue).toHaveBeenCalledTimes(1);
  });

  test("by mouse: picks, ignores what is disabled; several keep the list open", async () => {
    const onValue = vi.fn();
    const onValues = vi.fn();
    show(
      <>
        <Select aria-label="One" options={CITIES} onValueChange={onValue} />
        <Select aria-label="Many" multiple options={CITIES} onValuesChange={onValues} />
      </>,
    );
    await userEvent.click(box("One"));
    await opened("listbox");
    await userEvent.click(page.getByRole("option", { name: /^Oslo/ }), { force: true });
    await settle(200);
    expect(onValue).not.toHaveBeenCalled();
    await userEvent.click(page.getByRole("option", { name: /^Rome/ }));
    await closed("listbox");
    expect(onValue).toHaveBeenCalledExactlyOnceWith("rome");
    await userEvent.click(box("Many"));
    await opened("listbox");
    await userEvent.click(page.getByRole("option", { name: /^Rome/ }));
    await userEvent.click(page.getByRole("option", { name: /^Paris/ }));
    expect(onValues).toHaveBeenLastCalledWith(["rome", "paris"]);
    await userEvent.keyboard("{Escape}");
    await closed("listbox");
    await expect.element(box("Many")).toHaveTextContent("Rome, Paris");
  });
});

describe("Combobox", () => {
  test("filters, picks with Enter, clears, and drops text that is not a choice", async () => {
    const onValue = vi.fn();
    show(
      <Held<string | null> start={null}>
        {(value, set) => (
          <Combobox
            aria-label="City"
            options={CITIES}
            value={value}
            onValueChange={(next) => {
              onValue(next);
              set(next);
            }}
          />
        )}
      </Held>,
    );
    await userEvent.click(box("City"));
    await userEvent.keyboard("po");
    await waitFor(() => expect(page.getByRole("option").elements()).toHaveLength(1));
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.querySelector("[data-highlighted]")).not.toBeNull());
    await expectAccessible(OPEN_LIST);
    await userEvent.keyboard("{Enter}");
    await closed("listbox");
    expect(onValue).toHaveBeenLastCalledWith("porto");
    await expect.element(box("City")).toHaveValue("Porto");
    await userEvent.fill(box("City"), "Portxx");
    await expect.element(page.getByText("No results")).toBeVisible();
    await expectAccessible(OPEN_LIST);
    await clickCorner();
    await closed("listbox");
    await expect.element(box("City")).toHaveValue("Porto");
    await userEvent.click(button("Clear"));
    await expect.element(box("City")).toHaveValue("");
    expect(onValue).toHaveBeenLastCalledWith(null);
  });

  test("Escape closes the list, then its dialog, and never throws the choice away", async () => {
    const onValue = vi.fn();
    const onOpenChange = vi.fn();
    show(
      <Modal open onOpenChange={onOpenChange} title="Edit">
        <Combobox aria-label="City" options={CITIES} value="rome" onValueChange={onValue} />
      </Modal>,
    );
    await opened("dialog");
    await userEvent.fill(box("City"), "par");
    await opened("listbox");
    await userEvent.keyboard("{Escape}");
    await closed("listbox");
    await expect.element(box("City")).toHaveValue("Rome");
    expect(onOpenChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false));
    await expect.element(box("City")).toHaveValue("Rome");
    expect(onValue).not.toHaveBeenCalled();
  });

  test("offers to create what is not there", async () => {
    const onCreate = vi.fn();
    show(
      <Combobox
        aria-label="City"
        options={CITIES}
        value={null}
        onValueChange={() => {}}
        creatable
        onCreate={onCreate}
      />,
    );
    await userEvent.click(box("City"));
    await userEvent.keyboard("Bern");
    await userEvent.click(page.getByRole("option", { name: "Create “Bern”" }));
    await waitFor(() => expect(onCreate).toHaveBeenCalledExactlyOnceWith("Bern"));
  });
});

describe("TagInput", () => {
  test("free text: Enter, comma, paste-like text and leaving add; Backspace twice removes", async () => {
    const seen = vi.fn();
    show(
      <Held<string[]> start={[]}>
        {(value, set) => (
          <TagInput
            aria-label="Tags"
            value={value}
            onValueChange={(next) => {
              seen(next);
              set(next);
            }}
            max={5}
          />
        )}
      </Held>,
    );
    await userEvent.click(textbox("Tags"));
    await userEvent.keyboard("one{Enter}two,one{Enter}");
    expect(seen).toHaveBeenLastCalledWith(["one", "two"]);
    await expect.element(textbox("Tags")).toHaveValue("");
    await userEvent.fill(textbox("Tags"), "three، four");
    expect(seen).toHaveBeenLastCalledWith(["one", "two", "three", "four"]);
    await userEvent.keyboard("five");
    await userEvent.click(button("After"));
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(["one", "two", "three", "four", "five"]));
    await expect.element(textbox("Tags")).toHaveAttribute("readonly");
    await userEvent.click(textbox("Tags"));
    await userEvent.keyboard("{Backspace}");
    await expect.element(button("Remove five")).toBeVisible();
    await userEvent.keyboard("{Backspace}");
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(["one", "two", "three", "four"]));
    await userEvent.click(button("Remove two"));
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(["one", "three", "four"]));
    await waitFor(() => expect(focused()).toBe(textbox("Tags").element()));
    await expectAccessible();
  });

  test("with options: picks several, stops at the most, removes", async () => {
    const seen = vi.fn();
    show(
      <Held<string[]> start={[]}>
        {(value, set) => (
          <TagInput
            aria-label="Cities"
            options={CITIES}
            value={value}
            onValueChange={(next) => {
              seen(next);
              set(next);
            }}
            max={2}
          />
        )}
      </Held>,
    );
    await userEvent.click(box("Cities"));
    await userEvent.keyboard("ro");
    await userEvent.click(page.getByRole("option", { name: /^Rome/ }));
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(["rome"]));
    await expect.element(box("Cities")).toHaveValue("");
    // Base UI loses the first arrow when typing starts while the last list is still fading out, a tenth of a second.
    await waitFor(() => expect(document.querySelector('[role="listbox"]')).toBeNull());
    await userEvent.keyboard("par");
    await opened("listbox");
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.querySelector("[data-highlighted]")?.textContent).toContain("Paris"));
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(["rome", "paris"]));
    await expectAccessible(OPEN_LIST);
    await userEvent.keyboard("{Escape}");
    await closed("listbox");
    await userEvent.keyboard("{Escape}");
    await settle(200);
    expect(seen, "Escape does not throw the choices away").toHaveBeenLastCalledWith(["rome", "paris"]);
    await userEvent.click(button("Remove Rome"));
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(["paris"]));
  });
});

describe("OTPInput", () => {
  test("typing goes on, Backspace goes back, a wrong key is ignored", async () => {
    const onComplete = vi.fn();
    show(
      <Held start="">
        {(value, set) => <OTPInput length={4} value={value} onValueChange={set} onComplete={onComplete} />}
      </Held>,
    );
    await userEvent.click(textbox("Digit 1"));
    await userEvent.keyboard("1x2");
    await waitFor(() => expect(focused()).toBe(textbox("Digit 3").element()));
    await expect.element(textbox("Digit 2")).toHaveValue("2");
    await userEvent.keyboard("{Backspace}");
    await waitFor(() => expect(focused()).toBe(textbox("Digit 2").element()));
    await userEvent.keyboard("{Backspace}");
    await expect.element(textbox("Digit 2")).toHaveValue("");
    await userEvent.fill(textbox("Digit 1"), "9876");
    await waitFor(() => expect(onComplete).toHaveBeenCalledWith("9876"));
    await expectAccessible();
  });

  test("its arrows go left to right in a Persian panel too", async () => {
    show(<OTPInput length={4} value="1234" onValueChange={() => {}} />, { locale: "fa" });
    await userEvent.click(textbox("رقم ۱"));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(focused()).toBe(textbox("رقم ۲").element()));
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(focused()).toBe(textbox("رقم ۱").element()));
  });
});

describe("NumberInput", () => {
  test("steps by arrows and buttons, stops at its ends, takes typing", async () => {
    const seen = vi.fn();
    show(
      <NumberInput
        aria-label="Count"
        defaultValue={8}
        min={0}
        max={10}
        onValueChange={(next) => seen(next)}
      />,
    );
    await userEvent.click(textbox("Count"));
    await userEvent.keyboard("{ArrowUp}");
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(9));
    await userEvent.click(button("Increase"));
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(10));
    await expect.element(button("Increase")).toBeDisabled();
    await userEvent.click(button("Decrease"));
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(9));
    await userEvent.fill(textbox("Count"), "99");
    await userEvent.click(button("After"));
    await expect.element(textbox("Count")).toHaveValue("10");
    expect(seen).toHaveBeenLastCalledWith(10);
    await userEvent.fill(textbox("Count"), "");
    await userEvent.click(button("After"));
    expect(seen).toHaveBeenLastCalledWith(null);
    await expectAccessible();
  });
});

describe("InlineEdit", () => {
  test("Enter saves, Escape leaves it, focus returns to the text", async () => {
    const onSave = vi.fn();
    show(
      <Held start="Iris">
        {(value, set) => (
          <InlineEdit
            aria-label="Name"
            value={value}
            validate={(next) => (next ? undefined : "Write a name")}
            onSave={(next) => {
              onSave(next);
              set(next);
            }}
          />
        )}
      </Held>,
    );
    await userEvent.click(button("Edit name, Iris"));
    await waitFor(() => expect(focused()).toBe(textbox("Name").element()));
    await userEvent.keyboard("Noor{Escape}");
    await waitFor(() => expect(focused()).toBe(button("Edit name, Iris").element()));
    expect(onSave).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    await userEvent.fill(textbox("Name"), "");
    await userEvent.keyboard("{Enter}");
    await expect.element(page.getByRole("alert")).toHaveTextContent("Write a name");
    await expectAccessible();
    await userEvent.fill(textbox("Name"), " Noor ");
    await userEvent.click(button("Save"));
    await waitFor(() => expect(onSave).toHaveBeenCalledExactlyOnceWith("Noor"));
    await waitFor(() => expect(focused()).toBe(button("Edit name, Noor").element()));
  });

  test("shows why saving failed and keeps what was written", async () => {
    show(
      <InlineEdit
        aria-label="Name"
        value="Iris"
        onSave={() => Promise.reject(new Error("You are offline"))}
      />,
    );
    await userEvent.click(button("Edit name, Iris"));
    await userEvent.fill(textbox("Name"), "Noor");
    await userEvent.keyboard("{Enter}");
    await expect.element(page.getByRole("alert")).toHaveTextContent("You are offline");
    await expect.element(textbox("Name")).toHaveValue("Noor");
    expect(focused(), "still in the field").toBe(textbox("Name").element());
  });
});

describe("Slider", () => {
  const thumb = (name: string) => page.getByRole("slider", { name });
  test.each([
    ["en", "{ArrowRight}", "{ArrowLeft}"],
    ["fa", "{ArrowLeft}", "{ArrowRight}"],
  ] as const)("arrows follow the reading direction (%s)", async (locale, more, less) => {
    const saved = vi.fn();
    show(
      <Held<number | [number, number]> start={40}>
        {(value, set) => (
          <Slider aria-label="Volume" value={value} onValueChange={set} onValueCommitted={saved} step={5} />
        )}
      </Held>,
      { locale },
    );
    await focusBefore();
    await userEvent.keyboard("{Tab}");
    await waitFor(() => expect(focused()).toBe(thumb("Volume").element()));
    await userEvent.keyboard(more);
    await waitFor(() => expect(saved).toHaveBeenLastCalledWith(45));
    await userEvent.keyboard(less + less);
    await waitFor(() => expect(saved).toHaveBeenLastCalledWith(35));
    await userEvent.keyboard("{Home}");
    await waitFor(() => expect(saved).toHaveBeenLastCalledWith(0));
    await userEvent.keyboard("{End}");
    await waitFor(() => expect(saved).toHaveBeenLastCalledWith(100));
    await expectAccessible();
  });

  test("a click on the track moves the nearer thumb of a range", async () => {
    const seen = vi.fn();
    show(
      <Held<number | [number, number]> start={[20, 80]}>
        {(value, set) => (
          <div style={{ width: 300 }} data-testid="track">
            <Slider
              aria-label="Price"
              value={value}
              onValueChange={(next) => {
                seen(next);
                set(next);
              }}
            />
          </div>
        )}
      </Held>,
    );
    await userEvent.click(page.getByTestId("track"), { position: { x: 210, y: 10 } });
    await waitFor(() => expect(seen).toHaveBeenCalled());
    const [from, to] = seen.mock.lastCall?.[0] as [number, number];
    expect(from).toBe(20);
    expect(Math.abs(to - 70)).toBeLessThan(5);
  });

  test("names the two ends in the panel's language", async () => {
    show(<Slider aria-label="قیمت" value={[20, 80]} onValueChange={() => {}} />, { locale: "fa" });
    await expect.element(page.getByRole("slider").first()).toBeInTheDocument();
    for (const element of page.getByRole("slider").elements())
      expect(element.getAttribute("aria-label")).not.toMatch(/[a-z]/i);
  });
});

describe("Rating", () => {
  test("by mouse and by arrows", async () => {
    const seen = vi.fn();
    show(
      <Held start={0}>
        {(value, set) => (
          <Rating
            value={value}
            onValueChange={(next) => {
              seen(next);
              set(next);
            }}
          />
        )}
      </Held>,
    );
    await userEvent.click(page.getByRole("radio", { name: "3 stars" }));
    expect(seen).toHaveBeenLastCalledWith(3);
    (page.getByRole("radio", { name: "3 stars" }).element() as HTMLElement).focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(seen).toHaveBeenLastCalledWith(4));
    await expect.element(page.getByRole("radio", { name: "4 stars" })).toBeChecked();
    await expectAccessible();
  });
});

describe("FileUpload", () => {
  const csv = new File(["a,b"], "list.csv", { type: "text/csv" });
  const exe = new File(["x"], "tool.exe", { type: "application/octet-stream" });
  const big = new File([new Uint8Array(2 * 1024 * 1024)], "big.csv", { type: "text/csv" });

  test("chosen and dropped files are checked for kind and size", async () => {
    const onFiles = vi.fn<(files: File[]) => void>();
    const onReject = vi.fn<(files: FileRejection[]) => void>();
    show(
      <FileUpload
        accept=".csv"
        maxSizeMb={1}
        multiple
        hint="CSV, up to 1 MB"
        onFiles={onFiles}
        onReject={onReject}
      />,
    );
    await expect.element(page.getByText("CSV, up to 1 MB")).toBeVisible();
    await expectAccessible();
    const input = document.querySelector<HTMLInputElement>("input[type=file]");
    if (!input) throw new Error("no file input");
    await userEvent.upload(input, csv);
    await waitFor(() => expect(onFiles).toHaveBeenCalledTimes(1));
    await userEvent.upload(input, csv);
    await waitFor(() => expect(onFiles, "the same file again").toHaveBeenCalledTimes(2));

    const dataTransfer = new DataTransfer();
    for (const file of [csv, exe, big]) dataTransfer.items.add(file);
    const zone = document.querySelector("label[for]");
    const drag = (type: string) =>
      zone?.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer }));
    drag("dragenter");
    await waitFor(() => expect(zone?.getAttribute("data-drag")).toBe("true"));
    drag("drop");
    await waitFor(() => expect(zone?.getAttribute("data-drag")).toBeNull());
    expect(onFiles.mock.lastCall?.[0].map((file) => file.name)).toEqual(["list.csv"]);
    expect(onReject.mock.lastCall?.[0].map(({ file, reason }) => [file.name, reason])).toEqual([
      ["tool.exe", "type"],
      ["big.csv", "size"],
    ]);
  });
});
