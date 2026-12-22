/** Sample brand colours; styles.css holds each value as `--studio-<name>` for the swatches. */
export const COLOURS = [
  { token: "studio-violet", label: "Violet", value: "#6a1ff2" },
  { token: "studio-blue", label: "Blue", value: "#1f5fe0" },
  { token: "studio-teal", label: "Teal", value: "#0f766e" },
  { token: "studio-orange", label: "Orange", value: "#c2410c" },
  { token: "studio-rose", label: "Rose", value: "#c8175d" },
];
/** Corner size (px) from which controls become pills. */
export const FULL_ROUND = 28;

export interface Brand {
  token: string;
  corner: number;
}
export const DEFAULT_BRAND: Brand = { token: "studio-violet", corner: FULL_ROUND };

/** One source for the page's own look and for the CSS shown to copy, so the two cannot disagree. */
export function brandTokens({ token, corner }: Brand, dark: boolean): Record<string, string> {
  const colour = COLOURS.find((item) => item.token === token)?.value ?? "#6a1ff2";
  const px = (value: number) => `${Math.round(value)}px`;
  const mix = (share: number, other: string) => `color-mix(in oklab, ${colour} ${share}%, ${other})`;
  const control = corner >= FULL_ROUND ? "9999px" : px(corner / 2);
  return {
    "--brand": colour,
    "--brand-hover": mix(85, "black"),
    "--brand-subtle": mix(dark ? 45 : 12, dark ? "black" : "white"),
    "--brand-text": dark ? mix(55, "white") : colour,
    "--chart-1": dark ? mix(75, "white") : colour,
    "--radius-tile": px(corner),
    "--radius-card": px(corner * 0.85),
    "--radius-control": control,
    "--radius-field": control,
  };
}

export const brandCss = (tokens: Record<string, string>) =>
  `[data-panel="my-brand"] {\n${Object.entries(tokens)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n")}\n}`;
