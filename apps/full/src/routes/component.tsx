import { data, useLoaderData, type LoaderFunctionArgs } from "react-router";
import { componentData } from "../docs/component-data.server.ts";
import { spacedName } from "../lib/names.ts";
import { breadcrumbs, pageMeta, plainText } from "../lib/seo.ts";
import { ComponentPage } from "../pages/component-page.tsx";

/** Runs while the site is built; the browser gets this one component's data and not the whole catalogue. */
export function loader({ params }: LoaderFunctionArgs) {
  const found = componentData(params.slug ?? "");
  if (!found) throw data(null, 404);
  return found;
}

export function meta({ loaderData }: { loaderData?: ReturnType<typeof loader> }) {
  if (!loaderData) return [{ title: "Page not found | Diako UI" }];
  const { name, slug, summary } = loaderData.entry;
  const title = spacedName(name);
  const path = `/components/${slug}`;
  return pageMeta({
    title: `${title} React component`,
    description: plainText(summary),
    path,
    data: [
      breadcrumbs(
        { name: "Home", path: "/" },
        { name: "Components", path: "/components" },
        { name: title, path },
      ),
    ],
  });
}

export default function Component() {
  return <ComponentPage data={useLoaderData<typeof loader>()} />;
}
