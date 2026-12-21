import type { ComponentDoc } from "../../types.ts";
import LiveStrength from "./examples/live-strength.tsx";
import liveStrengthCode from "./examples/live-strength.tsx?raw";
import NewPassword from "./examples/new-password.tsx";
import newPasswordCode from "./examples/new-password.tsx?raw";
import SignIn from "./examples/sign-in.tsx";
import signInCode from "./examples/sign-in.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    { title: "Sign in", description: "The toggle only.", Component: SignIn, code: signInCode },
    {
      title: "Setting a password",
      description: "Type to see the meter. The level is always a word, announced politely.",
      Component: NewPassword,
      code: newPasswordCode,
    },
    {
      title: "Live strength meter",
      description: "Type a password: the meter fills from weak to strong as length and variety grow.",
      Component: LiveStrength,
      code: liveStrengthCode,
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
