import { BarChart, StatTile, Tile, TileLabel } from "diakokit";
import { CreditCard, ShoppingBag } from "lucide-react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const ORDERS = [820, 932, 901, 1034, 1190, 1284];

export function SalesPage() {
  return (
    <div className="grid grid-cols-2 gap-(--gap-bento)">
      <StatTile icon={<CreditCard />} label="Revenue" figure={{ value: 48, unit: "K", animate: true }} />
      <StatTile
        tone="ink"
        icon={<ShoppingBag />}
        label="Orders today"
        figure={{ value: 126, animate: true }}
      />
      <Tile className="col-span-2">
        <TileLabel>Orders per month</TileLabel>
        <BarChart
          height={180}
          categories={MONTHS}
          series={[{ id: "orders", label: "Orders", data: ORDERS }]}
          aria-label="Orders per month, January to June: highest in June at 1,284"
        />
      </Tile>
    </div>
  );
}
