import type { ComponentDoc } from "../../types.ts";
import SignIn from "./examples/sign-in.tsx";
import signInCode from "./examples/sign-in.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Sign in",
      description:
        "AuthCard owns the frame and heading; the form is yours. Submit to see the loading state and the form error. On a real page wrap it in `AuthLayout`, which centres it on bg-canvas and fills the viewport.",
      Component: SignIn,
      code: signInCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the fields, the show-password toggle, then the actions." },
    { keys: "Enter", action: "Submits the form from any field." },
  ],
  responsive: [
    "Capped at auth-width (400px) and full width below it; padding drops from 32px to 24px under bp-sm.",
    'Email and password stay dir="ltr" in RTL.',
  ],
};

export default doc;
