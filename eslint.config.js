import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";

/** Physical-direction utilities break RTL; components use logical ones (ms-, pe-, start-, text-start). */
const PHYSICAL_DIRECTION_CLASS = String.raw`(^|[\s:!])(-?(ml|mr|pl|pr|left|right)-[\w(\[]|(rounded-(l|r|tl|tr|bl|br)|border-(l|r)|text-(left|right))(-|\s|$))`;
const PHYSICAL_DIRECTION_MESSAGE =
  "Use logical utilities (ms-/me-/ps-/pe-/start-/end-/text-start) so RTL works.";

export default tseslint.config(
  {
    ignores: [
      "**/dist",
      "**/.react-router",
      "diako-ui",
      "**/*.generated.ts",
      "packages/create-diakokit/template",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    files: ["packages/create-diakokit/**/*.js", "packages/mcp/**/*.js"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { "react-hooks": reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "no-restricted-syntax": [
        "error",
        {
          selector: `Literal[value=/${PHYSICAL_DIRECTION_CLASS}/]`,
          message: PHYSICAL_DIRECTION_MESSAGE,
        },
        {
          selector: `TemplateElement[value.raw=/${PHYSICAL_DIRECTION_CLASS}/]`,
          message: PHYSICAL_DIRECTION_MESSAGE,
        },
      ],
    },
  },
  {
    files: ["apps/**/*.tsx"],
    plugins: { "react-refresh": reactRefresh },
    rules: { "react-refresh/only-export-components": ["warn", { allowConstantExport: true }] },
  },
  {
    // Route modules export more than their component; the router's own plugin refreshes them.
    files: ["apps/full/src/routes/*.tsx", "apps/full/src/root.tsx", "apps/full/src/entry.server.tsx"],
    rules: { "react-refresh/only-export-components": "off" },
  },
);
