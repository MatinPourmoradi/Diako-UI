import { useOutletContext } from "react-router";
import { catalogItems } from "../docs/catalog.ts";
import type { SiteContext } from "../hooks/use-preferences.ts";
import { spacedName } from "../lib/names.ts";
import { breadcrumbs, pageMeta, pageUrl } from "../lib/seo.ts";
import { GalleryPage } from "../pages/gallery-page.tsx";

export const meta = () =>
  pageMeta({
    title: `All ${catalogItems.length} React components`,
    description:
      "Every Diako UI component live on one wall: forms, tables, charts, overlays, navigation and more. Point at one to see it work, open one to use it.",
    path: "/components",
    data: [
      breadcrumbs({ name: "Home", path: "/" }, { name: "Components", path: "/components" }),
      {
        "@type": "ItemList",
        itemListElement: catalogItems.map(({ name, slug }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: spacedName(name),
          url: pageUrl(`/components/${slug}`),
        })),
      },
    ],
  });

export default function Gallery() {
  const { update } = useOutletContext<SiteContext>();
  return <GalleryPage onPreference={update} />;
}
