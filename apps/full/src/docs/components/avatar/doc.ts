import type { ComponentDoc } from "../../types.ts";
import Group from "./examples/group.tsx";
import groupCode from "./examples/group.tsx?raw";
import Initials from "./examples/initials.tsx";
import initialsCode from "./examples/initials.tsx?raw";
import PhotoAndStatus from "./examples/photo-and-status.tsx";
import photoAndStatusCode from "./examples/photo-and-status.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/ui/avatar.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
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
  ],
  responsive: [
    "Fixed sizes; use sm in table rows and xs in dense lists.",
    "On phones lower AvatarGroup's max so the group never wraps.",
    "On a ground other than bg-surface set --avatar-halo (e.g. [--avatar-halo:var(--tile-bg)]) so dots and overlaps stay crisp.",
  ],
};

export default doc;
