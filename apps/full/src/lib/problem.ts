import { isRouteErrorResponse } from "react-router";
import { PAGES } from "../pages.ts";

/** missing: no such page · broken: the page failed · offline: no connection · outdated: the site changed under an open page. */
export type Problem = "missing" | "broken" | "offline" | "outdated";

/** What browsers say when a file of the previous release is gone. */
const FILE_GONE =
  /dynamically imported module|importing a module script failed|module script|unable to preload|loading chunk/i;

export const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));

export function problemOf(error: unknown, pathname: string): Problem {
  const page = pathname.replace(/\/+$/, "") || "/";
  if ((isRouteErrorResponse(error) && error.status === 404) || !PAGES.includes(page)) return "missing";
  if (!navigator.onLine) return "offline";
  return FILE_GONE.test(messageOf(error)) ? "outdated" : "broken";
}

/** How many letters have to change to turn one word into the other. */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (const [i, letter] of [...a].entries()) {
    const next = [i + 1];
    for (const [j, other] of [...b].entries())
      next.push(
        Math.min((row[j + 1] ?? 0) + 1, (next[j] ?? 0) + 1, (row[j] ?? 0) + (letter === other ? 0 : 1)),
      );
    row = next;
  }
  return row[b.length] ?? 0;
}

const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** The items whose slug looks most like the end of a mistyped address; none when nothing comes close. */
export function closest<T extends { slug: string }>(pathname: string, items: readonly T[], count = 3): T[] {
  const typed = plain(pathname.split("/").filter(Boolean).at(-1) ?? "");
  if (typed.length < 3) return [];
  return items
    .map((item) => {
      const slug = plain(item.slug);
      const inside = slug.includes(typed) || typed.includes(slug);
      return { item, off: inside ? 0.2 : distance(typed, slug) / Math.max(typed.length, slug.length) };
    })
    .filter(({ off }) => off <= 0.4)
    .sort((a, b) => a.off - b.off)
    .slice(0, count)
    .map(({ item }) => item);
}
