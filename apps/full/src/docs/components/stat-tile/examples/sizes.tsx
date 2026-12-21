import { StatTile } from "diakokit";

const SIZES = ["md", "lg", "xl", "hero"] as const;

export default function Sizes() {
  return (
    <div className="grid w-full grid-cols-1 gap-(--gap-bento) rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento) sm:grid-cols-2">
      {SIZES.map((size) => (
        <StatTile
          key={size}
          label={`Size ${size}`}
          figure={{ value: 1280, unit: "$", unitPosition: "before", size }}
        />
      ))}
    </div>
  );
}
