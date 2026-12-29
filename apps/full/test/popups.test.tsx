import {
  Button,
  Coachmark,
  DropdownMenu,
  HoverCard,
  NotificationPanel,
  Popover,
  PopoverClose,
  PopoverText,
  Tooltip,
  Tour,
  useToast,
  type ToastProps,
  type TooltipProps,
} from "diakokit";
import { useRef, useState, type ReactNode } from "react";
import { describe, expect, test, vi } from "vitest";
import { page, server, userEvent } from "vitest/browser";
import { button, clickCorner, closed, expectAccessible, focused, opened, settle, show } from "./overlays.tsx";

const POPUPS: { name: string; role: string; content: ReactNode }[] = [
  {
    name: "Popover",
    role: "dialog",
    content: (
      <Popover trigger={<Button>Open</Button>} title="Share">
        <PopoverText>Anyone with the link.</PopoverText>
        <PopoverClose render={<Button>Done</Button>} />
      </Popover>
    ),
  },
  {
    name: "NotificationPanel",
    role: "dialog",
    content: (
      <NotificationPanel
        trigger={<Button>Open</Button>}
        items={[
          { id: "1", content: "New order", time: "2 min ago", read: false },
          { id: "2", content: "Paid", time: "1 h ago", read: true, tone: "brand" },
        ]}
        tabs={[
          { value: "all", label: "All" },
          { value: "unread", label: "Unread" },
        ]}
        tab="all"
        onItemClick={() => {}}
        onMarkAllRead={() => {}}
        footerHref="#all"
      />
    ),
  },
  {
    name: "DropdownMenu",
    role: "menu",
    content: (
      <DropdownMenu
        trigger={<Button>Open</Button>}
        items={[
          { type: "label", label: "Invoice" },
          { label: "Copy", shortcut: "⌘C", description: "With its lines" },
          { label: "Move", disabled: true },
          { label: "Pinned", checked: true },
          { type: "separator" },
          { label: "Delete", danger: true, shortcut: "⌫", description: "For good" },
        ]}
      />
    ),
  },
];

describe.each(POPUPS)("$name", ({ role, content }) => {
  test("opens and closes by keyboard and gives focus back", async () => {
    show(content);
    await expect.element(button("Open")).toBeVisible();
    const trigger = button("Open").element() as HTMLElement;
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const popup = await opened(role);
    await vi.waitFor(() => expect(popup.contains(focused()), "focus went in").toBe(true));
    await expectAccessible();
    await userEvent.keyboard("{Escape}");
    await closed(role);
    await vi.waitFor(() => expect(focused(), "focus came back").toBe(trigger));
  });

  test("opens by mouse; a click outside closes it", async () => {
    show(content);
    await userEvent.click(button("Open"));
    await opened(role);
    await clickCorner();
    await closed(role);
    await userEvent.click(button("Open"));
    await opened(role);
    await userEvent.click(button("Open"), { force: true });
    await closed(role);
  });

  test("dark and right to left, nothing a screen reader trips over", async () => {
    show(content, { theme: "dark", locale: "fa" });
    await userEvent.click(button("Open"));
    await opened(role);
    await expectAccessible();
  });
});

describe.each(["light", "dark"] as const)("the row under the pointer is readable, %s", (theme) => {
  test.each(POPUPS.slice(1))("$name", async ({ role, content }) => {
    show(content, { theme });
    await userEvent.click(button("Open"));
    const popup = await opened(role);
    for (const row of popup.querySelectorAll("li button, [role=menuitem]:not([data-disabled])")) {
      await userEvent.hover(row);
      await expectAccessible();
    }
  });
});

describe("DropdownMenu", () => {
  test("arrows skip what is disabled, letters jump, Enter chooses and closes", async () => {
    const copy = vi.fn();
    const remove = vi.fn();
    show(
      <DropdownMenu
        trigger={<Button>Open</Button>}
        items={[
          { label: "Copy", onSelect: copy },
          { label: "Move", disabled: true },
          { type: "separator" },
          { label: "Delete", onSelect: remove },
        ]}
      />,
    );
    await expect.element(button("Open")).toBeVisible();
    (button("Open").element() as HTMLElement).focus();
    await userEvent.keyboard("{ArrowDown}");
    await opened("menu");
    await vi.waitFor(() => expect(focused()?.textContent).toBe("Copy"));
    await userEvent.keyboard("d");
    await vi.waitFor(() => expect(focused()?.textContent).toBe("Delete"));
    await userEvent.keyboard("{Enter}");
    await closed("menu");
    expect(remove).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => expect(focused()).toBe(button("Open").element()));
    await userEvent.click(button("Open"));
    await opened("menu");
    await userEvent.click(page.getByRole("menuitem", { name: "Copy" }));
    await closed("menu");
    expect(copy).toHaveBeenCalledTimes(1);
  });

  test("a checkable item stays open and flips", async () => {
    function View() {
      const [on, setOn] = useState(false);
      return (
        <DropdownMenu
          trigger={<Button>Open</Button>}
          items={[{ label: "Totals", checked: on, onSelect: () => setOn(!on) }]}
        />
      );
    }
    show(<View />);
    await userEvent.click(button("Open"));
    await opened("menu");
    const item = page.getByRole("menuitemcheckbox", { name: "Totals" });
    await userEvent.click(item);
    await expect.element(item).toHaveAttribute("aria-checked", "true");
    await userEvent.click(item);
    await expect.element(item).toHaveAttribute("aria-checked", "false");
  });
});

