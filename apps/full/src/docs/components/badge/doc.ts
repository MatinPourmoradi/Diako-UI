import type { ComponentDoc } from "../../types.ts";
import InContext from "./examples/in-context.tsx";
import inContextCode from "./examples/in-context.tsx?raw";
import LiveCount from "./examples/live-count.tsx";
import liveCountCode from "./examples/live-count.tsx?raw";
import OnAvatar from "./examples/on-avatar.tsx";
import onAvatarCode from "./examples/on-avatar.tsx?raw";
import CountsAndDeltas from "./examples/counts-and-deltas.tsx";
import countsAndDeltasCode from "./examples/counts-and-deltas.tsx?raw";
import DotAndIcon from "./examples/dot-and-icon.tsx";
import dotAndIconCode from "./examples/dot-and-icon.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Tones, solid and soft",
      description: "Solid for counts and strong status; soft (tint + tone text) for quiet status and alerts.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Dot, icon and size",
      description: "md is 22px, sm 18px. The dot or icon sits at inline-start.",
      Component: DotAndIcon,
      code: dotAndIconCode,
    },
    {
      title: "Counts and deltas",
      description: "Click Add request: the count pops on every change. up and down are the KPI delta tones.",
      Component: CountsAndDeltas,
      code: countsAndDeltasCode,
    },
    {
      title: "On an avatar or icon",
      description: "Place a count Badge at the corner of what it counts, with a relative wrapper.",
      Component: OnAvatar,
      code: onAvatarCode,
    },
    {
      title: "Live count",
      description: "Counts and deltas pop when their value changes. Press the buttons.",
      Component: LiveCount,
      code: liveCountCode,
    },
    {
      title: "In context",
      description: "Status in a table row, a label next to a heading, and a tab count.",
      Component: InContext,
      code: inContextCode,
    },
  ],
  responsive: [
    "Fixed height; labels never wrap. Keep them to one word or a number.",
    "In tight rows (tables on phones) prefer sm, or a StatusDot.",
  ],
};

export default doc;
