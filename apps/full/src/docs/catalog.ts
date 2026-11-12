import { extensions } from "./extensions.ts";
import { catalog as specCatalog } from "./generated/catalog.generated.ts";
import type { CatalogEntry, ComponentDoc } from "./types.ts";

/** Spec components, then library-only extensions (each lands at the end of its group). */
const catalog = [...specCatalog, ...extensions];

type DocModule = { default: ComponentDoc };

/** Hand-written docs, one per implemented component; loaded on demand. */
const docLoaders = import.meta.glob<DocModule>("./components/*/doc.ts");

const slugFromPath = (path: string) => path.split("/").at(-2) ?? "";
const loaderBySlug = new Map(Object.entries(docLoaders).map(([path, load]) => [slugFromPath(path), load]));

export const isImplemented = (slug: string) => loaderBySlug.has(slug);

export const findEntry = (slug: string): CatalogEntry | undefined =>
  catalog.find((entry) => entry.slug === slug);

export async function loadDoc(slug: string): Promise<ComponentDoc | undefined> {
  return (await loaderBySlug.get(slug)?.())?.default;
}

/** Components grouped in spec order: [["Signature", [...]], ["Layout", [...]], …]. */
export const catalogGroups: [group: string, entries: CatalogEntry[]][] = [
  ...Map.groupBy(catalog, (entry) => entry.group),
];
