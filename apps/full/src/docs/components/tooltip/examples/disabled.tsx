import { Button, Tooltip } from "diakokit";

export default function Disabled() {
  return (
    <>
      <Tooltip content="You will not see this" disabled>
        <Button variant="secondary">No tooltip</Button>
      </Tooltip>
      <Tooltip content="But you will see this" delay={0}>
        <Button variant="secondary">With tooltip</Button>
      </Tooltip>
    </>
  );
}
