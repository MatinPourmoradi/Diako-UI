import { Button, Tooltip } from "diakokit";

export default function Offset() {
  return (
    <>
      <Tooltip content="4 px away" offset={4} delay={0}>
        <Button variant="secondary">Close</Button>
      </Tooltip>
      <Tooltip content="24 px away" offset={24} delay={0}>
        <Button variant="secondary">Far</Button>
      </Tooltip>
    </>
  );
}
