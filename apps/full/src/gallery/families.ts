import type { TileTone } from "diakokit";
import { catalogGroups } from "../docs/catalog.ts";
import { spacedName } from "../lib/names.ts";
import { PIECES, WORDS, type Piece } from "./pieces.ts";

export interface WallItem extends Piece {
  slug: string;
  name: string;
  /** Everything a search may match, in lower case. */
  words: string;
}
export interface Family {
  name: string;
  line: string;
  tone: TileTone;
  items: WallItem[];
}

const SIGNS: Record<string, { line: string; tone: TileTone }> = {
  Signature: { line: "The ones you will not find elsewhere.", tone: "ink" },
  Layout: { line: "The frame everything sits in.", tone: "brand" },
  Actions: { line: "Made to be pressed.", tone: "accent" },
  Navigation: { line: "Ways to get around.", tone: "ink" },
  Forms: { line: "Asking, without the paperwork.", tone: "brand" },
  "Data display": { line: "Facts that are pleasant to read.", tone: "accent" },
  Feedback: { line: "Say what just happened.", tone: "ink" },
  Overlay: { line: "Up front for a moment, then gone.", tone: "brand" },
  Charts: { line: "Numbers you can point at.", tone: "accent" },
};

/** The catalogue's groups as rooms of the wall. Motion holds a single entry, so it lives with Signature. */
export const FAMILIES: Family[] = catalogGroups
  .filter(([group]) => group !== "Motion")
  .map(([group, entries]) => {
    const all =
      group === "Signature"
        ? [...entries, ...(catalogGroups.find(([other]) => other === "Motion")?.[1] ?? [])]
        : entries;
    return {
      name: group,
      line: SIGNS[group]?.line ?? "",
      tone: SIGNS[group]?.tone ?? "quiet",
      items: all.flatMap(({ slug, name }) => {
        const piece = PIECES[slug];
        return piece
          ? [
              {
                ...piece,
                slug,
                name,
                words: `${name} ${spacedName(name)} ${group} ${WORDS[slug] ?? ""}`.toLowerCase(),
              },
            ]
          : [];
      }),
    };
  });

export const ALL_ITEMS = FAMILIES.flatMap((family) => family.items);
