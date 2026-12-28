import type { ReactNode } from "react";
import { cn } from "../../lib/cn.ts";
import { Select, type SelectOption } from "../ui/select.tsx";
import { Figure, type FigureProps } from "./figure.tsx";
import { Tile, TileHead, TileLabel, type TileProps } from "./tile.tsx";
import { useText } from "../../lib/diako-provider.tsx";

const TEXT = {
  en: {
    period: "Period",
  },
  fa: {
    period: "بازه",
  },
};

export interface StatTileProps extends Omit<TileProps, "children"> {
  icon?: ReactNode;
  label: string;
  figure: FigureProps;
  /** A period switch at inline-end of the head (Today / Week / Month). */
  period?: {
    value: string;
    options: SelectOption[];
    onChange: (value: string) => void;
    "aria-label"?: string;
  };
  /** A delta Badge or a Link at the bottom. */
  footer?: ReactNode;
}

/** The period select drawn as the tile's hairline pill (`ring-border`), not a form field. */
const PILL_SELECT =
  "h-(--control-sm) w-auto gap-1.5 border-ring-line bg-transparent px-3 text-label-sm text-current hover:bg-hover";

/**
 * A KPI inside a BentoGrid: icon disc and period at the top, label, then the figure, which counts up the
 * first time it is seen. A period change cross-fades the figure in.
 */
export function StatTile({ icon, label, figure, period, footer, ...props }: StatTileProps) {
  const texts = useText(TEXT);
  return (
    <Tile {...props}>
      {(icon || period) && (
        <TileHead
          icon={icon}
          end={
            period && (
              <Select
                size="sm"
                aria-label={period["aria-label"] ?? texts.period}
                options={period.options}
                value={period.value}
                onValueChange={period.onChange}
                className={PILL_SELECT}
              />
            )
          }
        />
      )}
      <TileLabel>{label}</TileLabel>
      <div className="flex-1" />
      <Figure
        key={period?.value}
        {...figure}
        size={figure.size ?? "lg"}
        className={cn("animate-fade-in", figure.className)}
      />
      {footer && <div className="flex items-end justify-between gap-3">{footer}</div>}
    </Tile>
  );
}
