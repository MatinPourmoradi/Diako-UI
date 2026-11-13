import { Button, IconButton, Tooltip } from "@halo/ui";
import { Info } from "lucide-react";

export default function Delays() {
  // delay: ms before it opens on hover. closeDelay: ms it stays after the pointer leaves.
  return (
    <>
      <Tooltip content="Opens at once" delay={0}>
        <Button variant="secondary">Instant (0)</Button>
      </Tooltip>
      <Tooltip content="Opens after 400ms">
        <Button variant="secondary">Default (400)</Button>
      </Tooltip>
      <Tooltip content="Opens after 900ms, stays 300ms" delay={900} closeDelay={300}>
        <Button variant="secondary">Slow (900)</Button>
      </Tooltip>
      <IconButton
        variant="soft"
        icon={<Info />}
        aria-label="IconButton with a 150ms tooltip"
        tooltipDelay={150}
      />
    </>
  );
}
