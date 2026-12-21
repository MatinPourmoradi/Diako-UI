import { Chip } from "diakokit";

const SIZES = ["sm", "md", "lg"] as const;

export default function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {SIZES.map((size) => (
        <Chip key={size} size={size}>
          {`Size ${size}`}
        </Chip>
      ))}
    </div>
  );
}
