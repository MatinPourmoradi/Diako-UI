import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("components", "routes/gallery.tsx"),
  layout("routes/site.tsx", [
    layout("routes/docs.tsx", [
      route("docs/start", "routes/start.tsx"),
      route("docs/ai", "routes/ai.tsx"),
      route("docs/structure", "routes/structure.tsx"),
      route("tokens", "routes/tokens.tsx"),
      route("components/:slug", "routes/component.tsx"),
      route("*", "routes/not-found.tsx"),
    ]),
  ]),
  route("sitemap.xml", "routes/sitemap.ts"),
] satisfies RouteConfig;
