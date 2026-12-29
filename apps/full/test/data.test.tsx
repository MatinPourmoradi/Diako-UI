import {
  DataTable,
  FilterBar,
  KanbanBoard,
  KanbanCard,
  SegmentedControl,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  TreeView,
  UserCell,
  type DataTableProps,
  type KanbanColumn,
  type TreeNode,
} from "diakokit";
import { useState } from "react";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import {
  button,
  closed,
  expectAccessible,
  expectFocusOn,
  focused,
  opened,
  settle,
  show,
} from "./overlays.tsx";

const element = (selector: string) =>
  vi.waitFor(() => {
    const found = document.querySelector<HTMLElement>(selector);
    if (!found) throw new Error(`no ${selector}`);
    return found;
  });

describe("DataTable", () => {
  interface Person {
    id: string;
    name: string;
    age: number | null;
  }
  const people: Person[] = [
    { id: "1", name: "Noor", age: 41 },
    { id: "2", name: "iris", age: null },
    { id: "3", name: "Sam 10", age: 9 },
    { id: "4", name: "Sam 9", age: 30 },
    { id: "5", name: "Ada", age: 100 },
  ];
  function People({
    onSelect,
    ...props
  }: { onSelect?: (ids: string[]) => void } & Partial<DataTableProps<Person>>) {
    const [selected, setSelected] = useState<string[]>([]);
    return (
      <DataTable
        aria-label="People"
        rows={people}
        getRowId={(row) => row.id}
        rowLabel={(row) => `Select ${row.name}`}
        selectable
        selected={selected}
        onSelectedChange={(ids) => {
          setSelected(ids);
          onSelect?.(ids);
        }}
        columns={[
          {
            id: "name",
            header: "Name",
            cell: (row) => row.name,
            sortValue: (row) => row.name,
            primary: true,
          },
          {
            id: "age",
            header: "Age",
            cell: (row) => row.age ?? "–",
            sortValue: (row) => row.age,
            align: "end",
          },
          {
            id: "note",
            header: "Note",
            cell: (row) => <UserCell name={row.name} meta={`${row.id}@example.com`} />,
            muted: true,
          },
        ]}
        {...props}
      />
    );
  }
  const names = () =>
    [...document.querySelectorAll("tbody tr")].map((row) => row.querySelectorAll("td")[1]?.textContent);
  const expectNames = (...expected: string[]) => vi.waitFor(() => expect(names()).toEqual(expected));
  const header = (name: string) => page.getByRole("columnheader", { name });

  test("sorts up, down and off; numbers in words count, empty ones go last", async () => {
    show(<People />);
    await expectNames("Noor", "iris", "Sam 10", "Sam 9", "Ada");
    await userEvent.click(button("Name"));
    await expectNames("Ada", "iris", "Noor", "Sam 9", "Sam 10");
    await expect.element(header("Name")).toHaveAttribute("aria-sort", "ascending");
    await userEvent.keyboard("{Tab}{Shift>}{Tab}{/Shift}");
    await userEvent.click(button("Name"));
    await expectNames("Sam 10", "Sam 9", "Noor", "iris", "Ada");
    await expect.element(header("Name")).toHaveAttribute("aria-sort", "descending");
    await userEvent.click(button("Name"));
    await expectNames("Noor", "iris", "Sam 10", "Sam 9", "Ada");
    (button("Age").element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await expectNames("Sam 10", "Sam 9", "Noor", "Ada", "iris");
    await userEvent.keyboard("{Enter}");
    await expectNames("Ada", "Noor", "Sam 9", "Sam 10", "iris");
    await expectAccessible();
  });

  test("selects one, all on the page, and keeps choices from other pages", async () => {
    const onSelect = vi.fn();
    show(<People pageSize={2} onSelect={onSelect} />);
    const all = page.getByRole("checkbox", { name: "Select all rows" });
    await userEvent.click(page.getByRole("checkbox", { name: "Select Noor" }));
    expect(onSelect).toHaveBeenLastCalledWith(["1"]);
    await expect.element(all).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(button("Next page"));
    await expectNames("Sam 10", "Sam 9");
    await expect.element(page.getByText("Showing 3–4 of 5")).toBeVisible();
    await expect.element(all).toHaveAttribute("aria-checked", "false");
    await userEvent.click(all);
    expect(onSelect).toHaveBeenLastCalledWith(["1", "3", "4"]);
    await userEvent.click(all);
    expect(onSelect).toHaveBeenLastCalledWith(["1"]);
    await userEvent.click(button("Page 3"));
    await expectNames("Ada");
    await expect.element(button("Next page")).toBeDisabled();
    // A new order starts from the first page.
    await userEvent.click(button("Name"));
    await expectNames("Ada", "iris");
    await expect.element(button("Previous page")).toBeDisabled();
  });

  test("goes to a page that exists when the rows get fewer", async () => {
    function Filtered() {
      const [rows, setRows] = useState(people);
      return (
        <>
          <button type="button" onClick={() => setRows(people.slice(0, 3))}>
            Filter
          </button>
          <People rows={rows} pageSize={2} />
        </>
      );
    }
    show(<Filtered />);
    await userEvent.click(button("Page 3"));
    await expectNames("Ada");
    await userEvent.click(button("Filter"));
    await expectNames("Sam 10");
    await expect.element(page.getByText("Showing 3–3 of 3")).toBeVisible();
  });

  test.each(["light", "dark"] as const)(
    "the row under the pointer and a chosen row are readable, %s",
    async (theme) => {
      show(<People />, { theme });
      await userEvent.click(page.getByRole("checkbox", { name: "Select Noor" }));
      for (const name of ["Noor", "Ada"]) {
        await userEvent.hover(page.getByRole("cell", { name, exact: true }).first());
        await settle(200);
        await expectAccessible();
      }
    },
  );
});

describe("KanbanBoard", () => {
  interface Task {
    id: string;
    title: string;
  }
  const task = (id: string): Task => ({ id, title: `Task ${id}` });
  const start: KanbanColumn<Task>[] = [
    { id: "todo", title: "To do", cards: [task("a"), task("b"), task("c")] },
    { id: "doing", title: "Doing", cards: [task("d")] },
    { id: "done", title: "Done", cards: [] },
  ];
  function Board({ onMove }: { onMove: (...move: [string, string, number]) => void }) {
    const [columns, setColumns] = useState(start);
    return (
      <div className="w-[900px]">
        <KanbanBoard
          aria-label="Tasks"
          columns={columns}
          getCardLabel={(card) => card.title}
          renderCard={(card) => <KanbanCard title={card.title} meta="Friday" />}
          onMove={(id, to, index) => {
            onMove(id, to, index);
            setColumns((old) => {
              const card = old.flatMap((column) => column.cards).find((one) => one.id === id);
              return old.map((column) => {
                const cards = column.cards.filter((one) => one.id !== id);
                if (column.id === to && card) cards.splice(index, 0, card);
                return { ...column, cards };
              });
            });
          }}
        />
      </div>
    );
  }
  const card = (id: string) => element(`[data-kanban-card="${id}"]`);
  const board = () =>
    [...document.querySelectorAll("section")].map((section) =>
      [...section.querySelectorAll<HTMLElement>("[data-kanban-card]")]
        .map((one) => one.dataset.kanbanCard)
        .join(""),
    );
  const expectBoard = (...expected: string[]) => vi.waitFor(() => expect(board()).toEqual(expected));
  const said = () => document.querySelector("[aria-live=assertive]")?.textContent;

  test("by keyboard: lift, move, drop; focus stays on the card and every step is told", async () => {
    const onMove = vi.fn();
    show(<Board onMove={onMove} />);
    (await card("a")).focus();
    await expectAccessible();
    await userEvent.keyboard(" ");
    await vi.waitFor(() => expect(said()).toContain("Lifted Task a. To do, position 1 of 3."));
    await userEvent.keyboard("{ArrowDown}");
    await expectBoard("bac", "d", "");
    await userEvent.keyboard("{ArrowRight}");
    await expectBoard("bc", "da", "");
    await vi.waitFor(() => expect(said()).toBe("Doing, position 2 of 2"));
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    await expectBoard("bc", "d", "a");
    expect(onMove, "nothing moves before the drop").not.toHaveBeenCalled();
    await userEvent.keyboard(" ");
    expect(onMove).toHaveBeenCalledExactlyOnceWith("a", "done", 0);
    await expectBoard("bc", "d", "a");
    await expectFocusOn(await card("a"));
    await vi.waitFor(() => expect(said()).toContain("Task a moved to Done, position 1 of 1."));
  });

  test("Escape and leaving with Tab put a lifted card back", async () => {
    const onMove = vi.fn();
    show(<Board onMove={onMove} />);
    (await card("b")).focus();
    await userEvent.keyboard("{Enter}{ArrowRight}");
    await expectBoard("ac", "bd".split("").reverse().join(""), "");
    await userEvent.keyboard("{Escape}");
    await expectBoard("abc", "d", "");
    await expectFocusOn(await card("b"));
    await userEvent.keyboard(" {ArrowUp}");
    await expectBoard("bac", "d", "");
    await userEvent.keyboard("{Tab}");
    await expectBoard("abc", "d", "");
    expect(onMove).not.toHaveBeenCalled();
  });

  test("in a Persian board the arrows follow the reading direction", async () => {
    const onMove = vi.fn();
    show(<Board onMove={onMove} />, { locale: "fa" });
    (await card("a")).focus();
    await userEvent.keyboard(" {ArrowRight}");
    await expectBoard("abc", "d", "");
    await userEvent.keyboard("{ArrowLeft} ");
    expect(onMove).toHaveBeenCalledExactlyOnceWith("a", "doing", 0);
  });

  test("the Move menu sends a card to the end of a column and keeps focus on it", async () => {
    const onMove = vi.fn();
    show(<Board onMove={onMove} />);
    (await card("a")).focus();
    await userEvent.keyboard("{Tab}{Enter}");
    await opened("menu");
    await userEvent.keyboard("{Enter}");
    await closed("menu");
    expect(onMove).toHaveBeenCalledExactlyOnceWith("a", "doing", 1);
    await expectBoard("bc", "da", "");
    await settle(300);
    await expectFocusOn(await card("a"));
  });

  /** A pointer that goes down on a card and then to another place, in steps. */
  async function drag(from: HTMLElement, to: { x: number; y: number }, pointerType = "mouse", hold = 0) {
    const box = from.getBoundingClientRect();
    const at = { x: box.left + 20, y: box.top + 10 };
    const fire = (target: EventTarget, type: string, x: number, y: number) =>
      target.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          clientX: x,
          clientY: y,
          button: 0,
          pointerType,
        }),
      );
    fire(from, "pointerdown", at.x, at.y);
    await settle(hold);
    for (let step = 1; step <= 5; step++) {
      fire(window, "pointermove", at.x + ((to.x - at.x) * step) / 5, at.y + ((to.y - at.y) * step) / 5);
      await settle(30);
    }
    return () => fire(window, "pointerup", to.x, to.y);
  }
  const middle = (one: Element) => {
    const { left, top, width, height } = one.getBoundingClientRect();
    return { x: left + width / 2, y: top + height / 2 };
  };

  test("by mouse: a card is dragged to another column and within its own", async () => {
    const onMove = vi.fn();
    show(<Board onMove={onMove} />);
    const drop = await drag(await card("a"), middle(await element("section:nth-of-type(3) ul")));
    await expectBoard("bc", "d", "a");
    drop();
    await vi.waitFor(() => expect(onMove).toHaveBeenCalledExactlyOnceWith("a", "done", 0));
    await settle(400);
    const last = (await card("c")).getBoundingClientRect();
    (await drag(await card("b"), { x: last.left + 20, y: last.bottom + 5 }))();
    await vi.waitFor(() => expect(onMove).toHaveBeenLastCalledWith("b", "todo", 1));
    await expectBoard("cb", "d", "a");
  });

  test("Escape while dragging puts it back", async () => {
    const onMove = vi.fn();
    show(<Board onMove={onMove} />);
    const drop = await drag(await card("a"), middle(await element("section:nth-of-type(3) ul")));
    await expectBoard("bc", "d", "a");
    await userEvent.keyboard("{Escape}");
    await expectBoard("abc", "d", "");
    drop();
    await settle(100);
    expect(onMove).not.toHaveBeenCalled();
  });

  test("on touch, a swipe scrolls; only a held finger drags", async () => {
    const onMove = vi.fn();
    show(<Board onMove={onMove} />);
    const to = middle(await element("section:nth-of-type(3) ul"));
    (await drag(await card("a"), to, "touch"))();
    await settle(100);
    expect(onMove).not.toHaveBeenCalled();
    (await drag(await card("a"), to, "touch", 350))();
    await vi.waitFor(() => expect(onMove).toHaveBeenCalledExactlyOnceWith("a", "done", 0));
  });
});

