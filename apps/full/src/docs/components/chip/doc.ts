import type { ComponentDoc } from "../../types.ts";
import Custom from "./examples/custom.tsx";
import customCode from "./examples/custom.tsx?raw";
import LongLabel from "./examples/long-label.tsx";
import longLabelCode from "./examples/long-label.tsx?raw";
import AddTags from "./examples/add-tags.tsx";
import addTagsCode from "./examples/add-tags.tsx?raw";
import SingleChoice from "./examples/single-choice.tsx";
import singleChoiceCode from "./examples/single-choice.tsx?raw";
import Filters from "./examples/filters.tsx";
import filtersCode from "./examples/filters.tsx?raw";
import WithAvatar from "./examples/with-avatar.tsx";
import withAvatarCode from "./examples/with-avatar.tsx?raw";
import Removable from "./examples/removable.tsx";
import removableCode from "./examples/removable.tsx?raw";
import EndIcon from "./examples/end-icon.tsx";
import endIconCode from "./examples/end-icon.tsx?raw";
import StartIcon from "./examples/start-icon.tsx";
import startIconCode from "./examples/start-icon.tsx?raw";
import Radius from "./examples/radius.tsx";
import radiusCode from "./examples/radius.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import Disabled from "./examples/disabled.tsx";
import disabledCode from "./examples/disabled.tsx?raw";
import Usage from "./examples/usage.tsx";
import usageCode from "./examples/usage.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Usage",
      Component: Usage,
      code: usageCode,
    },
    {
      title: "Disabled",
      description: "Fades and ignores clicks, also on its remove button.",
      Component: Disabled,
      code: disabledCode,
    },
    {
      title: "Sizes",
      description: "sm 22, md 32 (default) and lg 40 px tall.",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "Tones",
      description: "Six colours. Shown here as soft chips; every variant takes a tone.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Variants",
      description:
        "outline (default), solid, soft and dot, in every tone. Use solid sparingly: it pulls the eye.",
      Component: Variants,
      code: variantsCode,
    },
    {
      title: "Radius",
      description: "full (default), md, sm and none. Keep one radius per view.",
      Component: Radius,
      code: radiusCode,
    },
    {
      title: "Start icon",
      description: "A leading icon in the text colour.",
      Component: StartIcon,
      code: startIconCode,
    },
    {
      title: "End icon",
      description: "A trailing icon at inline-end. Mirror directional icons in RTL.",
      Component: EndIcon,
      code: endIconCode,
    },
    {
      title: "Removable",
      description:
        'onRemove adds × at inline-end, its own button with the name "Remove {label}". Remove them all, then bring them back.',
      Component: Removable,
      code: removableCode,
    },
    {
      title: "With an avatar",
      description: "Pass an Avatar: it is sized to the chip and sits flush at inline-start.",
      Component: WithAvatar,
      code: withAvatarCode,
    },
    {
      title: "Selectable filters",
      description: "selected makes a toggle chip (aria-pressed). Pick several; the count below follows.",
      Component: Filters,
      code: filtersCode,
    },
    {
      title: "Single choice",
      description: "One chip at a time, like quick presets above a chart.",
      Component: SingleChoice,
      code: singleChoiceCode,
    },
    {
      title: "Adding tags",
      description: "Type and press Enter to add a chip. For a full tag field with validation, use TagInput.",
      Component: AddTags,
      code: addTagsCode,
    },
    {
      title: "Long labels",
      description: "A label longer than its room truncates inside the pill.",
      Component: LongLabel,
      code: longLabelCode,
    },
    {
      title: "Custom styles",
      description:
        "className goes on the outer pill. Tokens only: here a dashed add-chip and a brand chip with a soft ring.",
      Component: Custom,
      code: customCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the chip, then to its remove button." },
    { keys: "Enter / Space", action: "Toggles the chip, or removes it from the × button." },
  ],
  responsive: [
    "Chips wrap within their row; a long label truncates inside the pill instead of stretching it.",
    "On touch-first screens prefer size lg (40px) for chips people tap.",
  ],
};

export default doc;
