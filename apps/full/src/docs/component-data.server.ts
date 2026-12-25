import { extensions } from "./extensions.ts";
import { catalog } from "./generated/catalog.generated.ts";
import { coreFiles, installByExport, REGISTRY_URL } from "./generated/install.generated.ts";
import { api } from "./generated/props.generated.ts";
import type { ApiEntry } from "./types.ts";

const unique = (values: string[]) => [...new Set(values)];

/** Everything a component's page shows besides its live examples. Read while the site is built, never in the browser. */
export function componentData(slug: string) {
  const entry = [...catalog, ...extensions].find((item) => item.slug === slug);
  if (!entry) return undefined;

  const installs = entry.api.flatMap((name) => installByExport[name] ?? []);
  // Each export's own module is its npm entry point: Button lives in "diakokit/button".
  const byModule = new Map<string, string[]>();
  for (const name of entry.api) {
    const module = installByExport[name]?.items[0];
    if (module) byModule.set(module, [...(byModule.get(module) ?? []), name]);
  }
  return {
    entry,
    /** A component's props come from `<Name>Props`; hooks and helpers from their own declaration. */
    props: entry.api.map((name): { name: string; api?: ApiEntry } => ({
      name,
      api: api[`${name}Props`] ?? api[name],
    })),
    install: {
      /** Addresses for the shadcn CLI. */
      urls: unique(installs.flatMap((install) => install.items)).map(
        (item) => `${REGISTRY_URL}/${item}.json`,
      ),
      imports: [...byModule]
        .map(([module, names]) => `import { ${names.join(", ")} } from "diakokit/${module}";`)
        .join("\n"),
      files: unique(installs.flatMap((install) => install.files)),
      coreFiles,
      dependencies: unique(installs.flatMap((install) => install.dependencies)).sort(),
    },
  };
}

export type ComponentData = NonNullable<ReturnType<typeof componentData>>;