describe("TreeView", () => {
  const nodes: TreeNode[] = [
    {
      id: "docs",
      label: "Docs",
      meta: "31 files",
      children: [
        { id: "read", label: "Read" },
        { id: "write", label: "Write" },
        { id: "old", label: "Archive", children: [{ id: "purge", label: "Purge" }] },
      ],
    },
    { id: "team", label: "Team", meta: "84 files" },
    { id: "bills", label: "Bills", disabled: true },
  ];
  const item = (id: string) => element(`[data-tree-id="${id}"]`);
  const expectOn = async (id: string) => expectFocusOn(await item(id));

  test.each([
    ["en", "{ArrowRight}", "{ArrowLeft}"],
    ["fa", "{ArrowLeft}", "{ArrowRight}"],
  ] as const)("arrows open, close and move (%s)", async (locale, deeper, back) => {
    const onSelect = vi.fn();
    show(<TreeView aria-label="Files" nodes={nodes} onSelect={onSelect} />, { locale });
    (await item("docs")).focus();
    await userEvent.keyboard(deeper);
    await item("read");
    await expectOn("docs");
    await userEvent.keyboard(deeper);
    await expectOn("read");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}" + deeper + deeper);
    await expectOn("purge");
    await expectAccessible();
    await userEvent.keyboard("{Enter}");
    expect(onSelect).toHaveBeenLastCalledWith("purge");
    await userEvent.keyboard(back);
    await expectOn("old");
    await userEvent.keyboard(back + back);
    await expectOn("docs");
    await userEvent.keyboard(back);
    await vi.waitFor(() => expect(document.querySelector('[data-tree-id="read"]')).toBeNull());
    await userEvent.keyboard("{End}");
    await expectOn("bills");
    onSelect.mockClear();
    await userEvent.keyboard("{Enter} ");
    expect(onSelect, "a disabled row").not.toHaveBeenCalled();
    await userEvent.keyboard("{Home}");
    await expectOn("docs");
  });

  test("a branch is reported as checked only when everything under it is", async () => {
    const seen = vi.fn();
    function Rights() {
      const [checked, setChecked] = useState<string[]>([]);
      return (
        <TreeView
          aria-label="Rights"
          nodes={nodes}
          defaultExpandedIds={["docs", "old"]}
          checkable
          checkedIds={checked}
          onCheckedChange={(ids) => {
            seen([...ids].sort());
            setChecked(ids);
          }}
        />
      );
    }
    show(<Rights />);
    await userEvent.click(page.getByText("Docs", { exact: true }));
    expect(seen).toHaveBeenLastCalledWith(["docs", "old", "purge", "read", "write"]);
    await userEvent.click(page.getByText("Write"));
    expect(seen, "docs is no longer whole").toHaveBeenLastCalledWith(["old", "purge", "read"]);
    expect((await item("docs")).getAttribute("aria-checked")).toBe("mixed");
    await expectAccessible();
    (await item("write")).focus();
    await userEvent.keyboard(" ");
    expect(seen, "whole again").toHaveBeenLastCalledWith(["docs", "old", "purge", "read", "write"]);
    await userEvent.click(page.getByText("Purge"));
    expect(seen).toHaveBeenLastCalledWith(["read", "write"]);
  });

  test("checking a branch leaves what is disabled in it alone", async () => {
    const seen = vi.fn();
    function Rights() {
      const [checked, setChecked] = useState<string[]>([]);
      return (
        <TreeView
          aria-label="Rights"
          nodes={[
            {
              id: "all",
              label: "All",
              children: [
                { id: "view", label: "View" },
                { id: "admin", label: "Admin", disabled: true },
              ],
            },
          ]}
          defaultExpandedIds={["all"]}
          checkable
          checkedIds={checked}
          onCheckedChange={(ids) => {
            seen(ids);
            setChecked(ids);
          }}
        />
      );
    }
    show(<Rights />);
    await userEvent.click(page.getByText("All"));
    expect(seen).toHaveBeenLastCalledWith(["view"]);
    await userEvent.click(page.getByText("All"));
    expect(seen, "and off again").toHaveBeenLastCalledWith([]);
  });

  test.each(["light", "dark"] as const)("the row under the pointer is readable, %s", async (theme) => {
    show(<TreeView aria-label="Files" nodes={nodes} selectedId="docs" onSelect={() => {}} />, { theme });
    for (const label of ["Docs", "Team"]) {
      await userEvent.hover(page.getByText(label));
      await settle(200);
      await expectAccessible();
    }
  });
});

