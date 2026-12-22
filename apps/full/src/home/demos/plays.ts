/** What the actor does with each demo while someone points at its tile. */
import type { Actor } from "../actor.ts";
import { HOURS, MONTH, pad } from "./shared.ts";

export async function playRevenue(actor: Actor) {
  await actor.wait(900);
  await actor.trace("svg.touch-pan-y", { x: 0.1, y: 0.7 }, { x: 0.98, y: 0.25 }, 2200);
  await actor.wait(500);
  await actor.click("[role=radio]", 0);
  await actor.wait(900);
  await actor.trace("svg.touch-pan-y", { x: 0.1, y: 0.6 }, { x: 0.85, y: 0.3 }, 1400);
}

export async function playGoals(actor: Actor) {
  await actor.wait(1100);
  await actor.tour(
    [0, 1, 2].map((index) => actor.find("li", index)),
    700,
  );
}

export async function playOrbit(actor: Actor) {
  await actor.wait(1200);
  await actor.click("button");
  await actor.wait(900);
}

export async function playSignIns(actor: Actor) {
  await actor.wait(500);
  await actor.trace("[data-bars]", { x: 0.05, y: 0.5 }, { x: 0.95, y: 0.5 }, 2200);
  await actor.trace("[data-bars]", { x: 0.95, y: 0.5 }, { x: 0.43, y: 0.5 }, 1200);
}

export async function playChannels(actor: Actor) {
  await actor.wait(900);
  await actor.tour(
    [0, 1, 2, 3].map((index) => actor.find("rect[fill=transparent]", index)),
    260,
  );
  await actor.click("[role=radio]", 1);
  await actor.wait(900);
}

export async function playSources(actor: Actor) {
  await actor.wait(900);
  await actor.tour(
    [0, 1, 2, 3].map((index) => actor.find("li", index)),
    520,
  );
}

export async function playBusyHours(actor: Actor) {
  await actor.wait(300);
  const cell = (row: number, column: number) => actor.find("span.aspect-square", row * HOURS.length + column);
  await actor.tour([cell(0, 1), cell(1, 4), cell(2, 6), cell(3, 8), cell(4, 11)], 420);
}

export async function playCycle(actor: Actor) {
  await actor.wait(1000);
  await actor.to("button");
  for (let step = 0; step < 6; step++) {
    const button = actor.find("button");
    if (button instanceof HTMLElement) button.click();
    await actor.wait(240);
  }
}

export async function playCta(actor: Actor) {
  await actor.wait(300);
  await actor.trace("button", { x: 0.1, y: 0.2 }, { x: 0.9, y: 0.8 }, 700);
  await actor.trace("button", { x: 0.9, y: 0.8 }, { x: 0.5, y: 0.5 }, 500);
  await actor.click("button");
  await actor.wait(700);
}

export async function playPlan(actor: Actor) {
  await actor.wait(200);
  await actor.click("[role=radio]", 1);
  await actor.wait(800);
  await actor.click("[role=radio]", 0);
}

export async function playStars(actor: Actor) {
  await actor.wait(200);
  for (const star of [2, 3, 4]) await actor.click("[role=radio], input[type=radio]", star);
  await actor.wait(500);
}

export async function playTrip(actor: Actor) {
  // The calendar numbers its cells in days since 1970.
  const day = (date: number) =>
    actor.find(`[data-day="${Date.parse(`${MONTH}-${pad(date)}`) / 86_400_000}"]`);
  await actor.wait(300);
  await actor.click(day(8));
  await actor.tour([9, 10, 11, 18, 19, 20].map(day), 70);
  await actor.click(day(21));
  await actor.wait(700);
}

export async function playVolume(actor: Actor) {
  await actor.wait(200);
  await actor.slide("input[type=range]", 88, 1100);
  await actor.slide("input[type=range]", 30, 900);
}

export async function playSecret(actor: Actor) {
  await actor.to("input");
  await actor.type("input", "violet-lime-26", 120);
  await actor.click("button");
  await actor.wait(900);
}

export async function playSettings(actor: Actor) {
  await actor.wait(200);
  for (const index of [1, 2, 0, 3]) await actor.click("[role=switch]", index);
}

export async function playMood(actor: Actor) {
  await actor.wait(200);
  await actor.click("[role=radio]", 1);
  await actor.click("[role=radio]", 3);
  await actor.click("[role=radio]", 4);
  await actor.wait(500);
}

export async function playSkills(actor: Actor) {
  await actor.to("input");
  for (const tag of ["Motion", "Charts"]) {
    await actor.type("input", tag, 90);
    actor.key("input", "Enter");
    await actor.wait(450);
  }
}

export async function playCode(actor: Actor) {
  await actor.to("input:not([type=hidden])");
  for (const [index, digit] of [..."402617"].entries()) {
    actor.fill("input:not([type=hidden]):not([aria-hidden=true])", digit, index);
    await actor.wait(190);
  }
  await actor.wait(900);
}

export async function playBoard(actor: Actor) {
  await actor.wait(300);
  await actor.drag("[data-kanban-card=t1]", "[data-kanban-card=t3]", { x: 0.55, y: 0.9 });
  await actor.drag("[data-kanban-card=t3]", "[data-kanban-card=t4]", { x: 0.55, y: 0.1 });
  await actor.wait(500);
}

export async function playNews(actor: Actor) {
  await actor.wait(200);
  await actor.click("li button, li [role=button]", 0);
  await actor.wait(300);
  await actor.click("button", 0);
  await actor.wait(700);
}

export async function playUpload(actor: Actor) {
  await actor.wait(300);
  await actor.click("button", 0);
  await actor.wait(3000);
}

export async function playOnboarding(actor: Actor) {
  await actor.wait(300);
  for (let step = 0; step < 2; step++) {
    await actor.click("li button");
    await actor.wait(500);
  }
}

export async function playOrders(actor: Actor) {
  await actor.wait(300);
  await actor.click("thead button:not([role=checkbox])", 1);
  await actor.wait(500);
  await actor.click("tbody [role=checkbox]", 0);
  await actor.click("tbody [role=checkbox]", 2);
  await actor.wait(600);
}

export async function playRail(actor: Actor) {
  await actor.wait(150);
  for (const index of [2, 4, 1, 3]) await actor.click("[data-indicator-key]", index);
}

export async function playQuestions(actor: Actor) {
  await actor.wait(300);
  await actor.click("h3 button, h4 button, button[aria-expanded]", 1);
  await actor.wait(900);
  await actor.click("h3 button, h4 button, button[aria-expanded]", 2);
  await actor.wait(900);
}
