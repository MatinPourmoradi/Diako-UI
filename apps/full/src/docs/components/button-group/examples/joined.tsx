import { Button, ButtonGroup } from "@halo/ui";

export default function Joined() {
  return (
    <ButtonGroup aria-label="Page navigation">
      <Button variant="secondary">Previous</Button>
      <Button variant="secondary">Today</Button>
      <Button variant="secondary">Next</Button>
    </ButtonGroup>
  );
}