describe("Tabs and SegmentedControl", () => {
  const directions = [
    ["en", "{ArrowRight}", "{ArrowLeft}"],
    ["fa", "{ArrowLeft}", "{ArrowRight}"],
  ] as const;
  const tab = (name: string) => page.getByRole("tab", { name: new RegExp(`^${name}`) });
  const radio = (name: string) => page.getByRole("radio", { name });

  test.each(directions)(
    "tabs: arrows go through them and skip a disabled one (%s)",
    async (locale, on, back) => {
      const onValue = vi.fn();
      show(
        <Tabs defaultValue="one" onValueChange={onValue}>
          <TabList aria-label="Views">
            <Tab value="one">One</Tab>
            <Tab value="two" disabled>
              Two
            </Tab>
            <Tab value="three" badge="4">
              Three
            </Tab>
          </TabList>
          <TabPanel value="one">First</TabPanel>
          <TabPanel value="two">Second</TabPanel>
          <TabPanel value="three">Third</TabPanel>
        </Tabs>,
        { locale },
      );
      await expect.element(page.getByText("First")).toBeVisible();
      (tab("One").element() as HTMLElement).focus();
      await userEvent.keyboard(on);
      // A disabled tab may take focus, but never opens.
      if (focused() === tab("Two").element()) {
        await userEvent.keyboard("{Enter}");
        await expect.element(page.getByText("First")).toBeVisible();
        await userEvent.keyboard(on);
      }
      await expectFocusOn(tab("Three").element());
      await userEvent.keyboard("{Enter}");
      await expect.element(page.getByText("Third")).toBeVisible();
      expect(onValue).toHaveBeenCalledExactlyOnceWith("three");
      await userEvent.keyboard("{Home}{Enter}");
      await expect.element(page.getByText("First")).toBeVisible();
      await userEvent.keyboard(back);
      await expectFocusOn(tab("Three").element());
      await expectAccessible();
    },
  );

  test.each(directions)(
    "segments: arrows choose, in the reading direction (%s)",
    async (locale, on, back) => {
      const onChange = vi.fn();
      function View() {
        const [value, setValue] = useState("day");
        return (
          <SegmentedControl
            aria-label="Range"
            value={value}
            onChange={(next) => {
              onChange(next);
              setValue(next);
            }}
            options={[
              { value: "day", label: "Day" },
              { value: "week", label: "Week" },
              { value: "month", label: "Month" },
            ]}
          />
        );
      }
      show(<View />, { locale });
      await expect.element(radio("Day")).toBeVisible();
      (radio("Day").element() as HTMLElement).focus();
      await userEvent.keyboard(on);
      await vi.waitFor(() => expect(onChange).toHaveBeenLastCalledWith("week"));
      await expectFocusOn(radio("Week").element());
      await userEvent.keyboard(back);
      await vi.waitFor(() => expect(onChange).toHaveBeenLastCalledWith("day"));
      await userEvent.click(radio("Month"));
      expect(onChange).toHaveBeenLastCalledWith("month");
      await expectAccessible();
    },
  );
});

