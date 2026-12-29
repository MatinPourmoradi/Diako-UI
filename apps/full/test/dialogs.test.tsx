import {
  BottomSheet,
  BottomSheetItem,
  Button,
  CommandPalette,
  ConfirmDialog,
  Drawer,
  DropdownMenu,
  Input,
  Modal,
  Tooltip,
  useToast,
} from "diakokit";
import { useState, type ReactNode } from "react";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import {
  button,
  clickCorner,
  closed,
  expectAccessible,
  expectFocusBack,
  focused,
  opened,
  settle,
  show,
  wheel,
} from "./overlays.tsx";

interface Controlled {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** A button that opens something controlled. */
function Opener({ children }: { children: (state: Controlled) => ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      {children({ open, onOpenChange: setOpen })}
    </>
  );
}

const DIALOGS: {
  name: string;
  role?: string;
  /** The button inside that closes it. */
  close?: string;
  outside: boolean;
  render: (state: Controlled) => ReactNode;
}[] = [
  {
    name: "Modal",
    close: "Close",
    outside: true,
    render: (state) => (
      <Modal {...state} title="Invite" description="They get an email." footer={<Button>Send</Button>}>
        <Input aria-label="Email" />
      </Modal>
    ),
  },
  {
    name: "Modal, not dismissable",
    close: "Close",
    outside: false,
    render: (state) => (
      <Modal {...state} title="Invite" dismissable={false}>
        <Input aria-label="Email" />
      </Modal>
    ),
  },
  {
    name: "ConfirmDialog",
    role: "alertdialog",
    close: "Cancel",
    outside: false,
    render: (state) => (
      <ConfirmDialog
        {...state}
        title="Delete 3 invoices?"
        description="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => {}}
      />
    ),
  },
  {
    name: "Drawer",
    close: "Close",
    outside: true,
    render: (state) => (
      <Drawer {...state} title="Filters" footer={<Button>Apply</Button>}>
        <Input aria-label="Name" />
      </Drawer>
    ),
  },
  {
    name: "Drawer, not dismissable",
    close: "Close",
    outside: false,
    render: (state) => (
      <Drawer {...state} title="Filters" side="start" dismissable={false}>
        <Input aria-label="Name" />
      </Drawer>
    ),
  },
  {
    name: "BottomSheet",
    close: "Cancel",
    outside: true,
    render: (state) => (
      <BottomSheet {...state} title="Invoice">
        <BottomSheetItem>Copy</BottomSheetItem>
        <BottomSheetItem tone="danger">Delete</BottomSheetItem>
      </BottomSheet>
    ),
  },
  {
    name: "CommandPalette",
    outside: true,
    render: (state) => (
      <CommandPalette
        {...state}
        groups={[
          { label: "Pages", items: [{ id: "home", label: "Home", hint: "Page", onSelect: () => {} }] },
        ]}
      />
    ),
  },
];

describe.each(DIALOGS)("$name", ({ role = "dialog", close, outside, render }) => {
  test("opens and closes by keyboard, holds focus and gives it back", async () => {
    show(<Opener>{render}</Opener>);
    await expect.element(button("Open")).toBeVisible();
    const opener = button("Open").element() as HTMLElement;
    opener.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = await opened(role);
    await vi.waitFor(() => expect(dialog.contains(focused()), "focus went in").toBe(true));
    for (const key of ["{Tab}", "{Shift>}{Tab}{/Shift}"])
      for (let press = 1; press <= 6; press++) {
        await userEvent.keyboard(key);
        await vi.waitFor(() => expect(dialog.contains(focused()), `${key} ${press} stays in`).toBe(true));
      }
    await userEvent.keyboard("{Escape}");
    await closed(role);
    await vi.waitFor(() => expect(focused(), "focus came back").toBe(opener));
  });

  test("has a name, and nothing a screen reader trips over", async () => {
    show(<Opener>{render}</Opener>);
    await userEvent.click(button("Open"));
    await opened(role);
    await expect.element(page.getByRole(role as "dialog")).toHaveAccessibleName(/\w/);
    await expectAccessible();
  });

  test("keeps the page behind it still", async () => {
    show(<Opener>{render}</Opener>);
    await expect.element(button("Open")).toBeVisible();
    expect(await wheel(), "scrolls before").toBeGreaterThan(0);
    window.scrollTo(0, 0);
    await userEvent.click(button("Open"));
    await opened(role);
    expect(await wheel(), "scrolls while open").toBe(0);
    await userEvent.keyboard("{Escape}");
    await closed(role);
    await vi.waitFor(async () => expect(await wheel(), "scrolls after").toBeGreaterThan(0), 3000);
  });

  test(`a click outside ${outside ? "closes it" : "does not close it"}`, async () => {
    show(<Opener>{render}</Opener>);
    await userEvent.click(button("Open"));
    await opened(role);
    await clickCorner();
    if (outside) {
      await closed(role);
      return;
    }
    await settle(500);
    expect(document.querySelector(`[role="${role}"]`)).not.toBeNull();
  });

  test.runIf(close)("its own button closes it and gives focus back", async () => {
    show(<Opener>{render}</Opener>);
    await userEvent.click(button("Open"));
    await opened(role);
    await userEvent.click(button(close ?? ""));
    await closed(role);
    await expectFocusBack();
  });
});

describe("ConfirmDialog", () => {
  test("waits for the work, cannot be left meanwhile, and closes after it", async () => {
    let finish = () => {};
    const work = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
    show(
      <Opener>
        {(state) => <ConfirmDialog {...state} title="Delete?" confirmLabel="Delete" onConfirm={work} />}
      </Opener>,
    );
    await userEvent.click(button("Open"));
    const dialog = await opened("alertdialog");
    await vi.waitFor(() => expect(focused()?.textContent, "starts on Cancel").toBe("Cancel"));
    await userEvent.keyboard("{Tab}{Enter}");
    await vi.waitFor(() => expect(work).toHaveBeenCalledTimes(1));
    await settle(100);
    expect(dialog.contains(focused()), "focus stays in while it works").toBe(true);
    await expectAccessible();
    await userEvent.keyboard("{Escape}");
    await userEvent.keyboard("{Enter}");
    await settle(400);
    expect(document.contains(dialog), "still open").toBe(true);
    expect(work, "runs once").toHaveBeenCalledTimes(1);
    finish();
    await closed("alertdialog");
    await expectFocusBack();
  });

  test("stays open when the work fails, and can be left or tried again", async () => {
    const work = vi.fn(() => Promise.reject(new Error("offline")));
    show(
      <Opener>
        {(state) => <ConfirmDialog {...state} title="Delete?" confirmLabel="Delete" onConfirm={work} />}
      </Opener>,
    );
    await userEvent.click(button("Open"));
    await opened("alertdialog");
    await userEvent.click(button("Delete"));
    await userEvent.click(button("Delete"));
    await vi.waitFor(() => expect(work).toHaveBeenCalledTimes(2));
    await userEvent.keyboard("{Escape}");
    await closed("alertdialog");
  });

  test("the phrase has to be typed, again on every opening", async () => {
    const work = vi.fn();
    show(
      <Opener>
        {(state) => (
          <ConfirmDialog
            {...state}
            title="Delete?"
            confirmLabel="Delete"
            confirmText="acme"
            onConfirm={work}
          />
        )}
      </Opener>,
    );
    await userEvent.click(button("Open"));
    await opened("alertdialog");
    await expect.element(button("Delete")).toBeDisabled();
    await userEvent.fill(page.getByRole("textbox"), "acme");
    await userEvent.click(button("Delete"));
    await closed("alertdialog");
    expect(work).toHaveBeenCalledTimes(1);
    await userEvent.click(button("Open"));
    await opened("alertdialog");
    await expect.element(button("Delete")).toBeDisabled();
  });
});

describe("one on top of another", () => {
  test("Escape closes only the top dialog", async () => {
    show(
      <Opener>
        {(state) => (
          <Modal {...state} title="Edit">
            <Opener>
              {(inner) => (
                <ConfirmDialog {...inner} title="Discard?" confirmLabel="Discard" onConfirm={() => {}} />
              )}
            </Opener>
          </Modal>
        )}
      </Opener>,
    );
    await userEvent.click(button("Open"));
    const modal = await opened("dialog");
    // By keyboard: after a click Safari gives focus to the Close button, and Escape first closes its tooltip.
    (page.elementLocator(modal).getByRole("button", { name: "Open" }).element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await opened("alertdialog");
    await userEvent.keyboard("{Escape}");
    await closed("alertdialog");
    await settle(300);
    expect(document.contains(modal), "the modal stays").toBe(true);
    await vi.waitFor(() => expect(modal.contains(focused()), "focus is back in the modal").toBe(true));
    await userEvent.keyboard("{Escape}");
    await closed("dialog");
  });

  test("Escape in a menu, popover or tooltip leaves its dialog open", async () => {
    show(
      <Opener>
        {(state) => (
          <Modal {...state} title="Edit">
            <DropdownMenu trigger={<Button>Menu</Button>} items={[{ label: "Copy" }]} />
            <Tooltip content="Saves it">
              <Button>Save</Button>
            </Tooltip>
          </Modal>
        )}
      </Opener>,
    );
    await userEvent.click(button("Open"));
    const modal = await opened("dialog");
    await userEvent.click(button("Menu"));
    await opened("menu");
    await userEvent.keyboard("{Escape}");
    await closed("menu");
    await settle(300);
    expect(document.contains(modal), "after the menu").toBe(true);
    await vi.waitFor(() => expect(focused()).toBe(button("Menu").element()));
    await userEvent.keyboard("{Tab}");
    await expect.element(page.getByText("Saves it")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() => expect(page.getByText("Saves it").query()).toBeNull());
    expect(document.contains(modal), "after the tooltip").toBe(true);
  });

  test("a message over a dialog can be used without closing the dialog", async () => {
    const undo = vi.fn();
    function Send() {
      const toast = useToast();
      return (
        <Button onClick={() => toast.show({ title: "Sent", action: { label: "Undo", onClick: undo } })}>
          Send
        </Button>
      );
    }
    show(
      <Opener>
        {(state) => (
          <Modal {...state} title="Edit">
            <Send />
          </Modal>
        )}
      </Opener>,
    );
    await userEvent.click(button("Open"));
    const modal = await opened("dialog");
    await userEvent.click(button("Send"));
    await vi.waitFor(() => expect(document.body.textContent).toContain("Undo"));
    await userEvent.click(page.getByText("Undo"));
    await vi.waitFor(() => expect(undo).toHaveBeenCalledTimes(1));
    await settle(300);
    expect(document.contains(modal), "the modal stays").toBe(true);
  });
});

describe("CommandPalette", () => {
  test("opens with Ctrl+K, finds, runs once with Enter and starts empty again", async () => {
    const home = vi.fn();
    const billing = vi.fn();
    show(
      <Opener>
        {(state) => (
          <CommandPalette
            {...state}
            groups={[
              {
                label: "Pages",
                items: [
                  { id: "home", label: "Home", onSelect: home },
                  { id: "billing", label: "Billing", keywords: ["invoices"], onSelect: billing },
                ],
              },
            ]}
          />
        )}
      </Opener>,
    );
    await expect.element(button("Open")).toBeVisible();
    await userEvent.keyboard("{Control>}k{/Control}");
    await opened("dialog");
    await userEvent.keyboard("invoi");
    await expect.element(page.getByRole("option", { name: "Billing" })).toBeVisible();
    await vi.waitFor(() => expect(page.getByRole("option").elements()).toHaveLength(1));
    await userEvent.keyboard("{Enter}");
    await closed("dialog");
    expect(billing).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{Control>}k{/Control}");
    await opened("dialog");
    await expect.element(page.getByRole("combobox")).toHaveValue("");
    await userEvent.keyboard("{ArrowDown}{ArrowUp}{Enter}");
    await closed("dialog");
    expect(home).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{Control>}k{/Control}");
    await opened("dialog");
    await userEvent.click(page.getByRole("option", { name: "Billing" }));
    await closed("dialog");
    expect(billing).toHaveBeenCalledTimes(2);
  });

  test("says so when nothing is found", async () => {
    show(<CommandPalette open onOpenChange={() => {}} groups={[]} />);
    await opened("dialog");
    await userEvent.keyboard("zzz");
    await expect.element(page.getByText("No results for “zzz”")).toBeVisible();
    await expectAccessible();
  });
});