describe("Tooltip", () => {
  const tip = () => page.getByText("Saves it").query();
  const withTip = (props?: Partial<TooltipProps>) => (
    <Tooltip content="Saves it" {...props}>
      <Button>Save</Button>
    </Tooltip>
  );

  test("opens on focus at once; Escape and leaving close it", async () => {
    show(withTip());
    await expect.element(button("Before")).toBeVisible();
    (button("Before").element() as HTMLElement).focus();
    await userEvent.keyboard("{Tab}");
    await vi.waitFor(() => expect(tip()).not.toBeNull());
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() => expect(tip()).toBeNull());
    expect(focused(), "focus stays").toBe(button("Save").element());
    await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
    await userEvent.keyboard("{Tab}");
    await vi.waitFor(() => expect(tip()).not.toBeNull());
    await userEvent.keyboard("{Tab}");
    await vi.waitFor(() => expect(tip()).toBeNull());
  });

  test("opens after its delay under the pointer, and goes with it", async () => {
    show(withTip());
    await userEvent.hover(button("Save"));
    await settle(150);
    expect(tip(), "not at once").toBeNull();
    await vi.waitFor(() => expect(tip()).not.toBeNull());
    await userEvent.hover(button("After"));
    await vi.waitFor(() => expect(tip()).toBeNull());
  });

  test("does not open when the pointer only passed over", async () => {
    show(withTip());
    await userEvent.hover(button("Save"));
    await userEvent.hover(button("After"));
    await settle(800);
    expect(tip()).toBeNull();
  });

  test("does not open after a click that came before the delay", async () => {
    show(withTip());
    await userEvent.click(button("Save"));
    await settle(800);
    expect(tip()).toBeNull();
    await userEvent.hover(button("Save"), { position: { x: 12, y: 12 } });
    await settle(800);
    expect(tip(), "nor when the pointer moves on it afterwards").toBeNull();
    await userEvent.hover(button("After"));
    await userEvent.hover(button("Save"));
    await vi.waitFor(() => expect(tip(), "but on the next visit").not.toBeNull());
  });

  const tones = ["default", "brand", "success", "warning", "danger", "info"] as const;
  test.each(["light", "dark"] as const)("every tone is readable, %s", async (theme) => {
    show(
      tones.map((tone) => (
        <Tooltip key={tone} open tone={tone} content={`About ${tone}`} shortcut="Ctrl K" side="end">
          <Button>{tone}</Button>
        </Tooltip>
      )),
      { theme },
    );
    await vi.waitFor(() => expect(document.querySelectorAll("kbd")).toHaveLength(tones.length));
    await expectAccessible();
  });
});

describe("HoverCard", () => {
  const card = () => page.getByText("12 devices").query();
  const withCard = (
    <HoverCard trigger={<a href="#iris">Iris</a>}>
      <p>12 devices</p>
      <a href="#more">More</a>
    </HoverCard>
  );

  test("opens after its delay, stays while the pointer is on it, then leaves", async () => {
    show(withCard);
    await userEvent.hover(page.getByRole("link", { name: "Iris" }));
    await settle(200);
    expect(card(), "not at once").toBeNull();
    await vi.waitFor(() => expect(card()).not.toBeNull(), 2000);
    await expectAccessible();
    await userEvent.hover(page.getByText("12 devices"));
    await settle(500);
    expect(card(), "stays under the pointer").not.toBeNull();
    await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 }, force: true });
    await vi.waitFor(() => expect(card()).toBeNull(), 2000);
  });

  test("opens on focus and closes with Escape", async () => {
    show(withCard);
    await expect.element(button("Before")).toBeVisible();
    (button("Before").element() as HTMLElement).focus();
    // Safari's Tab skips links; there they are reached in other ways.
    await userEvent.keyboard("{Tab}");
    if (server.browser === "webkit") (page.getByRole("link").element() as HTMLElement).focus();
    await vi.waitFor(() => expect(focused()?.textContent).toBe("Iris"));
    await vi.waitFor(() => expect(card()).not.toBeNull(), 2000);
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() => expect(card()).toBeNull(), 2000);
  });
});

