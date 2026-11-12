import type { ComponentType } from "react";

/** One component of the spec, generated from halo-ui/ (see scripts/build-docs-data.ts). */
export interface CatalogEntry {
  name: string;
  slug: string;
  group: string;
  summary: string;
  /** README sections keyed by label: "When to use", "Anatomy", "States", "Tokens", "Accessibility", "Don't" … */
  sections: Record<string, string>;
  /** Exported React names (components and hooks) that make up this component. */
  api: string[];
  related: { name: string; slug: string; rule: string }[];
  /** Not in the halo-ui spec; documented in src/docs/extensions.ts. */
  extension?: boolean;
}

export interface PropMember {
  name: string;
  type: string;
  optional: boolean;
  description: string;
}

export type ApiEntry =
  | { kind: "interface"; name: string; extends: string[]; members: PropMember[] }
  | { kind: "function"; name: string; signature: string; description: string };

/** A live example: the rendered component and its own source, imported with `?raw`. */
export interface DocExample {
  title: string;
  description?: string;
  Component: ComponentType;
  code: string;
}

/** Hand-written part of a component page: `src/docs/components/<slug>/doc.ts`. Everything else comes from the spec. */
export interface ComponentDoc {
  /** Files to copy from packages/ui and the npm packages they need. */
  install: { files: string[]; dependencies?: string[] };
  examples: DocExample[];
  keyboard?: { keys: string; action: string }[];
  responsive?: string[];
}
