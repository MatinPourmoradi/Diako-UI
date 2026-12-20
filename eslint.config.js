import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";

/** Physical-direction utilities break RTL; components use logical ones (ms-, pe-, start-, text-start). */
const PHYSICAL_DIRECTION_CLASS = String.raw`(^|\s)-?(ml|mr|pl|pr|left|right|rounded-l|rounded-r|border-l|border-r)-|text-(left|right)\b`;

export default tseslint.config(
  { ignores: ["**/dist", "diako-ui", "**/*.generated.ts", "packages/create-diakokit/template"] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    files: ["packages/create-diakokit/**/*.js"],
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
          message: "Use logical utilities (ms-/me-/ps-/pe-/start-/end-/text-start) so RTL works.",
        },
      ],
    },
  },
  {
    files: ["apps/**/*.tsx"],
    plugins: { "react-refresh": reactRefresh },
    rules: { "react-refresh/only-export-components": ["warn", { allowConstantExport: true }] },
  },
);
