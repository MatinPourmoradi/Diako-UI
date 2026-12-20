import { NotchCard, TileHead, TileLabel } from "diakokit";
import { Server, ShieldCheck } from "lucide-react";
import { Link } from "react-router";

export default function Cards() {
  // The whole card is one link; hover tilts the arrow, press presses the button.
  return (
    <div className="grid w-full grid-cols-1 gap-(--gap-bento) rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento) sm:grid-cols-2">
      <NotchCard render={<Link to="/components/tile" />}>
        <TileHead icon={<Server />} title="Servers" />
        <TileLabel>12 online · 1 degraded</TileLabel>
      </NotchCard>
      <NotchCard href="#policies" tone="ink" buttonVariant="solid">
        <TileHead icon={<ShieldCheck />} title="Policies" />
        <TileLabel>3 waiting for review</TileLabel>
      </NotchCard>
    </div>
  );
}