describe("FilterBar", () => {
  function Bar({ onAdd }: { onAdd?: (id?: string) => void }) {
    const [filters, setFilters] = useState([
      { id: "status", field: "Status", value: "Paid" },
      { id: "city", field: "City", value: "Rome" },
      { id: "plan", field: "Plan", value: "Pro" },
    ]);
    return (
      <FilterBar
        filters={filters}
        onRemove={(id) => setFilters(filters.filter((filter) => filter.id !== id))}
        onClear={() => setFilters([])}
        fields={[{ id: "date", label: "Date" }]}
        onAdd={onAdd}
      />
    );
  }

  test("removing by keyboard leaves focus on the next thing in the bar", async () => {
    show(<Bar onAdd={() => {}} />);
    const remove = (name: string) => button(`Remove filter ${name}`);
    await expect.element(remove("City: Rome")).toBeVisible();
    await expectAccessible();
    (remove("City: Rome").element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await vi.waitFor(() => expect(remove("City: Rome").query()).toBeNull());
    await expectFocusOn(remove("Plan: Pro").element());
    await userEvent.keyboard("{Tab}{Tab}");
    await expectFocusOn(button("Clear all").element());
    await userEvent.keyboard("{Enter}");
    await vi.waitFor(() => expect(remove("Plan: Pro").query()).toBeNull());
    await expectFocusOn(button("Add filter").element());
  });

  test("offers its fields in a menu", async () => {
    const onAdd = vi.fn();
    show(<Bar onAdd={onAdd} />);
    await userEvent.click(button("Add filter"));
    await opened("menu");
    await userEvent.click(page.getByRole("menuitem", { name: "Date" }));
    await closed("menu");
    expect(onAdd).toHaveBeenCalledExactlyOnceWith("date");
  });
});
