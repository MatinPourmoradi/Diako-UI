import type { ComponentDoc } from "../../types.ts";
import Forbidden from "./examples/forbidden.tsx";
import forbiddenCode from "./examples/forbidden.tsx?raw";
import NotFound from "./examples/not-found.tsx";
import notFoundCode from "./examples/not-found.tsx?raw";
import Server from "./examples/server.tsx";
import serverCode from "./examples/server.tsx?raw";
import Offline from "./examples/offline.tsx";
import offlineCode from "./examples/offline.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "404 not found",
      description:
        "Say what happened and what to do, with a way out. The code is decorative; the title is the page heading.",
      Component: NotFound,
      code: notFoundCode,
    },
    {
      title: "500 with retry",
      description: "Retry shows the Button’s loading state; a status link covers longer outages.",
      Component: Server,
      code: serverCode,
    },
    {
      title: "Offline",
      description: "No code: a no-signal glyph, and a retry for when the connection is back.",
      Component: Offline,
      code: offlineCode,
    },
    {
      title: "403 with a way out",
      description: "Say why and offer the next step: request access or go back.",
      Component: Forbidden,
      code: forbiddenCode,
    },
  ],
  responsive: ["The code scales down on small screens; actions wrap and stay centred."],
};

export default doc;
