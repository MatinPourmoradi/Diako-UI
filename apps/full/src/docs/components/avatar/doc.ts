import type { ComponentDoc } from "../../types.ts";
import WithText from "./examples/with-text.tsx";
import withTextCode from "./examples/with-text.tsx?raw";
import GroupMax from "./examples/group-max.tsx";
import groupMaxCode from "./examples/group-max.tsx?raw";
import Fallbacks from "./examples/fallbacks.tsx";
import fallbacksCode from "./examples/fallbacks.tsx?raw";
import Bordered from "./examples/bordered.tsx";
import borderedCode from "./examples/bordered.tsx?raw";
import Radius from "./examples/radius.tsx";
import radiusCode from "./examples/radius.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";
import Group from "./examples/group.tsx";
import groupCode from "./examples/group.tsx?raw";
import Initials from "./examples/initials.tsx";
import initialsCode from "./examples/initials.tsx?raw";
import PhotoAndStatus from "./examples/photo-and-status.tsx";
import photoAndStatusCode from "./examples/photo-and-status.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Initials and sizes",
      description:
        "24, 32, 40, 56 and 80px (xl, for ProfileHeader). Brand tint by default, neutral for bots and systems.",
      Component: Initials,
      code: initialsCode,
    },
    {
      title: "Photo and presence",
      description:
        "Initials show until the photo loads and stay if it fails. The status dot sits at inline-end.",
      Component: PhotoAndStatus,
      code: photoAndStatusCode,
    },
    {
      title: "Group",
      description: "Avatars overlap toward inline-start and rise on hover; past max the rest become +N.",
      Component: Group,
      code: groupCode,
    },
    {
      title: "Tones",
      description: "Brand by default; soft status tones for teams, roles or bots.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Radius",
      description: "A circle for people; rounded squares suit companies and workspaces.",
      Component: Radius,
      code: radiusCode,
    },
    {
      title: "Bordered",
      description: "A ring in the tone marks the current user or the active person.",
      Component: Bordered,
      code: borderedCode,
    },
    {
      title: "Fallbacks",
      description:
        "While a photo loads, or when it fails, the initials show. Pass fallback for an icon instead. The broken link below falls back.",
      Component: Fallbacks,
      code: fallbacksCode,
    },
    {
      title: "Group with a limit",
      description:
        "Past max the rest collapse into +N. Hover a face: it rises above its neighbours. Add people to watch the count.",
      Component: GroupMax,
      code: groupMaxCode,
    },
    {
      title: "With a name",
      description: "For a person in a list or table, use UserCell: avatar, name and a second line.",
      Component: WithText,
      code: withTextCode,
    },
  ],
  responsive: [
    "Fixed sizes; use sm in table rows and xs in dense lists.",
    "On phones lower AvatarGroup's max so the group never wraps.",
    "On a ground other than bg-surface set --avatar-halo (e.g. [--avatar-halo:var(--tile-bg)]) so dots and overlaps stay crisp.",
  ],
};

export default doc;
