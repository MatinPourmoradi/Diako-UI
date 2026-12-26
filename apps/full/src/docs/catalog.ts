import { use } from "react";
import { extensions } from "./extensions.ts";
import { catalogIndex } from "./generated/index.generated.ts";
import type { CatalogItem, ComponentDoc } from "./types.ts";

/** Spec components, then library-only extensions (each lands at the end of its group). */
export const catalogItems: CatalogItem[] = [...catalogIndex, ...extensions];

type DocModule = { default: ComponentDoc };

/** Hand-written docs, one per implemented component; loaded on demand. */
const docLoaders = import.meta.glob<DocModule>("./components/*/doc.ts");

const slugFromPath = (path: string) => path.split("/").at(-2) ?? "";
const loaderBySlug = new Map(Object.entries(docLoaders).map(([path, load]) => [slugFromPath(path), load]));

export const findItem = (slug: string) => catalogItems.find((item) => item.slug === slug);

const requests = new Map<string, Promise<ComponentDoc | undefined>>();
const loaded = new Map<string, ComponentDoc | undefined>();

/** One promise per slug, so `use()` gets a stable promise across renders. */
export function loadDoc(slug: string): Promise<ComponentDoc | undefined> {
  let request = requests.get(slug);
  if (!request) {
    request = (loaderBySlug.get(slug)?.() ?? Promise.resolve(undefined)).then((module) => {
      loaded.set(slug, module?.default);
      return module?.default;
    });
    requests.set(slug, request);
  }
  return request;
}

/** For a link to a component's page: pointing at it, or touching it, fetches everything the page needs. */
export const warmLink = (slug: string) =>
  ({
    prefetch: "intent",
    onPointerEnter: () => void loadDoc(slug).catch(() => undefined),
  }) as const;

/** The hand-written part of a page; suspends until it is there. */
export const useDoc = (slug: string) => (loaded.has(slug) ? loaded.get(slug) : use(loadDoc(slug)));

/** Components grouped in spec order: [["Signature", [...]], ["Layout", [...]], …]. */
export const catalogGroups: [group: string, items: CatalogItem[]][] = [
  ...Map.groupBy(catalogItems, (item) => item.group),
];