describe("Tour and Coachmark", () => {
  function Guide({ onEnd }: { onEnd: () => void }) {
    const orders = useRef<HTMLButtonElement>(null);
    const search = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open</Button>
        <button ref={orders} type="button">
          Orders
        </button>
        <button ref={search} type="button">
          Search
        </button>
        <Tour
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            if (!next) onEnd();
          }}
          steps={[
            { id: "orders", target: orders, title: "Your orders", description: "All of them." },
            { id: "search", target: search, title: "Find it", description: "By name or number." },
          ]}
        />
      </>
    );
  }
  const ringed = () => document.querySelector("[data-hl-coach-target]")?.textContent;

  test("walks through its steps by keyboard and starts over next time", async () => {
    const onEnd = vi.fn();
    show(<Guide onEnd={onEnd} />);
    await expect.element(button("Open")).toBeVisible();
    (button("Open").element() as HTMLElement).focus();
    for (const round of [1, 2]) {
      await userEvent.click(button("Open"));
      await expect.element(page.getByRole("dialog", { name: "Your orders" })).toBeVisible();
      expect(ringed()).toBe("Orders");
      const first = await opened("dialog");
      await vi.waitFor(() => expect(first.contains(focused()), "focus went in").toBe(true));
      await expectAccessible();
      await userEvent.click(button("Next"));
      await expect.element(page.getByRole("dialog", { name: "Find it" })).toBeVisible();
      expect(ringed()).toBe("Search");
      await vi.waitFor(() =>
        expect(focused()?.closest('[role="dialog"]')?.textContent, "focus is in the new step").toContain(
          "Find it",
        ),
      );
      await userEvent.click(button("Done"));
      await closed("dialog");
      expect(onEnd).toHaveBeenCalledTimes(round);
      expect(ringed()).toBeUndefined();
    }
  });

  test("a click elsewhere does not end it; Escape and Skip do", async () => {
    const onEnd = vi.fn();
    show(<Guide onEnd={onEnd} />);
    await userEvent.click(button("Open"));
    await opened("dialog");
    await clickCorner();
    await settle(400);
    expect(onEnd).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    await closed("dialog");
    expect(onEnd).toHaveBeenCalledTimes(1);
    await userEvent.click(button("Open"));
    await opened("dialog");
    await userEvent.click(button("Skip"));
    await closed("dialog");
    expect(onEnd).toHaveBeenCalledTimes(2);
  });

  test.each(["light", "dark"] as const)("a single tip is readable, %s", async (theme) => {
    function Tip() {
      const target = useRef<HTMLButtonElement>(null);
      return (
        <>
          <button ref={target} type="button">
            Export
          </button>
          <Coachmark target={target} title="New" description="Export to a file." />
        </>
      );
    }
    show(<Tip />, { theme });
    await opened("dialog");
    await expectAccessible();
  });
});

describe("Toast", () => {
  function Say({ toast }: { toast: ToastProps }) {
    const api = useToast();
    return <Button onClick={() => api.show(toast)}>Say</Button>;
  }
  const message = (text = "Saved") => page.getByText(text, { exact: true }).query();

  test("leaves on its own, but not under the pointer", async () => {
    show(<Say toast={{ title: "Saved", duration: 600 }} />);
    await userEvent.click(button("Say"));
    await vi.waitFor(() => expect(message()).not.toBeNull());
    await vi.waitFor(() => expect(message()).toBeNull(), 3000);
    await userEvent.click(button("Say"));
    await vi.waitFor(() => expect(message()).not.toBeNull());
    await userEvent.hover(page.getByText("Saved", { exact: true }));
    await settle(1200);
    expect(message(), "waits under the pointer").not.toBeNull();
    await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 }, force: true });
    await vi.waitFor(() => expect(message()).toBeNull(), 3000);
  });

  test("its button closes it; its action runs once and closes it", async () => {
    const undo = vi.fn();
    show(<Say toast={{ title: "Saved", action: { label: "Undo", onClick: undo } }} />);
    await userEvent.click(button("Say"));
    // Base UI offers the close button to screen readers once the messages are hovered or focused.
    await userEvent.hover(page.getByText("Saved", { exact: true }));
    await userEvent.click(button("Dismiss"));
    await vi.waitFor(() => expect(message()).toBeNull(), 3000);
    await userEvent.click(button("Say"));
    await userEvent.click(button("Undo"));
    await vi.waitFor(() => expect(message()).toBeNull(), 3000);
    expect(undo).toHaveBeenCalledTimes(1);
  });

  test("F6 reaches it, Escape closes it and focus goes back", async () => {
    show(<Say toast={{ title: "Saved" }} />);
    await expect.element(button("Say")).toBeVisible();
    (button("Say").element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await vi.waitFor(() => expect(message()).not.toBeNull());
    await userEvent.keyboard("{F6}");
    await vi.waitFor(() => expect(focused()?.closest('[aria-label="Messages"]')).toBeTruthy());
    await userEvent.keyboard("{Tab}{Escape}");
    await vi.waitFor(() => expect(message()).toBeNull(), 3000);
    await vi.waitFor(() => expect(focused()).toBe(button("Say").element()));
  });

  test.each(["light", "dark"] as const)("is readable, %s", async (theme) => {
    show(
      <Say
        toast={{
          title: "Saved",
          description: "Three invoices",
          status: "success",
          action: { label: "Undo", onClick: () => {} },
        }}
      />,
      { theme },
    );
    await userEvent.click(button("Say"));
    await vi.waitFor(() => expect(message()).not.toBeNull());
    await expectAccessible();
  });
});
