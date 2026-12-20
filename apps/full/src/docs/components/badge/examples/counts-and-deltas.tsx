import { Badge, Button } from "diakokit";
import { useState } from "react";

export default function CountsAndDeltas() {
  const [pending, setPending] = useState(3);
  return (
    <>
      {/* A number renders a centred count; it pops when the value changes. */}
      <Badge tone="brand" aria-label={`${pending} pending requests`}>
        {pending}
      </Badge>
      <Button size="sm" variant="secondary" onClick={() => setPending((n) => n + 1)}>
        Add request
      </Button>
      <Badge tone="up" aria-label="up 33 percent">
        +33%
      </Badge>
      <Badge tone="down" aria-label="down 4 percent">
        −4%
      </Badge>
    </>
  );
}
