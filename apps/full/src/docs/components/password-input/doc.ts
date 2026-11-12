import type { ComponentDoc } from "../../types.ts";
import NewPassword from "./examples/new-password.tsx";
import newPasswordCode from "./examples/new-password.tsx?raw";
import SignIn from "./examples/sign-in.tsx";
import signInCode from "./examples/sign-in.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/password-input.tsx",
      "packages/ui/src/components/ui/input.tsx",
      "packages/ui/src/components/ui/field-box.ts",
      "packages/ui/src/components/ui/form-field.tsx",
      "packages/ui/src/components/ui/kbd.tsx",
      "packages/ui/src/lib/merge-refs.ts",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    { title: "Sign in", description: "The toggle only.", Component: SignIn, code: signInCode },
    {
      title: "Setting a password",
      description: "Type to see the meter. The level is always a word, announced politely.",
      Component: NewPassword,
      code: newPasswordCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves from the field to the show / hide toggle." },
    { keys: "Enter / Space", action: "On the toggle: shows or hides the password (aria-pressed)." },
  ],
  responsive: [
    "Fills its container; the toggle stays at inline-end and the value stays LTR in every locale.",
    "Use size lg in sign-in forms on phones.",
  ],
};

export default doc;
